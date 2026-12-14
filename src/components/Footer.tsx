import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {BrandMark} from './BrandMark';
import {site} from '@/content/site';

export function Footer() {
  const t = useTranslations('Footer');
  const tc = useTranslations('Common');
  const tn = useTranslations('Nav');
  const tk = useTranslations('Contact');
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-separator bg-subtle/60">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <BrandMark />
              <div className="text-[16px] font-semibold tracking-[-0.01em]">
                {tc('brandName')}
              </div>
            </div>
            <p className="mt-3 max-w-xs text-[14px] leading-6 text-muted">
              {t('tagline')}
            </p>
          </div>

          <div>
            <div className="text-[13px] font-semibold text-ink">{t('products')}</div>
            <ul className="mt-3 space-y-2 text-[14px] text-muted">
              <li>
                <Link href="/products" className="hover:text-ink">{tn('products')}</Link>
              </li>
              <li>
                <Link href="/oem" className="hover:text-ink">{tn('oem')}</Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-ink">{tc('getQuote')}</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[13px] font-semibold text-ink">{t('company')}</div>
            <ul className="mt-3 space-y-2 text-[14px] text-muted">
              <li>
                <Link href="/about" className="hover:text-ink">{tn('about')}</Link>
              </li>
              <li>
                <Link href="/certifications" className="hover:text-ink">{tn('certifications')}</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ink">{t('contactTitle')}</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[13px] font-semibold text-ink">{t('contactTitle')}</div>
            <ul className="mt-3 space-y-2 text-[14px] text-muted">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-ink">{site.email}</a>
              </li>
              {site.secondaryEmail && (
                <li>
                  <a href={`mailto:${site.secondaryEmail}`} className="hover:text-ink">{site.secondaryEmail}</a>
                </li>
              )}
              {site.whatsapp && (
                <li>
                  <a href={site.whatsapp} className="hover:text-ink" target="_blank" rel="noreferrer">
                    {tk('channels.whatsapp')}: {site.whatsappDisplay}
                  </a>
                </li>
              )}
              {site.telegram && (
                <li>
                  <a href={site.telegram} className="hover:text-ink" target="_blank" rel="noreferrer">
                    {tk('channels.telegram')}
                  </a>
                </li>
              )}
              {site.wechat && (
                <li className="text-tertiary">{tk('channels.wechat')}: {site.wechat}</li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-separator pt-6 text-[12px] text-tertiary sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {tc('brandName')}. {tc('allRightsReserved')}
          </span>
        </div>
      </div>
    </footer>
  );
}
