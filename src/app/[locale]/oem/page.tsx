import Image from 'next/image';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {ButtonLink, Eyebrow, Card} from '@/components/ui';
import {Reveal} from '@/components/Reveal';
import {assetPath} from '@/lib/asset-path';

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
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <Reveal>
          <Eyebrow>ALVA · OEM / ODM</Eyebrow>
          <h1 className="mt-3 text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[44px]">
            {t('title')}
          </h1>
          <p className="mt-4 text-[16px] leading-7 text-muted">{t('subtitle')}</p>
          <div className="mt-8">
            <ButtonLink href="/quote">{t('cta.button')}</ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-[24px] border border-separator bg-surface shadow-card">
            <Image
              src={assetPath('/images/oem/oem-showcase.jpg')}
              alt={t('title')}
              width={1600}
              height={900}
              className="aspect-video h-auto w-full object-cover"
              priority
            />
          </div>
        </Reveal>
      </div>

      {/* Process */}
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, idx) => (
          <Reveal key={s.title} delay={idx * 70}>
            <Card className="flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-md">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-[13px] font-semibold text-accent">
                0{idx + 1}
              </span>
              <h3 className="mt-4 text-[16px] font-semibold leading-6">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{s.desc}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Customizable + R&D Lab visual */}
      <Reveal className="mt-16">
        <section className="grid gap-8 rounded-[24px] border border-separator bg-subtle/50 p-8 md:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="text-[24px] font-semibold tracking-[-0.01em]">
              {t('customizable.title')}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {customizable.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-6">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-[18px] border border-separator bg-surface shadow-card">
            <Image
              src={assetPath('/images/factory/qc-lab.webp')}
              alt={t('customizable.title')}
              width={1600}
              height={900}
              className="aspect-video h-auto w-full object-cover"
            />
          </div>
        </section>
      </Reveal>

      {/* CTA */}
      <Reveal className="mt-16">
        <section className="flex flex-col items-start gap-4 border-t border-separator pt-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-[24px] font-semibold tracking-[-0.01em]">{t('cta.title')}</h2>
            <p className="mt-2 text-[15px] leading-7 text-muted">{t('cta.desc')}</p>
          </div>
          <ButtonLink href="/quote">{t('cta.button')}</ButtonLink>
        </section>
      </Reveal>
    </div>
  );
}
