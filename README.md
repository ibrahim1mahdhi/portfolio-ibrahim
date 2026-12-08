# Ibrahim Mahdhi — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons. Bilingual (English / French) and fully static — no backend required.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also runs the TypeScript check)
npm run lint
```

## Structure

```
src/
  app/[lang]/             root layout, home page, 404, /projects, /projects/[slug], OG image (per language)
  app/                    icon, robots, sitemap, global CSS
  proxy.ts                redirects / to /en or /fr (browser language or saved choice)
  i18n/                   locales config, EN/FR dictionaries, helpers
  components/
    layout/               Navbar, Footer
    sections/             Hero, About, Experience, Skills, Projects, Education, Certifications, Contact
    projects/             catalogue (cards, filters, search) and detail-page sections, lightbox
    ui/                   Button, SectionTitle, ThemeToggle, Badge, Reveal, SocialIcon
  data/                   ← all editable content lives here, texts as { en, fr }
    personal.ts           name, contact info, socials, CV path, contact form endpoint
    experience.ts  skills.ts  education.ts  certifications.ts
    projects.ts           project catalogue + "Areas of Development"
  lib/                    helpers (published projects, CV detection, theme)
  hooks/                  useActiveSection (navbar indicator)
  types/                  shared TypeScript types
public/
  projects/<slug>/        cover, architecture diagram and screenshots per project
  Ibrahim-Mahdhi-CV.pdf   (add this file to enable the Download CV button)
```

## Configuration checklist

| What | Where |
| --- | --- |
| GitHub / LinkedIn URLs | `src/data/personal.ts` → `socials[].url` (empty = hidden) |
| CV download | drop the PDF at `public/Ibrahim-Mahdhi-CV.pdf` — the button appears automatically at the next build / dev reload |
| Contact form sending | `src/data/personal.ts` → `contactFormEndpoint` (currently FormSubmit, sending to the address in `email`). Empty = the form validates, then offers to open the visitor's email client |
| Production domain | `src/data/personal.ts` → `siteUrl` (used by SEO, Open Graph, sitemap) |
| Certification links | `src/data/certifications.ts` → `verificationUrl` (empty = no link) |

## Projects

All projects live in `src/data/projects.ts` (types in `src/types/project.ts`), with their images in `public/projects/<slug>/`.

- `planned` / `in-progress` → hidden everywhere, detail URL returns 404
- `published` → listed on the home page and in `/[lang]/projects` (search + category filters), with a full detail page at `/[lang]/projects/<slug>`

Step-by-step guide (creating an entry, cover image, screenshots, architecture diagram, links, documentation, publishing): **[docs/ADDING_NEW_PROJECTS.md](docs/ADDING_NEW_PROJECTS.md)**.

## Deploy on Vercel

1. Push this repository to GitHub.
2. On [vercel.com](https://vercel.com) → **Add New… → Project** → import the repository. The Next.js preset is detected automatically; no environment variables are needed.
3. Click **Deploy**. Every push to `main` redeploys; pull requests get preview URLs.
4. Update `siteUrl` in `src/data/personal.ts` with the final domain (or a custom domain added in Vercel → Settings → Domains).

Or from the CLI:

```bash
npx vercel        # preview deployment
npx vercel --prod # production deployment
```
