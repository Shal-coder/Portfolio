# Developer Portfolio

A clean, minimal, accessible personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed to be edited from two typed data files and deployed to Vercel with zero extra configuration.

## Features

- **Pages & sections**:
  - `/` — Hero with CTAs, short About snapshot, featured projects, skills overview, and contact teaser
  - `/projects` — Interactive grid filterable by category and technology stack
  - `/projects/[slug]` — Dynamic static-generated case study pages with problem, solution, role, features, stack, screenshots, and links
  - `/about` — Story, education, timeline, and skills grouped by category
  - `/contact` — Validated contact form with spam honeypot, accessible live error announcements, direct email, and social links
  - Custom `404` page and downloadable CV button (`/public/cv.pdf`)
- **Theme system**: Light, dark, and OS system preference detection using `<meta name="color-scheme">`, CSS `light-dark()` / custom properties, zero-flash inline restoration, and a persisted two-state toggle in the header
- **Accessibility**: Semantic landmarks, skip link, keyboard-navigable menus and forms, high-contrast `:focus-visible` outlines, WCAG AA color contrast, and `prefers-reduced-motion` support
- **SEO & Performance**: Per-page metadata, dynamic Open Graph image (`next/og`), Twitter cards, `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema, `next/font`, and `next/image`

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) (design tokens defined via `tailwind.config.ts` and `src/app/globals.css`)
- [Framer Motion](https://www.framer.com/motion/) (subtle animations with reduced-motion support)
- [Zod](https://zod.dev/) (shared client/server form validation)
- [Resend](https://resend.com/) (transactional email for the contact form)
- [Lucide React](https://lucide.dev/) (icons)

## Project Structure

```text
├── public/
│   ├── cv.pdf                    # Replace with your real CV PDF
│   └── images/                   # Replace wireframe SVGs with real project screenshots
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts  # Validated contact API route (Resend + honeypot)
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── contact/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── projects/
│   │   └── ui/
│   ├── data/
│   │   ├── profile.ts            # Personal details, bio, links, skills, education, timeline
│   │   └── projects.ts           # Projects list and categories
│   └── lib/
│       ├── contact-schema.ts     # Shared Zod validation schema
│       └── site.ts               # Canonical site URL and metadata helpers
├── .env.example
├── tailwind.config.ts
└── README.md
```

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment variables** (optional for local UI work; required for sending emails from the contact form):

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your values (see [Environment Variables](#environment-variables)).

3. **Run the development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command                | Description                                   |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Start the local Next.js development server    |
| `npm run build`        | Create an optimized production build          |
| `npm run start`        | Serve the production build locally            |
| `npm run lint`         | Run ESLint across the repository              |
| `npm run typecheck`    | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run format`       | Format files with Prettier                    |
| `npm run format:check` | Check formatting without modifying files      |

## How to Edit Content

You do not need to edit React components to personalize the site:

1. **Personal info, bio, links, skills, education, and timeline**: edit [`src/data/profile.ts`](src/data/profile.ts).
2. **Projects**: edit [`src/data/projects.ts`](src/data/projects.ts). Set `featured: true` on any project you want shown on the home page.
3. **Project screenshots**: replace `/public/images/project-1.svg`, `project-2.svg`, and `project-3.svg` with your own `.png`, `.webp`, or `.jpg` screenshots and update the `src` paths in `src/data/projects.ts`. Raster images are automatically optimized by `next/image`.
4. **CV**: replace `public/cv.pdf` with your actual resume PDF.
5. **Accent color / design tokens**: edit the RGB custom properties inside `src/app/globals.css` (`--color-accent`, etc.) and scale tokens inside `tailwind.config.ts`.

## Environment Variables

| Variable               | Required         | Description                                                                                                                            |
| ---------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Recommended      | Canonical production URL without trailing slash (used for `sitemap.xml`, `robots.txt`, and Open Graph URLs)                            |
| `RESEND_API_KEY`       | For contact form | API key from [Resend](https://resend.com/api-keys)                                                                                     |
| `CONTACT_FROM_EMAIL`   | For contact form | Verified sender address in Resend (use `Portfolio Contact <onboarding@resend.dev>` only when testing to your own Resend account email) |
| `CONTACT_TO_EMAIL`     | Optional         | Destination inbox for contact submissions (defaults to `profile.email`)                                                                |

When `RESEND_API_KEY` is not set, the contact API returns HTTP `503` with a helpful message and direct `mailto:` fallback link so the form never fails silently or fakes delivery.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. Click **Deploy**. Vercel automatically detects Next.js and requires zero extra configuration.
