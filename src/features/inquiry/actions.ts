'use server';

export type InquiryInput = {
  name: string;
  company?: string;
  contact: string;
  country?: string;
  product?: string;
  quantity?: string;
  message: string;
  locale: string;
  /** Honeypot — real users never fill this. */
  website?: string;
};

export type InquiryResult = {ok: true} | {ok: false; error: 'missing' | 'failed'};

const REQUIRED: Array<keyof InquiryInput> = ['name', 'contact', 'message'];

export async function submitInquiry(input: InquiryInput): Promise<InquiryResult> {
  // Bots that fill the hidden field get a fake success without side effects.
  if (input.website && input.website.trim() !== '') {
    return {ok: true};
  }

  for (const key of REQUIRED) {
    const value = input[key];
    if (typeof value !== 'string' || value.trim() === '') {
      return {ok: false, error: 'missing'};
    }
  }

  const lines = [
    '📥 New inquiry — NORVERA',
    `Name: ${input.name}`,
    input.company ? `Company: ${input.company}` : '',
    `Contact: ${input.contact}`,
    input.country ? `Country: ${input.country}` : '',
    input.product ? `Product: ${input.product}` : '',
    input.quantity ? `Quantity/MOQ: ${input.quantity}` : '',
    `Locale: ${input.locale}`,
    `Message: ${input.message}`
  ].filter(Boolean);

  const toEmail = process.env.INQUIRY_TO_EMAIL ?? 'liuzixuitalia@163.com';
  const resendKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.INQUIRY_FROM_EMAIL ?? 'NORVERA Inquiry <onboarding@resend.dev>';
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  let delivered = false;

  try {
    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: `[NORVERA Inquiry] ${input.name}${input.company ? ` · ${input.company}` : ''}`,
          text: lines.join('\n')
        })
      });
      if (res.ok) delivered = true;
      else console.error('[inquiry] Resend error', res.status, await res.text());
    }

    if (token && chatId) {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({chat_id: chatId, text: lines.join('\n')})
      });
      if (res.ok) delivered = true;
    }

    if (!delivered) {
      // Keep the lead visible in server logs when no external channel is configured.
      console.info('[inquiry]', lines.join(' | '));
    }
  } catch (err) {
    // Notification is best-effort; never lose the user because delivery failed.
    console.error('[inquiry] delivery failed', err);
    console.info('[inquiry]', lines.join(' | '));
  }

  return {ok: true};
}
