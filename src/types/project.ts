import type { LucideIcon } from "lucide-react";

export type ProjectCategory = "odoo" | "devops" | "cybersecurity" | "data-science";

/**
 * planned      → not shown anywhere publicly
 * in-progress  → not shown publicly (ready for a future "work in progress" view)
 * published    → listed in the catalogue and gets a /projects/[slug] page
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

export interface ProjectFeature {
  icon: FeatureIcon;
  title: string;
  description?: string;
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

export interface ProjectImage {
  /** Path inside /public, e.g. "/projects/<slug>/screenshots/api.webp". */
  src: string;
  alt: string;
  caption?: string;
  category?: ScreenshotCategory;
  /** Intrinsic size — used for layout and the lightbox. */
  width: number;
  height: number;
}

export interface ArchitectureComponent {
  name: string;
  description: string;
}

export interface ProjectArchitecture {
  /** Leave undefined until a real diagram exists — a placeholder is shown instead. */
  diagram?: ProjectImage;
  overview: string;
  components: ArchitectureComponent[];
  /** Ordered description of how components communicate. */
  dataFlow: string[];
}

export type ImplementationArea =
  | "database"
  | "backend"
  | "frontend"
  | "security"
  | "deployment"
  | "testing";

export interface ImplementationDetail {
  summary: string;
  points?: string[];
}

export interface Challenge {
  challenge: string;
  solution: string;
}

export type DocumentationType =
  | "Technical Documentation"
  | "Installation Guide"
  | "Architecture PDF"
  | "API Documentation"
  | "User Guide"
  | "Source Code"
  | "Quality Report";

export interface DocumentationLink {
  title: string;
  type: DocumentationType;
  /** External URL or a path inside /public for downloadable files. */
  url: string;
  description?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  /** One-line positioning shown under the title on the detail page. */
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;

  shortDescription: string;
  fullDescription: string;
  problemStatement?: string;
  solution?: string;
  objectives?: string[];
  targetUsers?: string[];
  businessValue?: string[];

  features: ProjectFeature[];
  technologies: Partial<Record<TechnologyGroup, string[]>>;
  /** Key technologies shown on the card. Defaults to the first technologies listed. */
  tags?: string[];
  architecture?: ProjectArchitecture;
  screenshots?: ProjectImage[];
  implementation?: Partial<Record<ImplementationArea, ImplementationDetail>>;

  /** Leave empty until real information exists — empty sections are hidden. */
  challenges?: Challenge[];
  results?: string[];
  lessonsLearned?: string[];
  futureImprovements?: string[];
  documentation?: DocumentationLink[];

  /** Empty string = button hidden. Never put placeholder URLs here. */
  githubUrl: string;
  demoUrl: string;
  /** Undefined = neutral generated cover. */
  coverImage?: ProjectImage;
  /** "YYYY-MM" */
  startDate?: string;
  endDate?: string;
}

export interface DevelopmentArea {
  category: ProjectCategory;
  title: string;
  description: string;
  icon: LucideIcon;
  focus: string[];
}
