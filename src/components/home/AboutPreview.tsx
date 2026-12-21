import { ArrowRight, GraduationCap, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function AboutPreview() {
  const primaryEducation = profile.education[0];

  return (
    <section id="about" tabIndex={-1} className="border-b border-border py-section">
      <Container>
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="About Me" title={profile.storyHeading} />
              <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-fg-muted">
                <p>{profile.story[0]}</p>
              </div>
              <div className="mt-8">
                <ButtonLink href="/about" variant="secondary">
                  <span>More about me</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-border bg-surface p-6 shadow-subtle sm:p-7">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">
                  Snapshot
                </h3>
                <dl className="mt-5 space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
                        Location
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-fg">{profile.location}</dd>
                    </div>
                  </div>
                  {primaryEducation ? (
                    <div className="flex items-start gap-3 border-t border-border pt-5">
                      <GraduationCap
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
                          Education
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-fg">
                          {primaryEducation.degree}
                        </dd>
                        <dd className="mt-0.5 text-sm text-fg-muted">
                          {primaryEducation.institution}
                        </dd>
                        <dd className="mt-1 font-mono text-xs text-fg-subtle">
                          {primaryEducation.period}
                        </dd>
                      </div>
                    </div>
                  ) : null}
                </dl>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
