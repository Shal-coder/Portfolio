'use client';

import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  getAllTechTags,
  projectCategories,
  type Project,
  type ProjectCategory,
} from '@/data/projects';
import { ProjectCard } from '@/components/projects/ProjectCard';

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedTech, setSelectedTech] = useState<string>('All');

  const techTags = useMemo(() => getAllTechTags(), []);

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const matchesTech = selectedTech === 'All' || project.techStack.includes(selectedTech);
      return matchesCategory && matchesTech;
    });
  }, [projects, selectedCategory, selectedTech]);

  const hasActiveFilter = selectedCategory !== 'All' || selectedTech !== 'All';

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedTech('All');
  };

  return (
    <div>
      <search aria-label="Filter projects">
        <div className="flex flex-col gap-5 rounded-lg border border-border bg-surface p-5 shadow-subtle sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <fieldset className="space-y-2">
              <legend className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                Category
              </legend>
              <div className="flex flex-wrap gap-2">
                {projectCategories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[40px] rounded-md border px-3.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-accent bg-accent text-accent-fg'
                          : 'border-border bg-bg text-fg-muted hover:border-border-strong hover:text-fg'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {hasActiveFilter ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 self-start rounded-md border border-border bg-bg px-3.5 text-sm font-medium text-fg-muted transition-colors hover:border-border-strong hover:text-fg sm:self-end"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            ) : null}
          </div>

          <fieldset className="space-y-2 border-t border-border pt-4">
            <legend className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-fg-subtle">
              Technology
            </legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selectedTech === 'All'}
                onClick={() => setSelectedTech('All')}
                className={`min-h-[36px] rounded-sm border px-2.5 font-mono text-xs font-medium transition-colors ${
                  selectedTech === 'All'
                    ? 'border-accent/40 bg-accent-soft text-accent'
                    : 'border-border bg-surface-muted text-fg-muted hover:border-border-strong hover:text-fg'
                }`}
              >
                All
              </button>
              {techTags.map((tech) => {
                const isActive = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedTech(tech)}
                    className={`min-h-[36px] rounded-sm border px-2.5 font-mono text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-accent/40 bg-accent-soft text-accent'
                        : 'border-border bg-surface-muted text-fg-muted hover:border-border-strong hover:text-fg'
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </search>

      <div className="mt-6 flex items-center justify-between text-sm text-fg-muted" role="status">
        <p>
          Showing <span className="font-medium text-fg">{filtered.length}</span> of{' '}
          <span className="font-medium text-fg">{projects.length}</span>{' '}
          {projects.length === 1 ? 'project' : 'projects'}
        </p>
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <li key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-lg border border-dashed border-border-strong bg-surface p-10 text-center">
          <p className="text-base font-medium text-fg">No projects match those filters.</p>
          <p className="mt-1.5 text-sm text-fg-muted">
            Try clearing the category or technology filter to see all work.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
          >
            Show all projects
          </button>
        </div>
      )}
    </div>
  );
}
