import { profile } from '@/data/profile';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';

export function SkillsOverview() {
  return (
    <section id="skills" tabIndex={-1} className="border-b border-border py-section">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="Skills & Tools"
            description="Core technologies and modeling tools grouped by area. Update this list in src/data/profile.ts."
          />
        </Reveal>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skillGroups.map((group, index) => (
            <li key={group.category} className="h-full">
              <Reveal delay={index * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-lg border border-border bg-surface p-6 shadow-subtle">
                  <h3 className="text-base font-semibold tracking-tight text-fg">
                    {group.category}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{group.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.category} skills`}>
                    {group.items.map((item) => (
                      <li key={item}>
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
