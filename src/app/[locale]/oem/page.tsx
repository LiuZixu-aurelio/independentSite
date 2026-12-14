import {getTranslations, setRequestLocale} from 'next-intl/server';
import {ButtonLink, Eyebrow, Card} from '@/components/ui';

type Step = {title: string; desc: string};

export default async function OemPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Oem');
  const steps = t.raw('steps') as Step[];
  const customizable = t.raw('customizable.items') as string[];

  return (
    <div className="container-x py-16 md:py-20">
      <div className="max-w-3xl">
        <Eyebrow>{t('title')}</Eyebrow>
        <h1 className="mt-3 text-[36px] font-semibold tracking-[-0.02em] md:text-[46px]">
          {t('title')}
        </h1>
        <p className="mt-4 text-[16px] leading-7 text-muted">{t('subtitle')}</p>
      </div>

      {/* Process */}
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <Card key={s.title} className="flex flex-col">
            <h3 className="text-[16px] font-semibold leading-6">{s.title}</h3>
            <p className="mt-2 text-[14px] leading-6 text-muted">{s.desc}</p>
          </Card>
        ))}
      </div>

      {/* Customizable */}
      <section className="mt-16 rounded-[24px] border border-separator bg-subtle/50 p-8 md:p-12">
        <h2 className="text-[24px] font-semibold tracking-[-0.01em]">
          {t('customizable.title')}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {customizable.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[15px] leading-6">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-16 flex flex-col items-start gap-4 border-t border-separator pt-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-[24px] font-semibold tracking-[-0.01em]">{t('cta.title')}</h2>
          <p className="mt-2 text-[15px] leading-7 text-muted">{t('cta.desc')}</p>
        </div>
        <ButtonLink href="/quote">{t('cta.button')}</ButtonLink>
      </section>
    </div>
  );
}
