# Adding and publishing projects

Everything about a project lives in **one place**: `src/data/projects.ts`. The catalogue (`/en/projects`, `/fr/projects`), the home page section, the detail pages (`/en/projects/<slug>`, `/fr/projects/<slug>`), the previous/next navigation, the sitemap and the SEO metadata are all generated from it. You never need to touch a component.

The site is bilingual: **every text is written twice**, as `{ en: "...", fr: "..." }`. Lists use `{ en: [...], fr: [...] }`. Non-text values (slug, status, URLs, technologies, image paths and sizes) are written once and shared by both languages.

> Golden rule: only put **real** information in a project. Every optional section is hidden while it is empty, so leave fields empty instead of writing placeholders, fake URLs or invented numbers.

---

## 1. Create a project entry

Add an object to the `projects` array. The minimum for a planned project:

```ts
{
  id: "my-project",
  slug: "my-project",                 // URLs: /en/projects/my-project and /fr/projects/my-project
  title: { en: "My Project", fr: "Mon projet" },
  subtitle: { en: "One line explaining what it is", fr: "Une ligne qui explique ce que c'est" },
  category: "odoo",                   // "odoo" | "devops" | "cybersecurity" | "data-science"
  status: "planned",                  // "planned" | "in-progress" | "published"
  featured: false,                    // the featured project gets the large card in the catalogue
  shortDescription: { en: "Shown on the card (1–2 sentences).", fr: "Affiché sur la carte (1–2 phrases)." },
  fullDescription: { en: "Shown at the top of the detail page.", fr: "Affiché en haut de la page détail." },
  features: [
    {
      icon: "workflow",
      title: { en: "Approval workflow", fr: "Circuit de validation" },
      description: { en: "Optional details.", fr: "Détails facultatifs." },
    },
  ],
  technologies: { languages: ["Python"], frameworks: ["Odoo 19"], databases: ["PostgreSQL"] },
  tags: ["Odoo 19", "Python", "OWL"],  // optional: key technologies shown on cards
  githubUrl: "",
  demoUrl: "",
}
```

- **Feature icons**: `api`, `container`, `pipeline`, `test`, `quality`, `deploy`, `secret`, `shield`, `database`, `monitor`, `alert`, `chart`, `workflow`, `users`, `document`, `search`.
- **Technology groups**: `languages`, `frameworks`, `databases`, `devops`, `infrastructure`, `other`. Empty groups are not shown. The same list powers the card tags and the search.

Optional sections (each one is hidden until filled):

| Field | Section on the detail page |
| --- | --- |
| `problemStatement`, `solution`, `objectives`, `targetUsers`, `businessValue` | Project overview |
| `architecture` | System architecture (diagram + components + data flow) |
| `screenshots` | Screenshots gallery (a "coming soon" placeholder is shown while empty) |
| `implementation` | Technical implementation: `database`, `backend`, `frontend`, `security`, `deployment`, `testing` |
| `challenges` | Challenges & solutions |
| `results`, `lessonsLearned`, `futureImprovements` | Results & lessons learned |
| `documentation` | Documentation links |
| `startDate`, `endDate` | Period shown in the header (`"YYYY-MM"`) |

---

## 2. Add images

Each project has its own folder in `public/projects/<slug>/`:

```
public/projects/<slug>/
  cover.webp          card + header image (16:9, ~1280×720)
  architecture.svg    or .png — the architecture diagram
  screenshots/
    01-dashboard.webp
    02-pipeline.webp
```

Use WebP (or PNG) screenshots of the **real** application, 16:9 if possible (e.g. 1600×900). Paths in the data start at `/projects/...` (the `public` prefix is omitted). `width` / `height` must be the real pixel size of the file.

### Cover image

```ts
coverImage: {
  src: "/projects/my-project/cover.webp",
  alt: { en: "Dashboard of My Project", fr: "Tableau de bord de Mon projet" },
  width: 1280,
  height: 720,
},
```

Without `coverImage`, the card shows a neutral visual with the category icon.

### Screenshots

```ts
screenshots: [
  {
    src: "/projects/my-project/screenshots/01-dashboard.webp",
    alt: { en: "Purchase requests list view", fr: "Liste des demandes d'achat" },       // for screen readers
    caption: { en: "Requests awaiting approval", fr: "Demandes en attente de validation" }, // under the image
    category: "Application Interface",             // see ScreenshotCategory in src/types/project.ts
    width: 1600,
    height: 900,
  },
],
```

Every screenshot opens in the full-screen lightbox (keyboard ← / → / Esc, swipe on mobile).

### Architecture diagram

```ts
architecture: {
  diagram: {
    src: "/projects/my-project/architecture.svg",
    alt: { en: "Architecture of My Project", fr: "Architecture de Mon projet" },
    width: 1400,
    height: 860,
  },
  overview: { en: "How the system is organized.", fr: "Comment le système est organisé." },
  components: [
    { name: { en: "Odoo server", fr: "Serveur Odoo" }, description: { en: "Business logic.", fr: "Logique métier." } },
  ],
  dataFlow: { en: ["Step 1 …", "Step 2 …"], fr: ["Étape 1 …", "Étape 2 …"] },
},
```

Omit `diagram` to show the "Architecture diagram coming soon" placeholder while keeping the explanation.

---

## 3. Links

```ts
githubUrl: "https://github.com/<user>/<repo>",   // "GitHub Repository" button
demoUrl: "https://my-project.example.com",       // "Live Demo" button
```

An empty string hides the button.

### Documentation

```ts
documentation: [
  { title: { en: "README", fr: "README" }, type: "Technical Documentation", url: "https://github.com/<user>/<repo>#readme" },
  { title: { en: "Architecture", fr: "Architecture" }, type: "Architecture PDF", url: "/projects/my-project/architecture.pdf" },
],
```

Types (their labels are translated automatically): `Technical Documentation`, `Installation Guide`, `Architecture PDF`, `API Documentation`, `User Guide`, `Source Code`, `Quality Report`. External URLs open in a new tab; paths under `/projects/...` (files placed in `public/`) are downloaded.

---

## 4. Change the status

| Status | Catalogue & home | Detail page |
| --- | --- | --- |
| `planned` | hidden | 404 |
| `in-progress` | hidden | 404 |
| `published` | listed, badge "Completed" | generated |

- Work has started → `status: "in-progress"` (still private, ready for later).
- Project finished → follow the checklist below.

## 5. Publish a completed project

1. Code pushed to a public repository → set `githubUrl`.
2. Real cover image and screenshots added to `public/projects/<slug>/` and referenced in the data.
3. Architecture diagram (optional) and explanation filled in.
4. Overview, implementation, challenges and results written from what was actually built and measured.
5. Set `status: "published"` (and `featured: true` to list it first).
6. Check locally:
   ```bash
   npm run dev        # open http://localhost:3000/en/projects/<slug> and /fr/projects/<slug>
   npm run build      # fails if a field has the wrong type or a translation is missing
   ```
7. Commit and push — Vercel redeploys and the project appears on the home page, in `/projects`, in the sitemap and gets its own page.

---

## Translating other content

- **Interface texts** (buttons, section titles, labels): `src/i18n/dictionaries/en.ts` and `fr.ts`. TypeScript refuses to build if a key exists in one language but not the other.
- **Profile, experience, education, skills**: `src/data/*.ts`, same `{ en, fr }` format.
- **Languages and default language**: `src/i18n/config.ts`. Visitors arriving on `/` are redirected by `src/proxy.ts` to their browser language (French or English, English otherwise); the EN/FR switch remembers their choice in a cookie.
