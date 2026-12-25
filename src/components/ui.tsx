import type {ComponentProps, ReactNode} from 'react';
import {Link} from '@/i18n/navigation';

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

const buttonBase =
  'inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full text-[15px] font-medium transition-colors duration-200 select-none';

const buttonVariants = {
  primary: 'bg-accent text-white hover:bg-accent-hover shadow-sm',
  soft: 'bg-accent/12 text-accent hover:bg-accent hover:text-white',
  secondary: 'bg-transparent text-ink border border-separator hover:bg-subtle',
  ghost: 'bg-transparent text-ink hover:bg-subtle'
} as const;

type Variant = keyof typeof buttonVariants;

type ButtonLinkProps = {
  href: ComponentProps<typeof Link>['href'];
  variant?: Variant;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, 'href' | 'children'>;

export function ButtonLink({
  href,
  variant = 'primary',
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(buttonBase, buttonVariants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = 'primary',
  className,
  children,
  ...rest
}: {
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & ComponentProps<'button'>) {
  return (
    <button className={cn(buttonBase, buttonVariants[variant], className)} {...rest}>
      {children}
    </button>
  );
}

export function Badge({children}: {children: ReactNode}) {
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-subtle px-2.5 py-0.5 text-[12px] font-medium text-muted">
      {children}
    </span>
  );
}

export function Eyebrow({children}: {children: ReactNode}) {
  return (
    <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">
      {children}
    </span>
  );
}

export function Card({children, className}: {children: ReactNode; className?: string}) {
  return (
    <div
      className={cn(
        'rounded-[18px] bg-surface p-6 border border-separator shadow-card',
        className
      )}
    >
      {children}
    </div>
  );
}
