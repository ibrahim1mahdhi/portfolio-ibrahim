import {
  AlertTriangle,
  BarChart3,
  Boxes,
  Container,
  Database,
  FileText,
  FlaskConical,
  GitBranch,
  Gauge,
  KeyRound,
  Monitor,
  Rocket,
  Search,
  ShieldCheck,
  Users,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { FeatureIcon, ProjectCategory } from "@/types";

export const featureIcons: Record<FeatureIcon, LucideIcon> = {
  api: Webhook,
  container: Container,
  pipeline: GitBranch,
  test: FlaskConical,
  quality: Gauge,
  deploy: Rocket,
  secret: KeyRound,
  shield: ShieldCheck,
  database: Database,
  monitor: Monitor,
  alert: AlertTriangle,
  chart: BarChart3,
  workflow: Workflow,
  users: Users,
  document: FileText,
  search: Search,
};

export const categoryIcons: Record<ProjectCategory, LucideIcon> = {
  odoo: Boxes,
  devops: Workflow,
  cybersecurity: ShieldCheck,
  "data-science": BarChart3,
};
