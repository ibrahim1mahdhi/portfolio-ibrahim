import type { LucideIcon } from "lucide-react";
import type { Localized, Resolve } from "@/i18n/config";

export type SocialPlatform = "github" | "linkedin";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** Leave empty until the real URL is available — empty links are hidden. */
  url: string;
}

export interface PersonalInfoSource {
  name: string;
  firstName: string;
  title: Localized;
  headline: Localized;
  description: Localized;
  location: Localized;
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
export type PersonalInfo = Resolve<PersonalInfoSource>;

/** Section anchors; labels come from the dictionary (nav.<id>). */
export type SectionId = "home" | "about" | "experience" | "skills" | "projects" | "education" | "contact";

export interface ExperienceSource {
  id: string;
  company: string;
  role: Localized;
  type: Localized;
  location: Localized;
  period: Localized;
  current?: boolean;
  responsibilities: Localized<string[]>;
  technologies: string[];
}
export type Experience = Resolve<ExperienceSource>;

export interface SkillCategorySource {
  id: string;
  title: Localized;
  icon: LucideIcon;
  skills: (string | Localized)[];
}
export type SkillCategory = Resolve<SkillCategorySource>;

export interface EducationSource {
  id: string;
  degree: Localized;
  institution: Localized;
  shortName: string;
  period: string;
}
export type Education = Resolve<EducationSource>;

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  /** Leave empty unless a real verification URL exists. */
  verificationUrl: string;
}

export * from "./project";
