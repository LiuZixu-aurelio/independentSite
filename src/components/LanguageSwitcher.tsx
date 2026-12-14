'use client';

import {useTransition} from 'react';
import {useLocale} from 'next-intl';
import {routing} from '@/i18n/routing';
import {usePathname, useRouter} from '@/i18n/navigation';
import {cn} from './ui';

const labels: Record<string, string> = {ru: 'RU', en: 'EN', kk: 'KZ'};

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center rounded-full border border-separator bg-surface/60 p-0.5"
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          disabled={pending}
          aria-pressed={loc === locale}
          onClick={() =>
            startTransition(() => {
              router.replace(pathname, {locale: loc});
            })
          }
          className={cn(
            'h-8 rounded-full px-2.5 text-[12px] font-semibold transition-colors',
            loc === locale
              ? 'bg-accent text-white'
              : 'text-muted hover:text-ink'
          )}
        >
          {labels[loc]}
        </button>
      ))}
    </div>
  );
}
