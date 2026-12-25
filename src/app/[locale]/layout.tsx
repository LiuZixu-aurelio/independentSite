import type {ReactNode} from 'react';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {FloatingContact} from '@/components/FloatingContact';
import {Analytics} from '@/components/Analytics';
import {site} from '@/content/site';
import {assetPath} from '@/lib/asset-path';
import '../globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://independentsite.workers.dev';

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
  const languages = {
    ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}/`])),
    'x-default': '/en/'
  };
  const title = `${tc('brandName')} — ${tc('brandTag')}`;
  const description = th('subtitle');
  const ogImage = assetPath('/images/factory/campus.webp');

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s · ${tc('brandName')}`
    },
    description,
    alternates: {
      canonical: `/${locale}/`,
      languages
    },
    openGraph: {
      type: 'website',
      locale,
      title,
      description,
      siteName: tc('brandName'),
      images: [{url: ogImage, width: 1600, height: 1200, alt: tc('brandName')}]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage]
    }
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
    name: 'ALVA',
    url: siteUrl,
    logo: `${siteUrl}${assetPath('/icon.svg')}`,
    description: 'Own Tianjin daily-chemical factory & vetted China direct source-factory network for Russia and Central Asia.',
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
        <Analytics />
      </body>
    </html>
  );
}
