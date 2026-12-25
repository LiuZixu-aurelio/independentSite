import Image from 'next/image';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {ButtonLink, Eyebrow, Badge} from '@/components/ui';
import {ProductGallery} from '@/components/ProductGallery';
import {Reveal} from '@/components/Reveal';
import {products, localizedName, localizedImages} from '@/content/products';
import {assetPath} from '@/lib/asset-path';
import type {Locale} from '@/i18n/routing';

export function generateStaticParams() {
  return products.map((p) => ({slug: p.slug}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string; slug: string}>;
}): Promise<Metadata> {
  const {locale, slug} = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  const loc = locale as Locale;
  const name = localizedName(product, locale);
  const description = product.description[loc];
  const image = assetPath(localizedImages(product, locale)[0]);

  return {
    title: name,
    description,
    alternates: {
      canonical: `/${locale}/products/${slug}/`,
      languages: {
        ru: `/ru/products/${slug}/`,
        en: `/en/products/${slug}/`,
        kk: `/kk/products/${slug}/`,
        'x-default': `/en/products/${slug}/`
      }
    },
    openGraph: {
      title: name,
      description,
      images: [{url: image, alt: name}]
    }
  };
}

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{locale: string; slug: string}>;
}) {
  const {locale, slug} = await params;
  setRequestLocale(locale);

  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const t = await getTranslations('Products');
  const tp = await getTranslations('Products.categories');
  const loc = locale as Locale;
  const name = localizedName(product, locale);
  const description = product.description[loc];
  const highlights = product.highlights[loc];
  const packSpec = product.packSpec[loc];
  const shelfLife = product.shelfLife[loc];
  const moq = product.moq[loc];
  const gallery = localizedImages(product, locale);
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image: gallery.map((img) => assetPath(img)),
    brand: {'@type': 'Brand', name: 'ALVA'},
    manufacturer: {'@type': 'Organization', name: 'ALVA'}
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: t('title'), item: `/${locale}/products/`},
      {'@type': 'ListItem', position: 2, name, item: `/${locale}/products/${slug}/`}
    ]
  };

  return (
    <div className="container-x py-16 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(productJsonLd)}}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbJsonLd)}}
      />
      <Link
        href="/products"
        className="text-[13px] font-medium text-muted hover:text-ink"
      >
        ← {t('title')}
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[440px_1fr] lg:items-start">
        <Reveal>
          <ProductGallery
            images={gallery}
            alt={name}
            emptyLabel={t('photoPending')}
          />
        </Reveal>

        <Reveal delay={100}>
          <Eyebrow>{tp(`${product.category}.name`)}</Eyebrow>
          <h1 className="mt-3 text-[32px] font-semibold tracking-[-0.02em] md:text-[42px]">
            {name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {product.oem && <Badge>{t('oemLabel')}</Badge>}
            <Badge>{tp(`${product.category}.name`)}</Badge>
          </div>

          <p className="mt-6 text-[15px] leading-7 text-muted">
            {description}
          </p>

          {highlights.length > 0 && (
            <div className="mt-6">
              <h2 className="text-[14px] font-semibold uppercase tracking-[0.04em] text-ink">
                {t('highlightsTitle')}
              </h2>
              <ul className="mt-3 space-y-2 text-[14px] leading-6 text-muted">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 rounded-[18px] border border-separator bg-subtle/50 p-6">
            <dl className="space-y-3.5 text-[14px]">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t('packLabel')}</dt>
                <dd className="text-right font-medium">{packSpec}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t('shelfLifeLabel')}</dt>
                <dd className="text-right font-medium">{shelfLife}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t('originLabel')}</dt>
                <dd className="text-right font-medium">{t('originValue')}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t('moqLabel')}</dt>
                <dd className="text-right font-medium">{moq}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t('oemLabel')}</dt>
                <dd className="text-right font-medium">{product.oem ? '✓' : '—'}</dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-separator pt-4 text-[12px] text-tertiary">
              {t('priceNote')}
            </p>
          </div>

          <div className="mt-8">
            <ButtonLink href={`/quote?product=${product.slug}`}>
              {t('inquire')}
            </ButtonLink>
          </div>
        </Reveal>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-separator pt-14">
          <Reveal>
            <h2 className="text-[22px] font-semibold tracking-[-0.01em]">
              {t('relatedTitle')}
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {related.map((p, idx) => {
              const rName = localizedName(p, locale);
              return (
                <Reveal key={p.slug} delay={idx * 70}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="group flex flex-col overflow-hidden rounded-[18px] border border-separator bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-subtle/50">
                      <Image
                        src={assetPath(localizedImages(p, locale)[0])}
                        alt={rName}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-[15px] font-semibold group-hover:text-accent">
                        {rName}
                      </div>
                      <div className="mt-1 text-[12px] text-muted">{p.packSpec[loc]}</div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
