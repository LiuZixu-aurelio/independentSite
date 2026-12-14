import Image from 'next/image';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {ButtonLink, Eyebrow, Card} from '@/components/ui';
import {brands} from '@/content/brands';
import {categoryOrder, productsByCategory, localizedName} from '@/content/products';
import {assetPath} from '@/lib/asset-path';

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
  const tp = await getTranslations('Products.categories');

  const stats = t.raw('hero.stats') as Stat[];
  const values = t.raw('values.items') as ValueItem[];
  const oemPoints = t.raw('oem.points') as string[];

  return (
    <>
      {/* Hero */}
      <section className="border-b border-separator bg-subtle/40">
        <div className="container-x py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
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
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-separator bg-surface shadow-card">
              <Image
                src={assetPath('/images/factory/aerial-01.jpg')}
                alt={t('hero.eyebrow')}
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-separator pt-10 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-[32px] font-semibold tracking-[-0.02em]">{s.value}</dt>
                <dd className="mt-1 text-[14px] text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-20">
        <div className="max-w-2xl">
          <Eyebrow>{t('values.title')}</Eyebrow>
          <p className="mt-3 text-[15px] leading-7 text-muted">{t('values.subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <Card key={v.title}>
              <h3 className="text-[17px] font-semibold">{v.title}</h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{v.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="border-y border-separator bg-subtle/40">
        <div className="container-x py-20">
          <div className="max-w-2xl">
            <Eyebrow>{t('categories.eyebrow')}</Eyebrow>
            <h2 className="mt-3 text-[30px] font-semibold tracking-[-0.02em] md:text-[38px]">
              {t('categories.title')}
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-muted">{t('categories.subtitle')}</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {categoryOrder.map((cat) => {
              const items = productsByCategory(cat).slice(0, 4);
              return (
                <Card key={cat} className="flex flex-col">
                  <h3 className="text-[18px] font-semibold">{tp(`${cat}.name`)}</h3>
                  <p className="mt-2 text-[14px] leading-6 text-muted">{tp(`${cat}.desc`)}</p>
                  <ul className="mt-4 space-y-1.5 text-[14px] text-ink">
                    {items.map((p) => (
                      <li key={p.slug} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        <Link href={`/products/${p.slug}`} className="hover:text-accent">
                          {localizedName(p, locale)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/products"
                    className="mt-auto pt-5 text-[14px] font-medium text-accent hover:text-accent-hover"
                  >
                    {tc('viewProducts')} →
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* OEM / bulk customization */}
      <section className="container-x py-20">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <Eyebrow>{t('oem.eyebrow')}</Eyebrow>
            <h2 className="mt-3 text-[30px] font-semibold tracking-[-0.02em] md:text-[38px]">
              {t('oem.title')}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-muted">{t('oem.desc')}</p>
            <div className="mt-6">
              <ButtonLink href="/oem" variant="secondary">
                {t('oem.cta')}
              </ButtonLink>
            </div>
          </div>
          <Card>
            <ul className="space-y-3">
              {oemPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] leading-6">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* Brands */}
      <section className="border-t border-separator bg-subtle/40">
        <div className="container-x py-20">
          <div className="max-w-2xl">
            <Eyebrow>{t('brands.eyebrow')}</Eyebrow>
            <h2 className="mt-3 text-[30px] font-semibold tracking-[-0.02em] md:text-[36px]">
              {t('brands.title')}
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-muted">{t('brands.subtitle')}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {brands.map((b) => (
              <span
                key={b.name}
                className="rounded-full border border-separator bg-surface px-4 py-2 text-[14px] font-medium text-ink"
              >
                {b.name}
              </span>
            ))}
          </div>
          <p className="mt-5 text-[12px] text-tertiary">{t('brands.note')}</p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-x py-20">
        <Card className="bg-ink text-white [--color-separator:rgba(255,255,255,0.14)]">
          <div className="max-w-2xl">
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] md:text-[34px]">
              {t('cta.title')}
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-white/70">{t('cta.desc')}</p>
            <div className="mt-7">
              <ButtonLink href="/quote">{t('cta.button')}</ButtonLink>
            </div>
          </div>
        </Card>
      </section>
    </>
  );
}
