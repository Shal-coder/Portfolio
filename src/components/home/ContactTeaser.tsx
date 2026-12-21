import { ArrowRight, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';

export function ContactTeaser() {
  return (
    <section id="contact" tabIndex={-1} className="py-section">
      <Container>
        <Reveal>
          <div className="rounded-xl border border-border bg-surface p-8 shadow-subtle sm:p-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Get in Touch
                </p>
                <h2 className="mt-2.5 text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                  Have a project, role, or question in mind?
                </h2>
                <p className="mt-3 text-pretty text-base leading-relaxed text-fg-muted">
                  Send a message through the contact form or reach out directly at{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-fg underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {profile.email}
                  </a>
                  .
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:shrink-0 sm:flex-row">
                <ButtonLink href="/contact" size="lg">
                  <span>Send a message</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={`mailto:${profile.email}`} variant="secondary" size="lg">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email directly</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
