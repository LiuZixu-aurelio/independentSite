# 技术架构（ARCHITECTURE）

> 涉及目录结构、模块划分、依赖、数据模型、接口时先读本文件。
> 重大架构变更需同步在 `agent-docs/DECISIONS.md` 记录 ADR。

---

## 1. 技术栈

| 层 | 选型 |
|---|---|
| 语言 | TypeScript |
| 框架 | Next.js（App Router） |
| 样式 | Tailwind CSS + CSS 变量 tokens（见 `agent-docs/DESIGN.md`） |
| 多语言 | `next-intl`（`ru` 默认 / `en` / `kk`） |
| 内容 | 先 Git 内 MDX/JSON；规模化后再接 CMS（Sanity/Strapi，待 ADR） |
| 包管理器 | pnpm |
| 测试 | Vitest（单元/组件）+ Playwright（E2E/表单冒烟） |
| 部署 | Vercel / Cloudflare Pages 优先；若俄/中亚访问受限则评估 VPS（待 ADR） |
| 表单通知 | Server Action → Resend 邮件 + Google Sheet + Telegram Bot；Cloudflare Turnstile 防垃圾 |

---

## 2. 目录结构

```
project-root
├── app/
│   └── [locale]/            # 多语言路由；ru 为默认
│       ├── page.tsx         # 首页
│       ├── about/           # 关于工厂
│       ├── products/        # 产品分类与详情
│       ├── oem/             # OEM/ODM 服务
│       ├── certifications/  # 认证与质量
│       ├── blog/            # 资讯/SEO
│       ├── contact/         # 联系
│       └── quote/           # 询盘页
├── src/
│   ├── features/            # 按功能自包含（products / inquiry / i18n / seo / analytics）
│   ├── components/          # 通用 UI 组件（PascalCase）
│   ├── lib/                 # 工具与领域逻辑
│   └── content/             # 产品/文章/证书的多语言内容源
├── messages/                # next-intl 语言包（ru / en / kk）
├── public/                  # 静态资源（产品图、证书、logo）
├── agent-docs/              # 项目开发文档（本目录；根目录 docs/ 保留给 GitHub Pages）
└── tests/                   # 测试
```

> 约定：**按功能（feature）而非按类型（type）组织**，便于隔离与删除。

---

## 3. 模块划分

| 模块 | 职责 | 依赖 | 对外接口 |
|---|---|---|---|
| `features/products` | 产品/分类数据读取与展示 | content, lib | 产品列表/详情查询 |
| `features/brands` | 代工/合作品牌墙与案例展示 | content | 品牌列表查询 |
| `features/inquiry` | 询盘表单、校验、提交、通知分发 | Server Action, Resend, Sheet, Telegram | `submitInquiry(input)` |
| `features/i18n` | 语言路由、文案加载、`hreflang` | next-intl | locale 工具与切换 |
| `features/seo` | 结构化数据、sitemap、metadata | next, content | metadata 生成器 |
| `features/analytics` | Yandex Metrica / GA4 事件埋点 | 分析脚本 | 事件上报封装 |
| `src/components` | 无业务依赖的通用 UI | design tokens | UI 组件 |

---

## 4. 数据模型 / 关键类型

```ts
type Locale = 'ru' | 'en' | 'kk';

type Category = {
  slug: string;
  name: Record<Locale, string>;
};

type Product = {
  slug: string;
  categorySlug: string;
  name: Record<Locale, string>;
  specs: Record<string, string>;   // 规格/成分/容量等
  moq: number;                      // 最小起订量
  packaging: Record<Locale, string>;
  certifications: string[];         // 关联证书 id
  oemAvailable: boolean;
  images: string[];
};

type Certificate = {
  id: string;
  type: 'EAC' | 'SGR' | 'ISO' | 'SGS' | 'OTHER';
  title: Record<Locale, string>;
  image: string;
  validUntil?: string;
};

// 代工/合作品牌（用于 OEM 信任背书，展示须经授权）
type Brand = {
  slug: string;
  name: string;
  logo?: string;
  oem: boolean;
  note?: Record<Locale, string>;
};

type Inquiry = {
  id: string;
  name: string;
  contact: string;                  // 邮箱/电话/即时通讯
  company?: string;
  country?: string;
  productSlug?: string;
  quantity?: string;
  message: string;
  locale: Locale;
  createdAt: string;
};

type BlogPost = {
  slug: string;
  title: Record<Locale, string>;
  body: Record<Locale, string>;     // 或按 locale 分文件
  publishedAt: string;
};
```

---

## 5. 关键接口 / API 约定

- 询盘提交走 **Next.js Server Action**（非公开 REST），入参强校验（zod），校验失败返回结构化错误。
- 错误格式：`{ ok: false, errors: Record<string, string> }`；成功：`{ ok: true }`。
- 外部通知（邮件/Sheet/Telegram）为旁路，**主流程不因通知失败而丢失询盘**（失败入队/重试或落库）。
- 本期无对外 REST API；如后续开放，走版本前缀 `/api/v1`。

---

## 6. 编码约定

- **命名**：文件 `kebab-case`，类型/组件 `PascalCase`，变量/函数 `camelCase`。
- **导入顺序**：标准库 → 第三方 → 内部（绝对路径 `@/`）。
- **错误处理**：统一错误类型，边界集中捕获；服务端不向用户泄露堆栈。
- **日志**：结构化日志；禁止 `console.log` 进生产。
- **状态管理**：优先 Server Components + 局部状态；全局状态仅在必要时引入。
- **多语言**：文案一律走 `next-intl`，禁止硬编码；`ru` 为权威源。

---

## 7. 安全与隐私

- 不提交密钥；使用 `.env` + `.gitignore`。
- 询盘入参使用 zod 校验与转义，表单加 Turnstile/honeypot 防垃圾。
- 询盘数据合规存储（俄 152-ФЗ / GDPR 边界），仅保留必要字段。
- 部署区域与数据驻留需评估（见 ADR / 开放问题）。

---

## 8. 性能预算

- 首屏 JS < 200KB（gzip）。
- 核心页 LCP < 2.5s，CLS < 0.1。
- 图片走现代格式（WebP/AVIF）+ 响应式尺寸。
