import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Code2, ExternalLink } from 'lucide-react';
import { getProjectBySlug, projects } from '@/data/projects';
import { absoluteUrl } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { Tag } from '@/components/ui/Tag';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: absoluteUrl(`/projects/${project.slug}`),
    },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: absoluteUrl(`/projects/${project.slug}`),
      type: 'article',
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const cover = project.coverImage;
  const isCoverSvg = cover?.src.endsWith('.svg') ?? false;

  return (
    <article className="py-12 sm:py-16 lg:py-20">
      <Container>
        <Link
          href="/projects"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-md text-sm font-medium text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>

        <header className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <Tag variant="accent">{project.category}</Tag>
            <span className="font-mono text-xs text-fg-subtle">{project.year}</span>
            <span className="text-fg-subtle" aria-hidden="true">
              &middot;
            </span>
            <span className="font-mono text-xs text-fg-subtle">{project.status}</span>
          </div>

          <h1
            id="main-heading"
            tabIndex={-1}
            className="mt-4 text-balance text-3xl font-semibold tracking-tight text-fg sm:text-5xl"
          >
            {project.title}
          </h1>

          <p className="mt-4 text-pretty text-lg leading-relaxed text-fg-muted">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <ButtonLink href={project.liveUrl} external>
                <span>Live demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : null}
            {project.repoUrl ? (
              <ButtonLink href={project.repoUrl} variant="secondary" external>
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Source code</span>
              </ButtonLink>
            ) : null}
          </div>
        </header>

        {/* Primary preview image (when available) */}
        {cover ? (
          <figure className="mt-10 overflow-hidden rounded-xl border border-border bg-surface shadow-card">
            <Image
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              priority
              unoptimized={isCoverSvg}
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="h-auto w-full object-cover"
            />
            <figcaption className="border-t border-border bg-surface px-5 py-3 text-xs text-fg-subtle">
              {cover.caption}
            </figcaption>
          </figure>
        ) : null}

        {/* Structured case study layout */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-10 lg:col-span-8">
            <section>
              <h2 className="text-2xl font-semibold tracking-tight text-fg">Problem</h2>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-fg-muted">
                {project.problem}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold tracking-tight text-fg">Solution</h2>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-fg-muted">
                {project.solution}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold tracking-tight text-fg">Key Features</h2>
              <ul className="mt-4 space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-base text-fg-muted">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.screenshots.length > 1 ? (
              <section>
                <h2 className="text-2xl font-semibold tracking-tight text-fg">Screenshots</h2>
                <div className="mt-5 grid gap-6">
                  {project.screenshots.slice(1).map((shot) => (
                    <figure
                      key={shot.src + shot.caption}
                      className="overflow-hidden rounded-lg border border-border bg-surface shadow-subtle"
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        unoptimized={shot.src.endsWith('.svg')}
                        sizes="(max-width: 1024px) 100vw, 760px"
                        className="h-auto w-full object-cover"
                      />
                      <figcaption className="border-t border-border px-4 py-2.5 text-xs text-fg-subtle">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6 rounded-lg border border-border bg-surface p-6 shadow-subtle">
              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">
                  Role
                </h2>
                <p className="mt-1.5 text-sm font-medium text-fg">{project.role}</p>
              </div>

              <div className="border-t border-border pt-5">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">
                  Timeline & Status
                </h2>
                <p className="mt-1.5 text-sm text-fg-muted">
                  {project.year} &middot; {project.status}
                </p>
              </div>

              {project.techStack.length > 0 ? (
                <div className="border-t border-border pt-5">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-fg-subtle">
                    Tech Stack
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <li key={tech}>
                        <Tag>{tech}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}
