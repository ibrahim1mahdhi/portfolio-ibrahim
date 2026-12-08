import type { PersonalInfoSource, SectionId } from "@/types";

export const personal: PersonalInfoSource = {
  name: "Ibrahim Mahdhi",
  firstName: "Ibrahim",
  title: {
    en: "Software Engineer | Odoo Developer | Backend Developer | DevOps & AI Enthusiast",
    fr: "Ingénieur logiciel | Développeur Odoo | Développeur backend | Passionné de DevOps & d'IA",
  },
  headline: {
    en: "Software Engineer specializing in Odoo Development, Backend Engineering and modern software technologies.",
    fr: "Ingénieur logiciel spécialisé en développement Odoo, en ingénierie backend et dans les technologies logicielles modernes.",
  },
  description: {
    en: "I build scalable business applications, ERP solutions and backend systems. Passionate about software engineering, DevOps, cybersecurity and data-driven technologies.",
    fr: "Je conçois des applications métier évolutives, des solutions ERP et des systèmes backend. Passionné par le génie logiciel, le DevOps, la cybersécurité et les technologies orientées données.",
  },
  location: { en: "Tunisia", fr: "Tunisie" },
  email: "ibrahim1mahdhi1@gmail.com",
  phone: "+216 55970365",
  cvPath: "/Ibrahim-Mahdhi-CV.pdf",
  socials: [
    // TODO: paste your real profile URLs here. Empty values are hidden everywhere.
    { platform: "github", label: "GitHub", url: "" },
    { platform: "linkedin", label: "LinkedIn", url: "" },
  ],
  // FormSubmit (no account): the first message triggers a one-time activation email to this address.
  contactFormEndpoint: "https://formsubmit.co/ajax/ibrahim1mahdhi1@gmail.com",
  // TODO: replace with your production domain once deployed (used for SEO / Open Graph).
  siteUrl: "https://ibrahim-mahdhi.vercel.app",
};

/** Section order of the home page and the navigation. */
export const sectionIds: SectionId[] = ["home", "about", "experience", "skills", "projects", "education", "contact"];

export const activeSocials = personal.socials.filter((s) => s.url.trim() !== "");
