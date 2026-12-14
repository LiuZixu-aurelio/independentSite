// Contact channels — override via env if needed.
// Optional IM channels (Telegram / WeChat) render only when configured.
export const site = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'liuzixuitalia@163.com',
  secondaryEmail: process.env.NEXT_PUBLIC_SECONDARY_EMAIL ?? 'yejiamarcus@gmail.com',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? 'https://wa.me/8613716526272',
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY ?? '+86 137 1652 6272',
  telegram: process.env.NEXT_PUBLIC_TELEGRAM || undefined,
  wechat: process.env.NEXT_PUBLIC_WECHAT || undefined
} as const;
