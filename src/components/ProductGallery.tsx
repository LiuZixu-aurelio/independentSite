'use client';

import {useState} from 'react';
import Image from 'next/image';
import {cn} from '@/components/ui';
import {assetPath} from '@/lib/asset-path';

export function ProductGallery({
  images,
  alt,
  emptyLabel
}: {
  images?: string[];
  alt: string;
  emptyLabel: string;
}) {
  const [active, setActive] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-[18px] border border-dashed border-separator bg-subtle/60 p-8 text-center text-[14px] text-tertiary">
        {emptyLabel}
      </div>
    );
  }

  const current = images[active] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[18px] border border-separator bg-subtle/40 shadow-card">
        <Image
          src={assetPath(current)}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-contain"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-2.5">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(idx)}
              className={cn(
                'relative aspect-[3/4] overflow-hidden rounded-[12px] border bg-subtle/40 transition-all',
                idx === active
                  ? 'border-accent ring-2 ring-accent/20'
                  : 'border-separator opacity-75 hover:opacity-100'
              )}
              aria-label={`${alt} (${idx + 1})`}
            >
              <Image
                src={assetPath(src)}
                alt={`${alt} ${idx + 1}`}
                fill
                sizes="140px"
                className="object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
