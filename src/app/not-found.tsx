import { ArrowLeft, FolderOpen } from 'lucide-react';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="text-center">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          404 Error
        </p>
        <h1
          id="main-heading"
          tabIndex={-1}
          className="mt-3 text-balance text-4xl font-semibold tracking-tight text-fg sm:text-5xl"
        >
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-base leading-relaxed text-fg-muted">
          The page you are looking for does not exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary">
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            <span>Browse Projects</span>
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
