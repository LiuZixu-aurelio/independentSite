'use client';

import {useEffect, useState, useTransition, type FormEvent, type ReactNode} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {submitInquiry} from '@/features/inquiry/actions';
import {Button, cn} from './ui';
import {products, categoryOrder, localizedName} from '@/content/products';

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
    setStatus('idle');

    startTransition(async () => {
      const result = await submitInquiry({
        name: String(data.get('name') ?? ''),
        company: String(data.get('company') ?? ''),
        contact: String(data.get('contact') ?? ''),
        country: String(data.get('country') ?? ''),
        product: String(data.get('product') ?? ''),
        quantity: String(data.get('quantity') ?? ''),
        message: String(data.get('message') ?? ''),
        website: String(data.get('website') ?? ''),
        locale
      });
      setStatus(result.ok ? 'success' : 'error');
      if (result.ok) form.reset();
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
