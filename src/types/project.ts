import type { LucideIcon } from "lucide-react";
import type { Localized, Resolve } from "@/i18n/config";

export type ProjectCategory = "odoo" | "devops" | "cybersecurity" | "data-science";

/**
 * planned      → not shown anywhere publicly
 * in-progress  → not shown publicly (ready for a future "work in progress" view)
 * published    → listed in the catalogue and gets a /[lang]/projects/[slug] page
 */
export type ProjectStatus = "planned" | "in-progress" | "published";

/** Icon keys resolved to Lucide icons in components/projects/icons.ts (keeps data serializable). */
export type FeatureIcon =
  | "api"
  | "container"
  | "pipeline"
  | "test"
  | "quality"
  | "deploy"
  | "secret"
  | "shield"
  | "database"
  | "monitor"
  | "alert"
  | "chart"
  | "workflow"
  | "users"
  | "document"
  | "search";

export interface ProjectFeatureSource {
  icon: FeatureIcon;
  title: Localized;
  description?: Localized;
}

export type TechnologyGroup = "languages" | "frameworks" | "databases" | "devops" | "infrastructure" | "other";

export type ScreenshotCategory =
  | "Application Interface"
  | "Architecture Diagram"
  | "CI/CD Pipeline"
  | "Docker Containers"
  | "Testing Results"
  | "Monitoring Dashboard"
  | "Deployment"
  | "Source Code";

export interface ProjectImageSource {
  /** Path inside /public, e.g. "/projects/<slug>/screenshots/api.webp". */
  src: string;
  alt: Localized;
  caption?: Localized;
  category?: ScreenshotCategory;
  /** Real pixel size of the file — used for layout and the lightbox. */
  width: number;
  height: number;
}

export interface ProjectArchitectureSource {
  /** Leave undefined until a real diagram exists — a placeholder is shown instead. */
  diagram?: ProjectImageSource;
  overview: Localized;
  components: { name: Localized; description: Localized }[];
  /** Ordered description of how components communicate. */
  dataFlow: Localized<string[]>;
}

export type ImplementationArea = "database" | "backend" | "frontend" | "security" | "deployment" | "testing";

export interface ImplementationDetailSource {
  summary: Localized;
  points?: Localized<string[]>;
}

export type DocumentationType =
  | "Technical Documentation"
  | "Installation Guide"
  | "Architecture PDF"
  | "API Documentation"
  | "User Guide"
  | "Source Code"
  | "Quality Report";

export interface DocumentationLinkSource {
  title: Localized;
  type: DocumentationType;
  /** External URL or a path inside /public for downloadable files. */
  url: string;
  description?: Localized;
}

/** A project as written in src/data/projects.ts: every text has an `en` and a `fr` version. */
export interface ProjectSource {
  id: string;
  slug: string;
  title: Localized;
  /** One-line positioning shown under the title on the detail page. */
  subtitle: Localized;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;

  shortDescription: Localized;
  fullDescription: Localized;
  problemStatement?: Localized;
  solution?: Localized;
  objectives?: Localized<string[]>;
  targetUsers?: Localized<string[]>;
  businessValue?: Localized<string[]>;

  features: ProjectFeatureSource[];
  technologies: Partial<Record<TechnologyGroup, string[]>>;
  /** Key technologies shown on cards and in the header. Defaults to the first technologies listed. */
  tags?: string[];
  architecture?: ProjectArchitectureSource;
  screenshots?: ProjectImageSource[];
  implementation?: Partial<Record<ImplementationArea, ImplementationDetailSource>>;

  /** Leave empty until real information exists — empty sections are hidden. */
  challenges?: { challenge: Localized; solution: Localized }[];
  results?: Localized<string[]>;
  lessonsLearned?: Localized<string[]>;
  futureImprovements?: Localized<string[]>;
  documentation?: DocumentationLinkSource[];

  /** Empty string = button hidden. Never put placeholder URLs here. */
  githubUrl: string;
  demoUrl: string;
  /** Undefined = neutral generated cover. */
  coverImage?: ProjectImageSource;
  /** "YYYY-MM" */
  startDate?: string;
  endDate?: string;
}

/** A project in one language — what components receive. */
export type Project = Resolve<ProjectSource>;
export type ProjectFeature = Project["features"][number];
export type ProjectImage = Resolve<ProjectImageSource>;
export type ProjectArchitecture = Resolve<ProjectArchitectureSource>;
export type Challenge = NonNullable<Project["challenges"]>[number];
export type DocumentationLink = Resolve<DocumentationLinkSource>;

export interface DevelopmentAreaSource {
  category: ProjectCategory;
  title: Localized;
  description: Localized;
  icon: LucideIcon;
  focus: string[];
}
export type DevelopmentArea = Resolve<DevelopmentAreaSource>;
