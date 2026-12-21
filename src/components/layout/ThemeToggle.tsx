'use client';

import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

const STORAGE_KEY = 'color-scheme';

function getMeta(): HTMLMetaElement | null {
  return document.querySelector('meta[name="color-scheme"]');
}

function getSystemScheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getRenderedScheme(): 'light' | 'dark' {
  const content = getMeta()?.content;
  if (content === 'light' || content === 'dark') {
    return content;
  }
  return getSystemScheme();
}

/**
 * Two-state theme toggle following the modern `<meta name="color-scheme">` pattern:
 * - Default (no stored value): follows the OS preference (`light dark`).
 * - Override (`light` or `dark`): stored only when it differs from the OS preference.
 * - Switching back to the OS preference removes the stored value so future OS changes apply.
 */
export function ThemeToggle() {
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const meta = getMeta();
      if (!meta) return;
      const next =
        event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'light dark';
      meta.content = next;
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleToggle = () => {
    const meta = getMeta();
    if (!meta) return;

    const current = getRenderedScheme();
    const target: 'light' | 'dark' = current === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();

    if (target === system) {
      meta.content = 'light dark';
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors (e.g. blocked site data)
      }
    } else {
      meta.content = target;
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors; theme still applies for this session
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:bg-surface-muted hover:text-fg"
    >
      <span className="theme-icon-light items-center justify-center">
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
        <span className="visually-hidden">Switch to dark theme</span>
      </span>
      <span className="theme-icon-dark items-center justify-center">
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
        <span className="visually-hidden">Switch to light theme</span>
      </span>
    </button>
  );
}
