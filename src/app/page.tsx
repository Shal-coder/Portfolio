import { AboutPreview } from '@/components/home/AboutPreview';
import { ContactTeaser } from '@/components/home/ContactTeaser';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { Hero } from '@/components/home/Hero';
import { SkillsOverview } from '@/components/home/SkillsOverview';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <SkillsOverview />
      <ContactTeaser />
    </>
  );
}
