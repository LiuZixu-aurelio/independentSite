import type {ReactNode} from 'react';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {FloatingContact} from '@/components/FloatingContact';
import {site} from '@/content/site';
import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const tc = await getTranslations({locale, namespace: 'Common'});
  const th = await getTranslations({locale, namespace: 'Home.hero'});
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, `/${l}`])
  );
  return {
    title: {
      default: `${tc('brandName')} — ${tc('brandTag')}`,
      template: `%s · ${tc('brandName')}`
    },
    description: th('subtitle'),
    alternates: {languages}
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'NORVERA',
    description: 'Daily-chemical source factory & OEM/ODM partner for Russia and Central Asia.',
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tianjin',
      addressCountry: 'CN'
    }
  };

  return (
    <html lang={locale}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(orgJsonLd)}}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <FloatingContact />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
