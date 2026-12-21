'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';
import { profile } from '@/data/profile';

export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

interface MobileMenuProps {
  id: string;
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  activeHref: string;
}

export function MobileMenu({ id, open, onClose, items, activeHref }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 md:hidden"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-border bg-bg p-6 shadow-card-hover">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <span className="font-mono text-sm font-semibold tracking-tight text-fg">
            {profile.shortName}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-fg-muted transition-colors hover:bg-surface-muted hover:text-fg"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-6 flex-1">
          <ul className="space-y-1">
            {items.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={
                      isActive ? (item.href.startsWith('#') ? 'true' : 'page') : undefined
                    }
                    className={`flex min-h-[48px] items-center rounded-md px-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-accent-soft text-accent'
                        : 'text-fg-muted hover:bg-surface-muted hover:text-fg'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-border pt-5">
          <a
            href={profile.cvPath}
            download
            onClick={onClose}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{profile.cvLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
