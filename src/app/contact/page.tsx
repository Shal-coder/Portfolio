import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '@/data/profile';
import { absoluteUrl } from '@/lib/site';
import { ContactForm } from '@/components/contact/ContactForm';
import { Container } from '@/components/ui/Container';
import { SocialIcon } from '@/components/ui/SocialLinks';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${profile.name} via the contact form, email, or social links.`,
  alternates: {
    canonical: absoluteUrl('/contact'),
  },
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Contact
          </p>
          <h1
            id="main-heading"
            tabIndex={-1}
            className="mt-2.5 text-balance text-4xl font-semibold tracking-tight text-fg sm:text-5xl"
          >
            Let&apos;s talk
          </h1>
          <p className="mt-4 text-pretty text-base leading-relaxed text-fg-muted sm:text-lg">
            Whether you have an opportunity, collaboration idea, or technical question, feel free to
            send a message using the form below or reach out directly.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-border bg-surface p-6 shadow-subtle sm:p-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">
                Direct Contact
              </h2>

              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-0.5 inline-block break-all text-sm font-medium text-fg underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3 border-t border-border pt-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
                      Phone
                    </p>
                    <a
                      href={profile.phoneHref}
                      className="mt-0.5 inline-block text-sm font-medium text-fg underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3 border-t border-border pt-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-fg">{profile.location}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-surface p-6 shadow-subtle sm:p-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">
                Social Links
              </h2>

              <ul className="mt-4 space-y-2.5">
                {profile.socials.map((social) => {
                  const isDirect =
                    social.href.startsWith('mailto:') || social.href.startsWith('tel:');
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target={isDirect ? undefined : '_blank'}
                        rel={isDirect ? undefined : 'noopener noreferrer'}
                        className="flex min-h-[48px] items-center justify-between gap-3 rounded-md border border-border bg-bg px-4 py-2.5 text-sm transition-colors hover:border-border-strong hover:bg-surface-muted"
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium text-fg">
                          <SocialIcon kind={social.kind} className="h-4 w-4 text-accent" />
                          <span>{social.label}</span>
                        </span>
                        <span className="truncate font-mono text-xs text-fg-subtle">
                          {social.handle}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
