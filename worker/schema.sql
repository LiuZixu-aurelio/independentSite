-- Cloudflare D1 schema for NORVERA B2B inquiries
-- Apply with:
--   npx wrangler d1 execute norvera-inquiries --remote --file=./worker/schema.sql

CREATE TABLE IF NOT EXISTS inquiries (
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
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries (status);
