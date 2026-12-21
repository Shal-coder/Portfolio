'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { SocialLinks } from '@/components/ui/SocialLinks';

export function Hero() {
  const prefersReduced = useReducedMotion();

  const motionProps = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(var(--color-border)/0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--color-border)/0.45)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_60%,transparent_100%)]"
      />

      <Container className="relative">
        <div className="max-w-3xl">
          <motion.div {...motionProps(0)}>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>{profile.availability}</span>
            </p>
          </motion.div>

          <motion.h1
            id="main-heading"
            tabIndex={-1}
            {...motionProps(0.06)}
            className="mt-6 text-balance text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            {...motionProps(0.12)}
            className="mt-4 text-balance text-xl font-medium tracking-tight text-fg-muted sm:text-2xl"
          >
            {profile.title}
          </motion.p>

          <motion.p
            {...motionProps(0.18)}
            className="mt-6 max-w-prose text-pretty text-base leading-relaxed text-fg-muted sm:text-lg"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div
            {...motionProps(0.24)}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <ButtonLink href="/projects" size="lg">
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </ButtonLink>
            <ButtonLink href={profile.cvPath} variant="ghost" size="lg" download>
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{profile.cvLabel}</span>
            </ButtonLink>
          </motion.div>

          <motion.div
            {...motionProps(0.3)}
            className="mt-10 flex flex-wrap items-center gap-4 border-t border-border/80 pt-6"
          >
            <SocialLinks links={profile.socials} />
            <span className="font-mono text-xs text-fg-subtle">{profile.location}</span>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
