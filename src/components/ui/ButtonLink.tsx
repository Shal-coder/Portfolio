import Link from 'next/link';
import { type ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface LinkProps extends BaseProps {
  href: string;
  external?: boolean;
  download?: boolean;
  ariaLabel?: string;
}

export function getButtonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  extra = '',
): string {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60';

  const sizes: Record<ButtonSize, string> = {
    sm: 'min-h-[40px] px-3.5 py-2 text-sm',
    md: 'min-h-[44px] px-5 py-2.5 text-sm',
    lg: 'min-h-[48px] px-6 py-3 text-base',
  };

  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-accent text-accent-fg shadow-subtle hover:bg-accent-hover',
    secondary:
      'border border-border bg-surface text-fg shadow-subtle hover:border-border-strong hover:bg-surface-muted',
    ghost: 'text-fg-muted hover:bg-surface-muted hover:text-fg',
  };

  return `${base} ${sizes[size]} ${variants[variant]} ${extra}`.trim();
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  external = false,
  download = false,
  ariaLabel,
  className = '',
}: LinkProps) {
  const classes = getButtonClasses(variant, size, className);

  if (download) {
    return (
      <a href={href} download className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
