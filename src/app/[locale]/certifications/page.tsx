import Image from 'next/image';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {ButtonLink, Eyebrow, Card} from '@/components/ui';
import {assetPath} from '@/lib/asset-path';

type CertItem = {title: string; desc: string};

export default async function CertificationsPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Certifications');
  const tc = await getTranslations('Common');
  const items = t.raw('items') as CertItem[];

  return (
    <div className="container-x py-16 md:py-20">
      <div className="max-w-3xl">
        <Eyebrow>{t('title')}</Eyebrow>
        <h1 className="mt-3 text-[36px] font-semibold tracking-[-0.02em] md:text-[46px]">
          {t('title')}
        </h1>
        <p className="mt-4 text-[16px] leading-7 text-muted">{t('subtitle')}</p>
        <p className="mt-4 text-[15px] leading-7 text-muted">{t('intro')}</p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {items.map((c) => (
          <Card key={c.title}>
            <h3 className="text-[17px] font-semibold">{c.title}</h3>
            <p className="mt-2 text-[14px] leading-6 text-muted">{c.desc}</p>
          </Card>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="text-[24px] font-semibold tracking-[-0.01em]">
          {t('honorsTitle')}
        </h2>
        <p className="mt-2 max-w-2xl text-[14px] leading-6 text-muted">
          {t('honorsDesc')}
        </p>
        <div className="mt-6 max-w-2xl overflow-hidden rounded-[18px] border border-separator bg-surface shadow-card">
          <Image
            src={assetPath('/images/certifications/honors.jpg')}
            alt={t('honorsTitle')}
            width={888}
            height={1920}
            className="h-auto w-full object-contain"
          />
        </div>
      </section>

      <p className="mt-8 rounded-[18px] border border-dashed border-separator bg-subtle/50 p-6 text-[13px] leading-6 text-tertiary">
        {t('note')}
      </p>

      <div className="mt-10">
        <ButtonLink href="/quote">{tc('getQuote')}</ButtonLink>
      </div>
    </div>
  );
}
