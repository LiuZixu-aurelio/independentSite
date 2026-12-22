/**
 * Cloudflare Worker entrypoint:
 * - Serves static Next.js export via env.ASSETS
 * - Handles POST /api/inquiry (stores into Cloudflare D1 + optional email forward)
 * - Serves password-protected /admin inquiry management dashboard & REST endpoints
 */

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{results: T[]}>;
  run(): Promise<{success: boolean}>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
  DB?: D1Database;
  norvera_inquirie?: D1Database;
  ADMIN_PASSWORD?: string;
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_CC_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
}

function getDb(env: Env): D1Database | undefined {
  return env.DB ?? env.norvera_inquirie;
}

async function ensureTable(db: D1Database): Promise<void> {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS inquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
        name TEXT NOT NULL,
        company TEXT DEFAULT '',
        contact TEXT NOT NULL,
        country TEXT DEFAULT '',
        product TEXT DEFAULT '',
        quantity TEXT DEFAULT '',
        locale TEXT DEFAULT 'ru',
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        notes TEXT DEFAULT ''
      )`
    )
    .run();
}

interface InquiryRow {
  id: number;
  created_at: string;
  name: string;
  company: string;
  contact: string;
  country: string;
  product: string;
  quantity: string;
  locale: string;
  message: string;
  status: string;
  notes: string;
}

const VALID_STATUSES = new Set(['new', 'contacted', 'quoted', 'closed']);

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {'content-type': 'application/json; charset=utf-8'}
  });
}

function checkAdminAuth(request: Request, env: Env): boolean {
  const secret = env.ADMIN_PASSWORD;
  if (!secret) return false;
  const auth = request.headers.get('authorization') ?? '';
  if (auth.startsWith('Basic ')) {
    try {
      const decoded = atob(auth.slice(6));
      const idx = decoded.indexOf(':');
      const pass = idx >= 0 ? decoded.slice(idx + 1) : decoded;
      return pass === secret;
    } catch {
      return false;
    }
  }
  return auth === `Bearer ${secret}`;
}

function unauthorized(): Response {
  return new Response('Authentication required', {
    status: 401,
    headers: {'WWW-Authenticate': 'Basic realm="NORVERA Inquiry Admin"'}
  });
}

async function handleCreateInquiry(request: Request, env: Env): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ok: false, error: 'invalid_json'}, 400);
  }

  // Honeypot check
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json({ok: true});
  }

  const name = String(body.name ?? '').trim();
  const contact = String(body.contact ?? '').trim();
  const message = String(body.message ?? '').trim();
  if (!name || !contact || !message) {
    return json({ok: false, error: 'missing_required_fields'}, 400);
  }

  const company = String(body.company ?? '').trim();
  const country = String(body.country ?? '').trim();
  const product = String(body.product ?? '').trim();
  const quantity = String(body.quantity ?? '').trim();
  const locale = String(body.locale ?? 'ru').trim();

  // 1. Persist to Cloudflare D1 if bound (auto-creates table on first run)
  const db = getDb(env);
  if (db) {
    await ensureTable(db);
    await db
      .prepare(
        `INSERT INTO inquiries (name, company, contact, country, product, quantity, locale, message)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(name, company, contact, country, product, quantity, locale, message)
      .run();
  }

  // 2. Optional instant email notification via Resend
  if (env.RESEND_API_KEY) {
    const to = env.INQUIRY_TO_EMAIL || 'liuzixuitalia@163.com';
    const cc = env.INQUIRY_CC_EMAIL || 'yejiamarcus@gmail.com';
    const from = env.INQUIRY_FROM_EMAIL || 'NORVERA Inquiry <onboarding@resend.dev>';
    const text = [
      'New B2B Inquiry — NORVERA',
      `Name: ${name}`,
      company ? `Company: ${company}` : '',
      `Contact: ${contact}`,
      country ? `Country: ${country}` : '',
      product ? `Product: ${product}` : '',
      quantity ? `Quantity/MOQ: ${quantity}` : '',
      `Locale: ${locale}`,
      `Message:\n${message}`
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from,
          to: [to],
          cc: cc ? [cc] : undefined,
          subject: `[NORVERA Inquiry] ${name}${company ? ` · ${company}` : ''}`,
          text
        })
      });
    } catch (err) {
      console.error('[worker] Resend delivery failed', err);
    }
  }

  return json({ok: true, stored: Boolean(db)});
}

function escapeCsv(val: unknown): string {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function renderAdminHtml(): string {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>NORVERA · 询盘管理后台</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif; background: #f5f5f7; color: #1d1d1f; }
    header { background: #fff; border-bottom: 1px solid rgba(0,0,0,.08); padding: 16px 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; position: sticky; top: 0; z-index: 10; }
    h1 { margin: 0; font-size: 18px; display: flex; align-items: center; gap: 8px; }
    .dot { width: 10px; height: 10px; border-radius: 99px; background: #0d6e6e; display: inline-block; }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; }
    button, select, a.btn { font: inherit; font-size: 13px; border-radius: 999px; border: 1px solid rgba(0,0,0,.12); background: #fff; padding: 7px 14px; cursor: pointer; color: #1d1d1f; text-decoration: none; }
    button.primary, a.btn.primary { background: #0d6e6e; color: #fff; border-color: #0d6e6e; }
    main { max-width: 1200px; margin: 24px auto; padding: 0 20px 60px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom: 20px; }
    .stat { background: #fff; border-radius: 16px; padding: 16px; border: 1px solid rgba(0,0,0,.06); }
    .stat b { font-size: 24px; display: block; margin-top: 4px; }
    .stat span { font-size: 12px; color: #6e6e73; }
    .list { display: grid; gap: 12px; }
    .card { background: #fff; border-radius: 16px; padding: 18px 20px; border: 1px solid rgba(0,0,0,.07); }
    .card-top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; align-items: center; border-bottom: 1px solid rgba(0,0,0,.06); padding-bottom: 10px; margin-bottom: 12px; }
    .meta { display: flex; flex-wrap: wrap; gap: 8px 16px; font-size: 13px; color: #6e6e73; margin-bottom: 10px; }
    .msg { white-space: pre-wrap; font-size: 14px; line-height: 1.6; background: #f5f5f7; padding: 12px 14px; border-radius: 12px; }
    .badge { font-size: 12px; padding: 3px 10px; border-radius: 999px; font-weight: 500; }
    .s-new { background: #e6f4f4; color: #0d6e6e; }
    .s-contacted { background: #eef2ff; color: #3730a3; }
    .s-quoted { background: #fef3c7; color: #92400e; }
    .s-closed { background: #f3f4f6; color: #4b5563; }
    .empty { text-align: center; padding: 48px 16px; color: #6e6e73; background: #fff; border-radius: 16px; }
    .danger { color: #d92d20; border-color: rgba(217,45,32,.25); }
  </style>
</head>
<body>
  <header>
    <h1><span class="dot"></span> NORVERA 询盘管理后台</h1>
    <div class="actions">
      <select id="filter">
        <option value="all">全部状态</option>
        <option value="new">新询盘 (new)</option>
        <option value="contacted">已联系 (contacted)</option>
        <option value="quoted">已报价 (quoted)</option>
        <option value="closed">已关闭 (closed)</option>
      </select>
      <button onclick="loadData()">刷新</button>
      <a class="btn primary" href="/api/admin/inquiries?format=csv">导出 CSV</a>
    </div>
  </header>
  <main>
    <div class="stats" id="stats"></div>
    <div class="list" id="list"><div class="empty">加载中…</div></div>
  </main>
  <script>
    let allRows = [];
    const filterEl = document.getElementById('filter');
    filterEl.addEventListener('change', render);

    async function loadData() {
      const res = await fetch('/api/admin/inquiries');
      if (!res.ok) {
        document.getElementById('list').innerHTML = '<div class="empty">加载失败：' + res.status + '（请检查 D1 数据库是否已绑定）</div>';
        return;
      }
      const data = await res.json();
      allRows = data.inquiries || [];
      render();
    }

    function esc(s) {
      return String(s || '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
    }

    async function updateStatus(id, status) {
      await fetch('/api/admin/inquiries/' + id, {
        method: 'PATCH',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({status})
      });
      loadData();
    }

    async function removeRow(id) {
      if (!confirm('确认删除该条询盘记录？')) return;
      await fetch('/api/admin/inquiries/' + id, { method: 'DELETE' });
      loadData();
    }

    function render() {
      const f = filterEl.value;
      const counts = { total: allRows.length, new: 0, contacted: 0, quoted: 0 };
      allRows.forEach(r => { if (counts[r.status] !== undefined) counts[r.status]++; });
      document.getElementById('stats').innerHTML =
        '<div class="stat"><span>总询盘</span><b>' + counts.total + '</b></div>' +
        '<div class="stat"><span>待跟进 (new)</span><b>' + counts.new + '</b></div>' +
        '<div class="stat"><span>已联系</span><b>' + counts.contacted + '</b></div>' +
        '<div class="stat"><span>已报价</span><b>' + counts.quoted + '</b></div>';

      const rows = f === 'all' ? allRows : allRows.filter(r => r.status === f);
      if (!rows.length) {
        document.getElementById('list').innerHTML = '<div class="empty">暂无符合条件的询盘记录</div>';
        return;
      }
      document.getElementById('list').innerHTML = rows.map(r => \`
        <div class="card">
          <div class="card-top">
            <div>
              <strong>\${esc(r.name)}</strong>
              \${r.company ? ' · ' + esc(r.company) : ''}
              <span class="badge s-\${esc(r.status)}" style="margin-left:8px">\${esc(r.status)}</span>
            </div>
            <div class="actions">
              <select onchange="updateStatus(\${r.id}, this.value)">
                \${['new','contacted','quoted','closed'].map(s => '<option value="'+s+'"'+(r.status===s?' selected':'')+'>'+s+'</option>').join('')}
              </select>
              <button class="danger" onclick="removeRow(\${r.id})">删除</button>
            </div>
          </div>
          <div class="meta">
            <span>联系方式：<b>\${esc(r.contact)}</b></span>
            \${r.country ? '<span>国家：' + esc(r.country) + '</span>' : ''}
            \${r.product ? '<span>意向产品：' + esc(r.product) + '</span>' : ''}
            \${r.quantity ? '<span>数量/MOQ：' + esc(r.quantity) + '</span>' : ''}
            <span>语言：\${esc(r.locale)}</span>
            <span>时间：\${esc(r.created_at)}</span>
          </div>
          <div class="msg">\${esc(r.message)}</div>
        </div>
      \`).join('');
    }
    loadData();
  </script>
</body>
</html>`;
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const {pathname} = url;

    // Public inquiry submission endpoint
    if (pathname === '/api/inquiry' && request.method === 'POST') {
      return handleCreateInquiry(request, env);
    }

    // Protected admin UI
    if (pathname === '/admin' || pathname === '/admin/') {
      if (!env.ADMIN_PASSWORD) {
        return new Response(
          'ADMIN_PASSWORD is not configured. Run: npx wrangler secret put ADMIN_PASSWORD',
          {status: 503}
        );
      }
      if (!checkAdminAuth(request, env)) return unauthorized();
      return new Response(renderAdminHtml(), {
        headers: {'content-type': 'text/html; charset=utf-8'}
      });
    }

    // Protected admin API
    if (pathname === '/api/admin/inquiries' && request.method === 'GET') {
      if (!checkAdminAuth(request, env)) return unauthorized();
      const db = getDb(env);
      if (!db) return json({ok: false, error: 'db_not_bound', inquiries: []}, 503);

      await ensureTable(db);
      const {results} = await db
        .prepare('SELECT * FROM inquiries ORDER BY id DESC LIMIT 500')
        .all<InquiryRow>();

      if (url.searchParams.get('format') === 'csv') {
        const header = ['id', 'created_at', 'status', 'name', 'company', 'contact', 'country', 'product', 'quantity', 'locale', 'message'];
        const lines = [
          header.join(','),
          ...results.map((r) => header.map((k) => escapeCsv(r[k as keyof InquiryRow])).join(','))
        ];
        return new Response('\uFEFF' + lines.join('\n'), {
          headers: {
            'content-type': 'text/csv; charset=utf-8',
            'content-disposition': 'attachment; filename="norvera-inquiries.csv"'
          }
        });
      }

      return json({ok: true, inquiries: results});
    }

    const match = pathname.match(/^\/api\/admin\/inquiries\/(\d+)$/);
    if (match) {
      if (!checkAdminAuth(request, env)) return unauthorized();
      const db = getDb(env);
      if (!db) return json({ok: false, error: 'db_not_bound'}, 503);
      const id = Number(match[1]);

      if (request.method === 'PATCH') {
        const body = (await request.json().catch(() => ({}))) as {status?: string; notes?: string};
        if (body.status && VALID_STATUSES.has(body.status)) {
          await db.prepare('UPDATE inquiries SET status = ? WHERE id = ?')
            .bind(body.status, id)
            .run();
        }
        return json({ok: true});
      }

      if (request.method === 'DELETE') {
        await db.prepare('DELETE FROM inquiries WHERE id = ?').bind(id).run();
        return json({ok: true});
      }
    }

    // Fallback to static Next.js assets
    return env.ASSETS.fetch(request);
  }
};

export default worker;
