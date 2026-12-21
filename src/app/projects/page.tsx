import type { Metadata } from 'next';
import { projects } from '@/data/projects';
import { absoluteUrl } from '@/lib/site';
import { ProjectGrid } from '@/components/projects/ProjectGrid';
import { Container } from '@/components/ui/Container';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Browse software engineering projects filtered by category and technology stack, with detailed case studies.',
  alternates: {
    canonical: absoluteUrl('/projects'),
  },
};

export default function ProjectsPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Portfolio
          </p>
          <h1
            id="main-heading"
            tabIndex={-1}
            className="mt-2.5 text-balance text-4xl font-semibold tracking-tight text-fg sm:text-5xl"
          >
            Projects
          </h1>
          <p className="mt-4 text-pretty text-base leading-relaxed text-fg-muted sm:text-lg">
            Filter by category or technology stack to explore selected web, mobile, and backend
            projects. Open any card for the full problem statement, architecture, and links.
          </p>
        </div>

        <div className="mt-10">
          <ProjectGrid projects={projects} />
        </div>
      </Container>
    </section>
  );
}
