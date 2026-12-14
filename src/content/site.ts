// Contact channels — defaults to liuzixuitalia@163.com; override via env if needed.
// Optional IM channels (Telegram / WhatsApp / WeChat) render only when configured.
export const site = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'liuzixuitalia@163.com',
  telegram: process.env.NEXT_PUBLIC_TELEGRAM || undefined,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || undefined,
  wechat: process.env.NEXT_PUBLIC_WECHAT || undefined
} as const;
