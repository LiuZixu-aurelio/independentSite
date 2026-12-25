import Image from 'next/image';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {ButtonLink, Eyebrow, Card} from '@/components/ui';
import {Reveal} from '@/components/Reveal';
import {assetPath} from '@/lib/asset-path';

type CertItem = {title: string; desc: string};

const honors = [
  {src: '/images/certifications/top-500.webp', title: 'Top 500 Industry Enterprises in China'},
  {src: '/images/certifications/famous-brand.webp', title: 'China Famous Brand'},
  {src: '/images/certifications/aaa-credit.webp', title: 'AAA Credit Enterprise (Quality, Service & Integrity)'},
  {src: '/images/certifications/green-eco.webp', title: 'China Green & Eco-Friendly Quality Product'},
  {src: '/images/certifications/integrity-315.webp', title: 'China 3·15 Integrity Brand'},
  {src: '/images/certifications/national-standard.webp', title: 'National Standard Qualified & Quality-Assured Product'}
];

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
      <Reveal className="max-w-3xl">
        <Eyebrow>ALVA · COMPLIANCE</Eyebrow>
        <h1 className="mt-3 text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[44px]">
          {t('title')}
        </h1>
        <p className="mt-4 text-[16px] leading-7 text-muted">{t('subtitle')}</p>
        <p className="mt-4 text-[15px] leading-7 text-muted">{t('intro')}</p>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {items.map((c, idx) => (
          <Reveal key={c.title} delay={idx * 70}>
            <Card className="h-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
              <h3 className="text-[17px] font-semibold">{c.title}</h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{c.desc}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <section className="mt-16">
        <Reveal>
          <h2 className="text-[24px] font-semibold tracking-[-0.01em]">
            {t('honorsTitle')}
          </h2>
          <p className="mt-2 max-w-2xl text-[14px] leading-6 text-muted">
            {t('honorsDesc')}
          </p>
        </Reveal>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {honors.map((h, idx) => (
            <Reveal key={h.src} delay={idx * 60}>
              <figure className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-separator bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden bg-subtle/40 p-3">
                  <Image
                    src={assetPath(h.src)}
                    alt={h.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="border-t border-separator px-4 py-3 text-[13px] font-medium leading-snug text-ink">
                  {h.title}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <p className="mt-10 rounded-[18px] border border-dashed border-separator bg-subtle/50 p-6 text-[13px] leading-6 text-tertiary">
        {t('note')}
      </p>

      <div className="mt-10">
        <ButtonLink href="/quote">{tc('getQuote')}</ButtonLink>
      </div>
    </div>
  );
}
