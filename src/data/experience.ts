import type { ExperienceSource } from "@/types";

export const experiences: ExperienceSource[] = [
  {
    id: "softifi",
    company: "SOFTIFI",
    role: { en: "Odoo Developer", fr: "Développeur Odoo" },
    type: { en: "Full-time", fr: "Temps plein" },
    location: { en: "Tunisia", fr: "Tunisie" },
    period: { en: "August 2026 — Present", fr: "Août 2026 — Aujourd'hui" },
    current: true,
    responsibilities: {
      en: [
        "Development and customization of Odoo modules.",
        "Python, XML, OWL and QWeb development.",
        "Business process configuration.",
        "PostgreSQL database management.",
        "Business requirements analysis, testing and deployment.",
      ],
      fr: [
        "Développement et personnalisation de modules Odoo.",
        "Développement Python, XML, OWL et QWeb.",
        "Paramétrage des processus métier.",
        "Gestion de bases de données PostgreSQL.",
        "Analyse des besoins métier, tests et déploiement.",
      ],
    },
    technologies: ["Odoo", "Python", "XML", "OWL", "QWeb", "PostgreSQL"],
  },
  {
    id: "tessi",
    company: "Tessi",
    role: { en: "Engineering Internship", fr: "Stage ingénieur" },
    type: { en: "Internship", fr: "Stage" },
    location: { en: "France", fr: "France" },
    period: { en: "August 2025", fr: "Août 2025" },
    responsibilities: {
      en: [
        "Backend development using Node.js, Express and TypeScript.",
        "REST API development and JWT authentication.",
        "PostgreSQL integration using Prisma.",
        "Real-time communication with Socket.IO.",
        "Frontend contributions using React and Tailwind CSS.",
      ],
      fr: [
        "Développement backend avec Node.js, Express et TypeScript.",
        "Développement d'API REST et authentification JWT.",
        "Intégration PostgreSQL avec Prisma.",
        "Communication temps réel avec Socket.IO.",
        "Contributions frontend avec React et Tailwind CSS.",
      ],
    },
    technologies: ["Node.js", "Express", "TypeScript", "Prisma", "PostgreSQL", "Socket.IO", "React", "Tailwind CSS"],
  },
  {
    id: "tunisie-telecom",
    company: "Tunisie Telecom",
    role: { en: "Industrial Internship", fr: "Stage ouvrier" },
    type: { en: "Internship", fr: "Stage" },
    location: { en: "Tunisia", fr: "Tunisie" },
    period: { en: "August 2024", fr: "Août 2024" },
    responsibilities: {
      en: ["Telecommunications network maintenance.", "Network diagnostics.", "Preventive maintenance."],
      fr: ["Maintenance du réseau de télécommunications.", "Diagnostic réseau.", "Maintenance préventive."],
    },
    technologies: ["Networking", "Diagnostics", "Telecom infrastructure"],
  },
];
