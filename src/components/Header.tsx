'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {cn, ButtonLink} from './ui';
import {BrandMark} from './BrandMark';
import {LanguageSwitcher} from './LanguageSwitcher';

const navItems = [
  {key: 'home', href: '/'},
  {key: 'products', href: '/products'},
  {key: 'oem', href: '/oem'},
  {key: 'about', href: '/about'},
  {key: 'certifications', href: '/certifications'},
  {key: 'contact', href: '/contact'}
] as const;

export function Header() {
  const t = useTranslations('Nav');
  const tc = useTranslations('Common');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="glass sticky top-0 z-50">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={tc('brandName')}>
          <BrandMark />
          <span className="leading-tight whitespace-nowrap">
            <span className="block text-[15px] font-semibold tracking-[-0.01em]">
              {tc('brandName')}
            </span>
            <span className="hidden text-[11px] text-muted xl:block">
              {tc('brandTag')}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                'whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-medium transition-colors',
                isActive(item.href)
                  ? 'text-ink'
                  : 'text-muted hover:text-ink hover:bg-subtle'
              )}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <ButtonLink
            href="/quote"
            className="hidden h-9 whitespace-nowrap px-4 text-[13px] sm:inline-flex"
          >
            {tc('getQuote')}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-separator text-ink lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden">
          <div className="container-x flex flex-col gap-1 border-t border-separator py-3">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'rounded-lg px-3 py-2.5 text-[15px] font-medium',
                  isActive(item.href) ? 'bg-subtle text-ink' : 'text-muted'
                )}
              >
                {t(item.key)}
              </Link>
            ))}
            <ButtonLink href="/quote" className="mt-1 w-full" onClick={() => setOpen(false)}>
              {tc('getQuote')}
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
