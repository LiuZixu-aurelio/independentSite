import Image from 'next/image';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {ButtonLink, Eyebrow, Badge} from '@/components/ui';
import {categoryOrder, productsByCategory, localizedName, localizedImages} from '@/content/products';
import {assetPath} from '@/lib/asset-path';
import type {Locale} from '@/i18n/routing';

export default async function ProductsPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Products');
  const tp = await getTranslations('Products.categories');

  return (
    <div className="container-x py-16 md:py-20">
      <div className="max-w-2xl">
        <Eyebrow>ALVA · CATALOG</Eyebrow>
        <h1 className="mt-3 text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[44px]">
          {t('title')}
        </h1>
        <p className="mt-4 text-[16px] leading-7 text-muted">{t('subtitle')}</p>
        <p className="mt-2 text-[13px] text-tertiary">{t('priceNote')}</p>
      </div>

      <div className="mt-14 space-y-16">
        {categoryOrder.map((cat) => (
          <section key={cat}>
            <div className="flex flex-col gap-1 border-b border-separator pb-4">
              <h2 className="text-[22px] font-semibold tracking-[-0.01em]">
                {tp(`${cat}.name`)}
              </h2>
              <p className="text-[14px] text-muted">{tp(`${cat}.desc`)}</p>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {productsByCategory(cat).map((p) => {
                const name = localizedName(p, locale);
                const cover = localizedImages(p, locale)[0];
                const packSpec = p.packSpec?.[locale as Locale];
                return (
                  <article
                    key={p.slug}
                    className="flex flex-col overflow-hidden rounded-[18px] border border-separator bg-surface shadow-card transition-shadow hover:shadow-md"
                  >
                    <Link
                      href={`/products/${p.slug}`}
                      className="relative block aspect-[3/4] w-full overflow-hidden bg-subtle/50"
                    >
                      {cover ? (
                        <Image
                          src={assetPath(cover)}
                          alt={name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-contain transition-transform duration-300 hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center px-4 text-center text-[13px] text-tertiary">
                          {t('photoPending')}
                        </div>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[16px] font-semibold leading-6">
                          <Link href={`/products/${p.slug}`} className="hover:text-accent">
                            {name}
                          </Link>
                        </h3>
                        {p.oem && <Badge>{t('oemLabel')}</Badge>}
                      </div>

                      {packSpec && (
                        <p className="mt-2 text-[13px] text-muted">{packSpec}</p>
                      )}

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-separator/70 pt-4">
                        <ButtonLink
                          href={`/quote?product=${p.slug}`}
                          variant="soft"
                          className="h-9 px-4 text-[13px]"
                        >
                          {t('inquire')}
                        </ButtonLink>
                        <Link
                          href={`/products/${p.slug}`}
                          className="whitespace-nowrap text-[13px] font-medium text-muted transition-colors hover:text-ink"
                        >
                          {t('details')} →
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
