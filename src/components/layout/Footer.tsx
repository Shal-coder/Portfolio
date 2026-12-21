import Link from 'next/link';
import { profile } from '@/data/profile';
import { Container } from '@/components/ui/Container';
import { SocialLinks } from '@/components/ui/SocialLinks';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50">
      <Container className="py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-tight text-fg">{profile.name}</p>
            <p className="mt-1 text-sm text-fg-muted">{profile.title}</p>
            <p className="mt-1 font-mono text-xs text-fg-subtle">{profile.location}</p>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[36px] items-center text-sm text-fg-muted transition-colors hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <SocialLinks links={profile.socials} />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {profile.name}. Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
          <p>
            <a href={`mailto:${profile.email}`} className="transition-colors hover:text-fg">
              {profile.email}
            </a>{' '}
            &middot;{' '}
            <a href={profile.phoneHref} className="transition-colors hover:text-fg">
              {profile.phone}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
