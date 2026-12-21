import { type ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  variant?: 'default' | 'accent';
  className?: string;
}

export function Tag({ children, variant = 'default', className = '' }: TagProps) {
  const styles =
    variant === 'accent'
      ? 'border-accent/30 bg-accent-soft text-accent'
      : 'border-border bg-surface-muted text-fg-muted';

  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-xs font-medium leading-none tracking-tight ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
