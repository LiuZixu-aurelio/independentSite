'use client';

import {useEffect, useState, useTransition, type FormEvent, type ReactNode} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Button, cn} from './ui';
import {products, categoryOrder, localizedName} from '@/content/products';
import {site} from '@/content/site';

declare global {
  interface Window {
    ym?: (id: number, action: string, target: string) => void;
    gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  }
}

const inputClass =
  'w-full rounded-[10px] border border-separator bg-surface px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-tertiary focus:border-accent';

function Label({htmlFor, children, required}: {htmlFor: string; children: ReactNode; required?: boolean}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-ink">
      {children}
      {required && <span className="text-danger"> *</span>}
    </label>
  );
}

function trackLeadConversion(product: string, locale: string) {
  const ymId = Number(process.env.NEXT_PUBLIC_YANDEX_METRICA_ID);
  if (ymId && typeof window.ym === 'function') {
    window.ym(ymId, 'reachGoal', 'inquiry_submit');
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'inquiry',
      product: product || 'general',
      locale
    });
  }
}

export function QuoteForm() {
  const t = useTranslations('Quote.form');
  const tc = useTranslations('Products.categories');
  const locale = useLocale();
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [product, setProduct] = useState('');

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('product');
    if (slug && products.some((p) => p.slug === slug)) setProduct(slug);
  }, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots that fill the hidden field get a silent success.
    if (String(data.get('website') ?? '').trim() !== '') {
      setStatus('success');
      form.reset();
      return;
    }

    const name = String(data.get('name') ?? '').trim();
    const contact = String(data.get('contact') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !contact || !message) {
      setStatus('error');
      return;
    }

    const company = String(data.get('company') ?? '').trim();
    const country = String(data.get('country') ?? '').trim();
    const selectedProduct = String(data.get('product') ?? '').trim();
    const quantity = String(data.get('quantity') ?? '').trim();

    setStatus('idle');

    startTransition(async () => {
      try {
        // 1. Prefer Cloudflare Worker endpoint (/api/inquiry) for D1 storage & admin dashboard
        let delivered = false;
        const workerRes = await fetch('/api/inquiry', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            name,
            contact,
            company,
            country,
            product: selectedProduct,
            quantity,
            locale,
            message
          })
        }).catch(() => null);

        if (workerRes && workerRes.ok) {
          delivered = true;
        }

        // 2. Fallback to FormSubmit for pure-static hosting (e.g. GitHub Pages)
        if (!delivered) {
          const fallbackRes = await fetch(
            `https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
              },
              body: JSON.stringify({
                _subject: `[NORVERA Inquiry] ${name}${company ? ` · ${company}` : ''}`,
                _cc: site.secondaryEmail,
                _template: 'table',
                name,
                contact,
                company: company || '-',
                country: country || '-',
                product: selectedProduct || '-',
                quantity: quantity || '-',
                locale,
                message
              })
            }
          );
          if (!fallbackRes.ok) throw new Error(`HTTP ${fallbackRes.status}`);
        }

        trackLeadConversion(selectedProduct, locale);
        setStatus('success');
        form.reset();
        setProduct('');
      } catch {
        setStatus('error');
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <Label htmlFor="name" required>
          {t('name')}
        </Label>
        <input id="name" name="name" required className={inputClass} />
      </div>
      <div>
        <Label htmlFor="contact" required>
          {t('contact')}
        </Label>
        <input id="contact" name="contact" required className={inputClass} />
      </div>
      <div>
        <Label htmlFor="company">{t('company')}</Label>
        <input id="company" name="company" className={inputClass} />
      </div>
      <div>
        <Label htmlFor="country">{t('country')}</Label>
        <input id="country" name="country" className={inputClass} />
      </div>
      <div>
        <Label htmlFor="product">{t('product')}</Label>
        <select
          id="product"
          name="product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className={inputClass}
        >
          <option value="">{t('selectProduct')}</option>
          {categoryOrder.map((cat) => (
            <optgroup key={cat} label={tc(`${cat}.name`)}>
              {products
                .filter((p) => p.category === cat)
                .map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {localizedName(p, locale)}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="quantity">{t('quantity')}</Label>
        <input id="quantity" name="quantity" className={inputClass} />
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="message" required>
          {t('message')}
        </Label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={t('messagePlaceholder')}
          className={cn(inputClass, 'min-h-[120px] resize-y')}
        />
      </div>

      {/* Honeypot — hidden from humans */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="flex flex-col items-start gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <Button type="submit" disabled={pending}>
          {pending ? t('submitting') : t('submit')}
        </Button>
        {status === 'success' && (
          <p role="status" className="text-[14px] font-medium text-success">
            {t('success')}
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="text-[14px] font-medium text-danger">
            {t('error')}
          </p>
        )}
      </div>
    </form>
  );
}
