import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "softifi",
    company: "SOFTIFI",
    role: "Odoo Developer",
    type: "Full-time",
    location: "Tunisia",
    period: "August 2026 — Present",
    current: true,
    responsibilities: [
      "Development and customization of Odoo modules.",
      "Python, XML, OWL and QWeb development.",
      "Business process configuration.",
      "PostgreSQL database management.",
      "Business requirements analysis, testing and deployment.",
    ],
    technologies: ["Odoo", "Python", "XML", "OWL", "QWeb", "PostgreSQL"],
  },
  {
    id: "tessi",
    company: "Tessi",
    role: "Engineering Internship",
    type: "Internship",
    location: "France",
    period: "August 2025",
    responsibilities: [
      "Backend development using Node.js, Express and TypeScript.",
      "REST API development and JWT authentication.",
      "PostgreSQL integration using Prisma.",
      "Real-time communication with Socket.IO.",
      "Frontend contributions using React and Tailwind CSS.",
    ],
    technologies: ["Node.js", "Express", "TypeScript", "Prisma", "PostgreSQL", "Socket.IO", "React", "Tailwind CSS"],
  },
  {
    id: "tunisie-telecom",
    company: "Tunisie Telecom",
    role: "Industrial Internship",
    type: "Internship",
    location: "Tunisia",
    period: "August 2024",
    responsibilities: [
      "Telecommunications network maintenance.",
      "Network diagnostics.",
      "Preventive maintenance.",
    ],
    technologies: ["Networking", "Diagnostics", "Telecom infrastructure"],
  },
];
