import Image from 'next/image';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Eyebrow, Card} from '@/components/ui';
import {Reveal} from '@/components/Reveal';
import {assetPath} from '@/lib/asset-path';

type Stat = {value: string; label: string};
type Capability = {title: string; desc: string};

const factoryPhotos = [
  '/images/factory/campus.webp',
  '/images/factory/filling-line.webp',
  '/images/factory/mixing-tanks.webp',
  '/images/factory/packing-line.webp',
  '/images/factory/dispatch-forklift.webp',
  '/images/factory/warehouse-ibc.webp'
];

const factoryVideos = [
  {src: '/videos/factory/workshop-01.mp4', poster: '/images/factory/filling-line.webp'},
  {src: '/videos/factory/workshop-02.mp4', poster: '/images/factory/mixing-tanks.webp'},
  {src: '/videos/factory/logistics-01.mp4', poster: '/images/factory/dispatch-forklift.webp'}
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
      <Reveal className="max-w-3xl">
        <Eyebrow>ALVA · TIANJIN</Eyebrow>
        <h1 className="mt-3 text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[44px]">
          {t('title')}
        </h1>
        <p className="mt-4 text-[16px] leading-7 text-muted">{t('subtitle')}</p>
        <p className="mt-4 text-[15px] leading-7 text-muted">{t('intro')}</p>
      </Reveal>

      <Reveal delay={100}>
        <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-separator py-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-[28px] font-semibold tracking-[-0.02em]">{s.value}</dt>
              <dd className="mt-1 text-[13px] text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* R&D Lab visual highlight */}
      <Reveal className="mt-14">
        <section className="grid gap-8 rounded-[24px] border border-separator bg-subtle/50 p-6 md:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-[24px] font-semibold tracking-[-0.01em]">{t('labTitle')}</h2>
            <p className="mt-3 text-[15px] leading-7 text-muted">{t('labDesc')}</p>
          </div>
          <div className="overflow-hidden rounded-[18px] border border-separator bg-surface shadow-card">
            <Image
              src={assetPath('/images/factory/qc-lab.webp')}
              alt={t('labTitle')}
              width={1600}
              height={900}
              className="aspect-video h-auto w-full object-cover"
            />
          </div>
        </section>
      </Reveal>

      <section className="mt-14">
        <Reveal>
          <h2 className="text-[24px] font-semibold tracking-[-0.01em]">
            {t('capabilities.title')}
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, idx) => (
            <Reveal key={c.title} delay={idx * 70}>
              <Card className="h-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <h3 className="text-[16px] font-semibold">{c.title}</h3>
                <p className="mt-2 text-[14px] leading-6 text-muted">{c.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Live Factory Videos */}
      <section className="mt-16">
        <Reveal>
          <h2 className="text-[24px] font-semibold tracking-[-0.01em]">{t('videoTitle')}</h2>
          <p className="mt-2 text-[14px] text-muted">{t('videoDesc')}</p>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {factoryVideos.map((v, idx) => (
            <Reveal key={v.src} delay={idx * 80}>
              <div className="overflow-hidden rounded-[18px] border border-separator bg-ink shadow-card">
                <video
                  src={assetPath(v.src)}
                  poster={assetPath(v.poster)}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="aspect-video w-full object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Factory Photos */}
      <section className="mt-16">
        <Reveal>
          <h2 className="text-[24px] font-semibold tracking-[-0.01em]">
            {t('galleryTitle')}
          </h2>
          <p className="mt-2 text-[14px] text-muted">{t('factoryNote')}</p>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {factoryPhotos.map((src, idx) => (
            <Reveal key={src} delay={idx * 70}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[18px] border border-separator bg-surface shadow-card">
                <Image
                  src={assetPath(src)}
                  alt={`${t('galleryTitle')} ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 560px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
