import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { type Project } from '@/data/projects';
import { Tag } from '@/components/ui/Tag';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cover = project.coverImage;
  const isSvg = cover?.src.endsWith('.svg') ?? false;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card-hover">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-border bg-surface-muted"
      >
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            unoptimized={isSvg}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between bg-surface-muted p-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(var(--color-border)/0.65)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--color-border)/0.65)_1px,transparent_1px)] bg-[size:28px_28px]"
            />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-accent/30 bg-accent-soft text-accent">
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-fg-subtle">
                {project.group}
              </span>
            </div>
            <p className="relative font-mono text-xs font-medium text-fg-muted">{project.year}</p>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <Tag variant="accent">{project.category}</Tag>
          <span className="font-mono text-xs text-fg-subtle">{project.year}</span>
        </div>

        <h3 className="mt-4 text-lg font-semibold tracking-tight text-fg">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-start gap-1.5 transition-colors group-hover:text-accent"
          >
            <span>{project.title}</span>
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{project.summary}</p>

        {project.techStack.length > 0 ? (
          <ul
            className="mt-5 flex flex-wrap gap-1.5"
            aria-label={`Technologies used in ${project.title}`}
          >
            {project.techStack.slice(0, 4).map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
            {project.techStack.length > 4 ? (
              <li>
                <Tag>+{project.techStack.length - 4}</Tag>
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
