import type { NavItem, PersonalInfo } from "@/types";

export const personal: PersonalInfo = {
  name: "Ibrahim Mahdhi",
  firstName: "Ibrahim",
  title: "Software Engineer | Odoo Developer | Backend Developer | DevOps & AI Enthusiast",
  headline:
    "Software Engineer specializing in Odoo Development, Backend Engineering and modern software technologies.",
  description:
    "I build scalable business applications, ERP solutions and backend systems. Passionate about software engineering, DevOps, cybersecurity and data-driven technologies.",
  location: "Tunisia",
  email: "ibrahimmahdhi@gmail.com",
  phone: "+216 55970365",
  cvPath: "/Ibrahim-Mahdhi-CV.pdf",
  socials: [
    // TODO: paste your real profile URLs here. Empty values are hidden everywhere.
    { platform: "github", label: "GitHub", url: "" },
    { platform: "linkedin", label: "LinkedIn", url: "" },
  ],
  contactFormEndpoint: "",
  // TODO: replace with your production domain once deployed (used for SEO / Open Graph).
  siteUrl: "https://ibrahim-mahdhi.vercel.app",
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const activeSocials = personal.socials.filter((s) => s.url.trim() !== "");
