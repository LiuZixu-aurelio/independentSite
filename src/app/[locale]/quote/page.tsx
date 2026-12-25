import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Card, Eyebrow} from '@/components/ui';
import {QuoteForm} from '@/components/QuoteForm';

export default async function QuotePage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Quote');

  return (
    <div className="container-x py-16 md:py-20">
      <div className="max-w-2xl">
        <Eyebrow>ALVA · B2B QUOTE</Eyebrow>
        <h1 className="mt-3 text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[44px]">
          {t('title')}
        </h1>
        <p className="mt-4 text-[16px] leading-7 text-muted">{t('subtitle')}</p>
      </div>

      <div className="mt-12 max-w-3xl">
        <Card>
          <QuoteForm />
        </Card>
      </div>
    </div>
  );
}
