import { profile } from '@/data/profile';

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://example.com',
  title: `${profile.name} — Software Developer Portfolio`,
  shortTitle: profile.name,
  description: profile.shortBio,
  locale: 'en_US',
} as const;

export function absoluteUrl(path = ''): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${normalized === '/' ? '' : normalized}`;
}
