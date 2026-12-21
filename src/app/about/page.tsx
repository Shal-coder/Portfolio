import type { Metadata } from 'next';
import { Award, Briefcase, Download, Globe, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { profile, type TimelineItem } from '@/data/profile';
import { absoluteUrl } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';

export const metadata: Metadata = {
  title: 'About',
  description: `Learn more about ${profile.name}, education, timeline, and technical skills.`,
  alternates: {
    canonical: absoluteUrl('/about'),
  },
};

function TimelineIcon({ type }: { type: TimelineItem['type'] }) {
  switch (type) {
    case 'education':
      return <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />;
    case 'experience':
      return <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />;
    case 'certification':
    case 'achievement':
    default:
      return <Award className="h-4 w-4 text-accent" aria-hidden="true" />;
  }
}

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        {/* Story header */}
        <section className="grid gap-10 border-b border-border pb-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              About Me
            </p>
            <h1
              id="main-heading"
              tabIndex={-1}
              className="mt-2.5 text-balance text-4xl font-semibold tracking-tight text-fg sm:text-5xl"
            >
              {profile.storyHeading}
            </h1>
            <p className="mt-3 text-lg font-medium text-fg-muted">
              {profile.name} &middot; {profile.title}
            </p>

            <div className="mt-7 max-w-prose space-y-4 text-base leading-relaxed text-fg-muted">
              {profile.story.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href={profile.cvPath} download>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{profile.cvLabel}</span>
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                <span>Get in touch</span>
              </ButtonLink>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-lg border border-border bg-surface p-6 shadow-subtle">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">
                Quick Facts
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-fg-subtle">Based in</dt>
                    <dd className="font-medium text-fg">{profile.location}</dd>
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <dt className="text-xs text-fg-subtle">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-medium text-fg underline decoration-accent/50 underline-offset-4 hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <div className="border-t border-border pt-4">
                  <dt className="text-xs text-fg-subtle">Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href={profile.phoneHref}
                      className="font-medium text-fg underline decoration-accent/50 underline-offset-4 hover:text-accent"
                    >
                      {profile.phone}
                    </a>
                  </dd>
                </div>
                <div className="border-t border-border pt-4">
                  <dt className="text-xs text-fg-subtle">Availability</dt>
                  <dd className="mt-0.5 text-fg-muted">{profile.availability}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </section>

        {/* Education */}
        <section className="border-b border-border py-14">
          <Reveal>
            <SectionHeading eyebrow="Academic Background" title="Education" />
          </Reveal>

          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {profile.education.map((edu) => (
              <li
                key={edu.degree}
                className="rounded-lg border border-border bg-surface p-6 shadow-subtle"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-fg">{edu.degree}</h3>
                    {edu.institution ? (
                      <p className="mt-1 text-sm font-medium text-fg-muted">{edu.institution}</p>
                    ) : null}
                    <p className="mt-0.5 font-mono text-xs text-fg-subtle">
                      {edu.location} &middot; {edu.period}
                    </p>
                  </div>
                  <GraduationCap className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                </div>

                {edu.details.length > 0 ? (
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-fg-muted">
                    {edu.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>

          {/* Languages & Interests */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-6 shadow-subtle">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="text-base font-semibold tracking-tight text-fg">Languages</h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                {profile.languages.map((lang) => (
                  <li key={lang.name} className="flex items-center justify-between gap-3">
                    <span className="font-medium text-fg">{lang.name}</span>
                    <Tag>{lang.proficiency}</Tag>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-surface p-6 shadow-subtle">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="text-base font-semibold tracking-tight text-fg">Interests</h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <li key={interest}>
                    <Tag>{interest}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="border-b border-border py-14">
          <Reveal>
            <SectionHeading
              eyebrow="Journey"
              title="Timeline"
              description="Education, experience, certifications, and milestones. Edit or remove placeholder items in src/data/profile.ts."
            />
          </Reveal>

          <ol className="relative mt-10 space-y-6 border-l border-border pl-6 sm:pl-8">
            {profile.timeline.map((item, index) => (
              <li key={`${item.title}-${index}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] top-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg shadow-subtle sm:-left-[43px]"
                >
                  <TimelineIcon type={item.type} />
                </span>

                <div className="rounded-lg border border-border bg-surface p-5 shadow-subtle sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Tag variant="accent">{item.type}</Tag>
                    <span className="font-mono text-xs text-fg-subtle">{item.period}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold tracking-tight text-fg sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-fg-muted">{item.organization}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills grouped by category */}
        <section className="pt-14">
          <Reveal>
            <SectionHeading eyebrow="Skills" title="Grouped by Category" />
          </Reveal>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skillGroups.map((group) => (
              <li
                key={group.category}
                className="rounded-lg border border-border bg-surface p-6 shadow-subtle"
              >
                <h3 className="text-base font-semibold tracking-tight text-fg">{group.category}</h3>
                <p className="mt-1.5 text-sm text-fg-muted">{group.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}
