import type { Config } from 'tailwindcss';

/**
 * Design tokens are mapped to CSS custom properties defined in `src/app/globals.css`.
 * Because those variables react directly to `:root`'s `color-scheme` (via `<meta name="color-scheme">`
 * and `light-dark()` / `prefers-color-scheme`), every color utility automatically adapts to
 * light, dark, and system themes with zero flash of un-themed content.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-muted': 'rgb(var(--color-surface-muted) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        'border-strong': 'rgb(var(--color-border-strong) / <alpha-value>)',
        fg: 'rgb(var(--color-fg) / <alpha-value>)',
        'fg-muted': 'rgb(var(--color-fg-muted) / <alpha-value>)',
        'fg-subtle': 'rgb(var(--color-fg-subtle) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'accent-hover': 'rgb(var(--color-accent-hover) / <alpha-value>)',
        'accent-fg': 'rgb(var(--color-accent-fg) / <alpha-value>)',
        'accent-soft': 'rgb(var(--color-accent-soft) / <alpha-value>)',
        danger: 'rgb(var(--color-danger) / <alpha-value>)',
        'danger-soft': 'rgb(var(--color-danger-soft) / <alpha-value>)',
        success: 'rgb(var(--color-success) / <alpha-value>)',
        'success-soft': 'rgb(var(--color-success-soft) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      spacing: {
        section: 'clamp(4rem, 8vw, 7rem)',
        header: '4.5rem',
      },
      borderRadius: {
        sm: '0.375rem',
        DEFAULT: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.25rem',
      },
      maxWidth: {
        content: '72rem',
        prose: '42rem',
      },
      boxShadow: {
        subtle: '0 1px 2px rgb(0 0 0 / 0.05)',
        card: '0 4px 20px -6px rgb(0 0 0 / 0.08)',
        'card-hover': '0 12px 30px -10px rgb(0 0 0 / 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
