import {
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  ShieldCheck,
} from "lucide-react";
import type { SkillCategorySource } from "@/types";

export const skillCategories: SkillCategorySource[] = [
  {
    id: "programming",
    title: { en: "Programming", fr: "Programmation" },
    icon: Code2,
    skills: ["Python", "Java", "PHP", "C", "SQL", "JavaScript", "TypeScript"],
  },
  {
    id: "erp",
    title: { en: "ERP", fr: "ERP" },
    icon: Boxes,
    skills: ["Odoo 19", "Python ORM", "XML", "OWL", "QWeb", "PostgreSQL"],
  },
  {
    id: "backend",
    title: { en: "Backend", fr: "Backend" },
    icon: Server,
    skills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "JWT", "Socket.IO", "Prisma"],
  },
  {
    id: "frontend",
    title: { en: "Frontend", fr: "Frontend" },
    icon: LayoutTemplate,
    skills: ["React.js", "Angular", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "devops",
    title: { en: "DevOps & Cloud", fr: "DevOps & Cloud" },
    icon: Cloud,
    skills: ["Docker", "Git", "GitHub Actions", "Linux", "Oracle Cloud Infrastructure"],
  },
  {
    id: "databases",
    title: { en: "Databases", fr: "Bases de données" },
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "Firebase", "Supabase"],
  },
  {
    id: "ai",
    title: { en: "AI & Data Science", fr: "IA & Data Science" },
    icon: BrainCircuit,
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "NLP",
      "LLM",
      "RAG",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "OpenCV",
    ],
  },
  {
    id: "security",
    title: { en: "Cybersecurity & Networking", fr: "Cybersécurité & Réseaux" },
    icon: ShieldCheck,
    skills: [
      "Wireshark",
      "Cisco Packet Tracer",
      "LAN",
      "WLAN",
      "VLAN",
      "STP",
      "OSPF",
      "BGP",
      { en: "Network diagnostics", fr: "Diagnostic réseau" },
    ],
  },
];
