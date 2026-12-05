# Ibrahim Mahdhi — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons. Fully static — no backend required.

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
  app/                    layout, home page, 404, /projects/[slug], OG image, icon, robots, sitemap
  components/
    layout/               Navbar, Footer
    sections/             Hero, About, Experience, Skills, Projects, Education, Certifications, Contact
    ui/                   Button, SectionTitle, ProjectCard, ThemeToggle, Badge, Reveal, SocialIcon
    providers/            ThemeProvider (next-themes)
  data/                   ← all editable content lives here
    personal.ts           name, contact info, socials, CV path, contact form endpoint
    experience.ts  skills.ts  education.ts  certifications.ts
    projects.ts           project catalogue + "Areas of Development"
  lib/                    helpers (published-project filter, CV detection)
  hooks/                  useActiveSection (navbar indicator)
  types/                  shared TypeScript types
public/
  images/projects/        project screenshots
  Ibrahim-Mahdhi-CV.pdf   (add this file to enable the Download CV button)
```

## Configuration checklist

| What | Where |
| --- | --- |
| GitHub / LinkedIn URLs | `src/data/personal.ts` → `socials[].url` (empty = hidden) |
| CV download | drop the PDF at `public/Ibrahim-Mahdhi-CV.pdf` — the button appears automatically at the next build / dev reload |
| Contact form sending | `src/data/personal.ts` → `contactFormEndpoint` (e.g. a Formspree endpoint). Empty = the form validates, then offers to open the visitor's email client |
| Production domain | `src/data/personal.ts` → `siteUrl` (used by SEO, Open Graph, sitemap) |
| Certification links | `src/data/certifications.ts` → `verificationUrl` (empty = no link) |

## Projects

Every project lives in `src/data/projects.ts`. Statuses:

- `planned` — not shown anywhere
- `in-progress` — not shown anywhere
- `published` — shown in the Projects section and gets its own page at `/projects/<slug>`

### Add a project

Append an object to the `projects` array:

```ts
{
  id: "my-project",
  title: "My Project",
  slug: "my-project",
  category: "odoo",            // "odoo" | "devops" | "cybersecurity" | "data-science"
  shortDescription: "…",
  fullDescription: "…",
  technologies: ["Odoo 19", "Python"],
  features: ["…"],
  image: "",                   // e.g. "/images/projects/my-project.png"
  githubUrl: "",
  demoUrl: "",
  status: "planned",
  featured: false,             // featured projects are listed first
}
```

### Publish a project

1. Add a real screenshot to `public/images/projects/` and set `image`.
2. Fill `githubUrl` / `demoUrl` with real links (leave empty if none — empty links are hidden).
3. Set `status: "published"`.
4. Commit and push — Vercel rebuilds and the project appears. While every project is unpublished, the section shows the "Building new things. Stay tuned." empty state.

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
