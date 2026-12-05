import type { LucideIcon } from "lucide-react";

export type SocialPlatform = "github" | "linkedin";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** Leave empty until the real URL is available — empty links are hidden. */
  url: string;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  title: string;
  headline: string;
  description: string;
  location: string;
  email: string;
  phone: string;
  /** Public path of the CV inside /public. The button only appears if the file exists. */
  cvPath: string;
  socials: SocialLink[];
  /**
   * Optional form endpoint (e.g. Formspree, Getform, a serverless function).
   * When empty, the contact form falls back to opening the visitor's email client.
   */
  contactFormEndpoint: string;
  siteUrl: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  type: "Full-time" | "Internship";
  location: string;
  period: string;
  current?: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  shortName: string;
  period: string;
  description?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  /** Leave empty unless a real verification URL exists. */
  verificationUrl: string;
}

export type ProjectCategory = "odoo" | "devops" | "cybersecurity" | "data-science";

export type ProjectStatus = "planned" | "in-progress" | "published";

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  /** Path inside /public (e.g. "/images/projects/procureflow.png"). Empty = no image. */
  image: string;
  githubUrl: string;
  demoUrl: string;
  status: ProjectStatus;
  featured: boolean;
}

export interface DevelopmentArea {
  category: ProjectCategory;
  title: string;
  description: string;
  icon: LucideIcon;
  focus: string[];
}
