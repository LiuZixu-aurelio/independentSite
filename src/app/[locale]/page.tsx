import Image from 'next/image';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {ButtonLink, Eyebrow, Card, Badge} from '@/components/ui';
import {Reveal} from '@/components/Reveal';
import {brands} from '@/content/brands';
import {products, localizedName, localizedImages} from '@/content/products';
import {assetPath} from '@/lib/asset-path';
import type {Locale} from '@/i18n/routing';

type Stat = {value: string; label: string};
type ValueItem = {title: string; desc: string};

export default async function HomePage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Home');
  const tc = await getTranslations('Common');
  const tp = await getTranslations('Products');
  const loc = locale as Locale;

  const stats = t.raw('hero.stats') as Stat[];
  const values = t.raw('values.items') as ValueItem[];
  const oemPoints = t.raw('oem.points') as string[];

  return (
    <>
      {/* Hero */}
      <section className="hero-glow relative overflow-hidden border-b border-separator bg-subtle/40">
        <div className="container-x py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <Reveal>
              <Eyebrow>{t('hero.eyebrow')}</Eyebrow>
              <h1 className="mt-4 text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[52px]">
                {t('hero.title')}
              </h1>
              <p className="mt-6 max-w-2xl text-[17px] leading-7 text-muted md:text-[18px] md:leading-8">
                {t('hero.subtitle')}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/quote">{t('hero.ctaPrimary')}</ButtonLink>
                <ButtonLink href="/products" variant="secondary">
                  {t('hero.ctaSecondary')}
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[24px] border border-separator bg-surface shadow-lg">
                <Image
                  src={assetPath('/images/factory/campus.webp')}
                  alt={t('hero.eyebrow')}
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  priority
                />
                <div className="glass absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-[14px] border border-white/50 px-4 py-2.5 text-[13px] font-medium text-ink shadow-sm">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    {t('factoryLive.heroBadge')}
                  </span>
                  <span className="text-[12px] text-muted">EAC / OEM</span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-separator pt-10 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[32px] font-semibold tracking-[-0.02em] text-ink">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-[14px] text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-20">
        <Reveal className="max-w-2xl">
          <Eyebrow>{t('values.title')}</Eyebrow>
          <p className="mt-3 text-[15px] leading-7 text-muted">{t('values.subtitle')}</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {values.map((v, idx) => (
            <Reveal key={v.title} delay={idx * 80}>
              <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-md">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-[13px] font-semibold text-accent">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-[17px] font-semibold">{v.title}</h3>
                <p className="mt-2 text-[14px] leading-6 text-muted">{v.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="border-y border-separator bg-subtle/40">
        <div className="container-x py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <Eyebrow>{t('featured.eyebrow')}</Eyebrow>
              <h2 className="mt-3 text-[30px] font-semibold tracking-[-0.02em] md:text-[38px]">
                {t('featured.title')}
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-muted">{t('featured.subtitle')}</p>
            </Reveal>
            <Reveal delay={100}>
              <ButtonLink href="/products" variant="secondary">
                {tc('viewProducts')} →
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, idx) => {
              const name = localizedName(p, locale);
              const cover = localizedImages(p, locale)[0];
              return (
                <Reveal key={p.slug} delay={idx * 70}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-separator bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                    <Link
                      href={`/products/${p.slug}`}
                      className="relative block aspect-[3/4] overflow-hidden bg-subtle/50"
                    >
                      <Image
                        src={assetPath(cover)}
                        alt={name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[15px] font-semibold leading-snug">
                          <Link href={`/products/${p.slug}`} className="hover:text-accent">
                            {name}
                          </Link>
                        </h3>
                        {p.oem && <Badge>OEM</Badge>}
                      </div>
                      <p className="mt-2 text-[12px] leading-5 text-muted">
                        {p.packSpec[loc]}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-separator/70 pt-4 text-[13px]">
                        <ButtonLink
                          href={`/quote?product=${p.slug}`}
                          variant="soft"
                          className="h-8 px-3.5 text-[13px]"
                        >
                          {tp('inquire')}
                        </ButtonLink>
                        <Link
                          href={`/products/${p.slug}`}
                          className="whitespace-nowrap font-medium text-muted transition-colors hover:text-ink"
                        >
                          {tp('details')} →
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Factory Video Footage */}
      <section className="container-x py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <Eyebrow>{t('factoryLive.eyebrow')}</Eyebrow>
            <h2 className="mt-3 text-[30px] font-semibold tracking-[-0.02em] md:text-[38px]">
              {t('factoryLive.title')}
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-muted">{t('factoryLive.subtitle')}</p>
          </Reveal>
          <Reveal delay={100}>
            <ButtonLink href="/about" variant="secondary">
              {t('factoryLive.cta')} →
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[22px] border border-separator bg-ink shadow-card">
              <video
                src={assetPath('/videos/factory/workshop-01.mp4')}
                poster={assetPath('/images/factory/filling-line.webp')}
                autoPlay
                loop
                muted
                playsInline
                className="aspect-video w-full object-cover"
              />
              <div className="glass absolute right-4 bottom-4 left-4 rounded-[12px] border border-white/40 px-3.5 py-2 text-[13px] font-medium text-ink">
                {t('factoryLive.workshopLabel')}
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-[22px] border border-separator bg-ink shadow-card">
              <video
                src={assetPath('/videos/factory/logistics-01.mp4')}
                poster={assetPath('/images/factory/dispatch-forklift.webp')}
                autoPlay
                loop
                muted
                playsInline
                className="aspect-video w-full object-cover"
              />
              <div className="glass absolute right-4 bottom-4 left-4 rounded-[12px] border border-white/40 px-3.5 py-2 text-[13px] font-medium text-ink">
                {t('factoryLive.logisticsLabel')}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OEM / bulk customization */}
      <section className="border-t border-separator bg-subtle/40">
        <div className="container-x py-20">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <Eyebrow>{t('oem.eyebrow')}</Eyebrow>
              <h2 className="mt-3 text-[30px] font-semibold tracking-[-0.02em] md:text-[38px]">
                {t('oem.title')}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-muted">{t('oem.desc')}</p>
              <ul className="mt-6 space-y-3">
                {oemPoints.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px] leading-6">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/oem" variant="secondary">
                  {t('oem.cta')} →
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-[24px] border border-separator bg-surface shadow-card">
                <Image
                  src={assetPath('/images/oem/oem-showcase.jpg')}
                  alt={t('oem.title')}
                  width={1600}
                  height={900}
                  className="aspect-video h-auto w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Brands Marquee */}
      <section className="border-t border-separator">
        <div className="container-x py-20">
          <Reveal className="max-w-2xl">
            <Eyebrow>{t('brands.eyebrow')}</Eyebrow>
            <h2 className="mt-3 text-[30px] font-semibold tracking-[-0.02em] md:text-[36px]">
              {t('brands.title')}
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-muted">{t('brands.subtitle')}</p>
          </Reveal>

          <div className="marquee-wrap relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="marquee-track gap-3 py-1">
              {[...brands, ...brands].map((b, idx) => (
                <span
                  key={`${b.name}-${idx}`}
                  className="shrink-0 rounded-full border border-separator bg-surface px-5 py-2.5 text-[14px] font-medium text-ink shadow-xs"
                >
                  {b.name}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-5 text-[12px] text-tertiary">{t('brands.note')}</p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-x py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#132222] p-8 text-white shadow-lg md:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/40 blur-3xl"
            />
            <div className="relative max-w-2xl">
              <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-white md:text-[36px]">
                {t('cta.title')}
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-white/80">{t('cta.desc')}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/quote">{t('cta.button')}</ButtonLink>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/20"
                >
                  {tc('contactUs')}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
