# Adding and publishing projects

Everything about a project lives in **one place**: `src/data/projects.ts`. The catalogue (`/projects`), the home page section, the detail page (`/projects/<slug>`), the previous/next navigation, the sitemap and the SEO metadata are all generated from it. You never need to touch a component.

> Golden rule: only put **real** information in a project. Every optional section is hidden while it is empty, so leave fields empty instead of writing placeholders, fake URLs or invented numbers.

---

## 1. Create a project entry

Add an object to the `projects` array. The minimum for a planned project:

```ts
{
  id: "my-project",
  slug: "my-project",                 // URL: /projects/my-project
  title: "My Project",
  subtitle: "One line explaining what it is",
  category: "odoo",                   // "odoo" | "devops" | "cybersecurity" | "data-science"
  status: "planned",                  // "planned" | "in-progress" | "published"
  featured: false,                    // featured projects are listed first
  shortDescription: "Shown on the card (1–2 sentences).",
  fullDescription: "Shown at the top of the detail page.",
  features: [{ icon: "workflow", title: "Approval workflow", description: "Optional details." }],
  technologies: { languages: ["Python"], frameworks: ["Odoo 19"], databases: ["PostgreSQL"] },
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
coverImage: { src: "/projects/my-project/cover.webp", alt: "Dashboard of My Project", width: 1280, height: 720 },
```

Without `coverImage`, the card shows a neutral visual with the category icon.

### Screenshots

```ts
screenshots: [
  {
    src: "/projects/my-project/screenshots/01-dashboard.webp",
    alt: "Purchase requests list view",          // describes the image for screen readers
    caption: "Purchase requests awaiting approval", // shown under the image and in the lightbox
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
    alt: "Architecture of My Project",
    caption: "Optional caption",
    width: 1400,
    height: 860,
  },
  overview: "How the system is organized, in two or three sentences.",
  components: [{ name: "Odoo server", description: "Business logic and views." }],
  dataFlow: ["Step 1 …", "Step 2 …"],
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
  { title: "README", type: "Technical Documentation", url: "https://github.com/<user>/<repo>#readme" },
  { title: "Architecture", type: "Architecture PDF", url: "/projects/my-project/architecture.pdf" },
],
```

Types: `Technical Documentation`, `Installation Guide`, `Architecture PDF`, `API Documentation`, `User Guide`, `Source Code`, `Quality Report`. External URLs open in a new tab; paths under `/projects/...` (files placed in `public/`) are downloaded.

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
   npm run dev        # open http://localhost:3000/projects/<slug>
   npm run build      # fails if a field has the wrong type
   ```
7. Commit and push — Vercel redeploys and the project appears on the home page, in `/projects`, in the sitemap and gets its own page.
