'use client';

import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {site} from '@/content/site';

export function FloatingContact() {
  const tc = useTranslations('Common');

  return (
    <div className="fixed right-4 bottom-5 z-40 flex items-center gap-2 sm:right-6 sm:bottom-6">
      {site.whatsapp && (
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp ${site.whatsappDisplay}`}
          className="group flex h-11 items-center gap-2.5 rounded-full border border-separator bg-surface/90 px-4 text-[13px] font-medium text-ink shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
          </span>
          <span className="hidden sm:inline">WhatsApp</span>
          <span className="sm:hidden">WA</span>
        </a>
      )}

      <Link
        href="/quote"
        className="flex h-11 items-center gap-2 rounded-full bg-accent px-4 text-[13px] font-medium text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-lg"
      >
        <span>{tc('getQuote')}</span>
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
