import Image from 'next/image';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Eyebrow, Card} from '@/components/ui';
import {assetPath} from '@/lib/asset-path';

type Stat = {value: string; label: string};
type Capability = {title: string; desc: string};

const factoryPhotos = [
  '/images/factory/gate.jpg',
  '/images/factory/aerial-01.jpg',
  '/images/factory/aerial-02.jpg',
  '/images/factory/aerial-04.jpg'
];

export default async function AboutPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  const t = await getTranslations('About');
  const stats = t.raw('stats') as Stat[];
  const capabilities = t.raw('capabilities.items') as Capability[];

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

      <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-separator py-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-[28px] font-semibold tracking-[-0.02em]">{s.value}</dt>
            <dd className="mt-1 text-[13px] text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-14">
        <h2 className="text-[24px] font-semibold tracking-[-0.01em]">
          {t('capabilities.title')}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {capabilities.map((c) => (
            <Card key={c.title}>
              <h3 className="text-[16px] font-semibold">{c.title}</h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{c.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-[24px] font-semibold tracking-[-0.01em]">
          {t('galleryTitle')}
        </h2>
        <p className="mt-2 text-[14px] text-muted">{t('factoryNote')}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {factoryPhotos.map((src, idx) => (
            <div
              key={src}
              className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-separator bg-surface shadow-card"
            >
              <Image
                src={assetPath(src)}
                alt={`${t('galleryTitle')} ${idx + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
