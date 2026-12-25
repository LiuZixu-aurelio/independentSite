import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Eyebrow, Card} from '@/components/ui';
import {site} from '@/content/site';

export default async function ContactPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Contact');

  const channels = [
    {label: t('channels.email'), value: site.email, href: `mailto:${site.email}`},
    ...(site.secondaryEmail
      ? [{label: t('channels.email'), value: site.secondaryEmail, href: `mailto:${site.secondaryEmail}`}]
      : []),
    ...(site.whatsapp
      ? [{label: t('channels.whatsapp'), value: site.whatsappDisplay, href: site.whatsapp}]
      : []),
    ...(site.telegram ? [{label: t('channels.telegram'), value: 'Telegram', href: site.telegram}] : [])
  ];

  return (
    <div className="container-x py-16 md:py-20">
      <div className="max-w-2xl">
        <Eyebrow>ALVA · DIRECT</Eyebrow>
        <h1 className="mt-3 text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[44px]">
          {t('title')}
        </h1>
        <p className="mt-4 text-[16px] leading-7 text-muted">{t('subtitle')}</p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {channels.map((c) => (
          <a key={c.href} href={c.href} target="_blank" rel="noreferrer" className="block">
            <Card className="h-full transition-colors hover:bg-subtle/60">
              <div className="text-[13px] font-medium text-muted">{c.label}</div>
              <div className="mt-2 text-[16px] font-semibold break-all">{c.value}</div>
            </Card>
          </a>
        ))}
      </div>

      {site.wechat && (
        <Card className="mt-4">
          <div className="text-[13px] font-medium text-muted">{t('channels.wechat')}</div>
          <div className="mt-2 text-[16px] font-semibold">{site.wechat}</div>
        </Card>
      )}

      <p className="mt-8 text-[13px] leading-6 text-tertiary">{t('responseNote')}</p>
    </div>
  );
}
