'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Menu } from 'lucide-react';
import { profile } from '@/data/profile';
import { Container } from '@/components/ui/Container';
import { MobileMenu, type NavItem } from '@/components/layout/MobileMenu';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

const HOME_NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

const SITE_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isStuck, setIsStuck] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const navItems = useMemo(() => (isHome ? HOME_NAV_ITEMS : SITE_NAV_ITEMS), [isHome]);

  // Fallback for browsers without CSS `container-type: scroll-state`
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Scrollspy on the Home page: syncs `aria-current="true"` and `.target-current`
  useEffect(() => {
    if (!isHome) return;

    const sectionIds = HOME_NAV_ITEMS.map((item) => item.sectionId).filter((id): id is string =>
      Boolean(id),
    );
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const activeHref = useMemo(() => {
    if (isHome) return activeSection;
    if (pathname.startsWith('/projects')) return '/projects';
    if (pathname.startsWith('/about')) return '/about';
    if (pathname.startsWith('/contact')) return '/contact';
    return '/';
  }, [isHome, activeSection, pathname]);

  const handleClose = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <div ref={sentinelRef} className="h-0 w-full" aria-hidden="true" />
      <header className={`site-header-container ${isStuck ? 'is-stuck' : ''}`}>
        <div className="site-header-inner">
          <Container className="flex h-header items-center justify-between gap-4">
            <Link
              href={isHome ? '#top' : '/'}
              className="group inline-flex min-h-[40px] items-center gap-2.5 rounded-md pr-2 text-fg"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent/30 bg-accent-soft font-mono text-xs font-bold text-accent transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                {profile.initials}
              </span>
              <span className="text-sm font-semibold tracking-tight">{profile.shortName}</span>
            </Link>

            <nav
              aria-label="Primary"
              className={`hidden items-center gap-1 md:flex ${isHome ? 'scrollspy-nav' : ''}`}
            >
              {navItems.map((item) => {
                const isActive = activeHref === item.href;
                const linkClass = `relative inline-flex min-h-[40px] items-center px-3.5 text-sm font-medium transition-colors after:absolute after:bottom-1.5 after:left-3.5 after:right-3.5 after:h-[2px] after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-200 ${
                  isActive
                    ? 'target-current text-fg after:scale-x-100 after:opacity-100'
                    : 'text-fg-muted after:scale-x-0 after:opacity-0 hover:text-fg'
                }`;

                return isHome ? (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'true' : 'false'}
                    className={linkClass}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={linkClass}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profile.cvPath}
                download
                className="hidden min-h-[40px] items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-muted sm:inline-flex"
              >
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>CV</span>
              </a>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:bg-surface-muted hover:text-fg md:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </Container>
        </div>
      </header>

      <MobileMenu
        id="mobile-navigation-drawer"
        open={menuOpen}
        onClose={handleClose}
        items={navItems}
        activeHref={activeHref}
      />
    </>
  );
}
