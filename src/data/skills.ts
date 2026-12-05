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
import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    icon: Code2,
    skills: ["Python", "Java", "PHP", "C", "SQL", "JavaScript", "TypeScript"],
  },
  {
    id: "erp",
    title: "ERP",
    icon: Boxes,
    skills: ["Odoo 19", "Python ORM", "XML", "OWL", "QWeb", "PostgreSQL"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    skills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "JWT", "Socket.IO", "Prisma"],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: LayoutTemplate,
    skills: ["React.js", "Angular", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: ["Docker", "Git", "GitHub Actions", "Linux", "Oracle Cloud Infrastructure"],
  },
  {
    id: "databases",
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "Firebase", "Supabase"],
  },
  {
    id: "ai",
    title: "AI & Data Science",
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
    title: "Cybersecurity & Networking",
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
      "Network diagnostics",
    ],
  },
];
