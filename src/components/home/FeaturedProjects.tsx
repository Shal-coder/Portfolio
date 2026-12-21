import { ArrowRight } from 'lucide-react';
import { getFeaturedProjects } from '@/data/projects';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section id="projects" tabIndex={-1} className="border-b border-border py-section">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Case studies highlighting the problem, technical choices, and implementation details. Replace these placeholders with your real projects."
            action={
              <ButtonLink href="/projects" variant="secondary">
                <span>View all projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            }
          />
        </Reveal>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <li key={project.slug} className="h-full">
              <Reveal delay={index * 0.06} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
