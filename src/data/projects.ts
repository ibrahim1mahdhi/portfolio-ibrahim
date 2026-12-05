import { BarChart3, Boxes, Cloud, ShieldCheck } from "lucide-react";
import type { DevelopmentArea, Project, ProjectCategory } from "@/types";

/**
 * Single source of truth for portfolio projects.
 *
 * Only projects with `status: "published"` are shown publicly.
 * To publish a project: fill in its real links / image, then set `status: "published"`.
 * Never fill githubUrl, demoUrl or image with placeholder values — leave them empty.
 */
export const projects: Project[] = [
  // ───────────── DevOps ─────────────
  {
    id: "devops-cicd-platform",
    title: "DevOps CI/CD Platform",
    slug: "devops-cicd-platform",
    category: "devops",
    shortDescription: "Automated platform to test, build and deploy a FastAPI + PostgreSQL web application.",
    fullDescription:
      "A Python FastAPI application backed by PostgreSQL whose entire development lifecycle is automated: containerization, orchestration, CI/CD with GitHub Actions, automated tests, code-quality analysis and automatic deployment to a Linux server.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Docker", "Docker Compose", "GitHub Actions", "Pytest", "SonarQube", "Linux"],
    features: [
      "REST API built with FastAPI",
      "Containerization with Docker",
      "Orchestration with Docker Compose",
      "CI/CD pipeline with GitHub Actions",
      "Automated tests with Pytest",
      "Code quality analysis with SonarQube",
      "Automatic deployment to a Linux server",
      "Environment variables and secrets management",
    ],
    image: "",
    githubUrl: "",
    demoUrl: "",
    status: "planned",
    featured: true,
  },
  {
    id: "infrastructure-monitoring",
    title: "Infrastructure Monitoring & Logging",
    slug: "infrastructure-monitoring",
    category: "devops",
    shortDescription: "Docker-based observability stack for server and application metrics, logs and alerts.",
    fullDescription:
      "A Docker infrastructure that monitors server and application performance: metrics collection with Prometheus and Node Exporter, centralized logs with Loki, Grafana dashboards and Alertmanager notifications.",
    technologies: ["Docker", "Linux", "Prometheus", "Grafana", "Loki", "Node Exporter", "Alertmanager"],
    features: [
      "CPU, RAM and disk monitoring",
      "Docker container monitoring",
      "Metrics collection",
      "Performance visualization",
      "Centralized logs",
      "Unavailable service detection",
      "Threshold-based alerting",
    ],
    image: "",
    githubUrl: "",
    demoUrl: "",
    status: "planned",
    featured: false,
  },

  // ───────────── Cybersecurity ─────────────
  {
    id: "network-security-ids",
    title: "Network Security Monitoring & Intrusion Detection System",
    slug: "network-security-ids",
    category: "cybersecurity",
    shortDescription: "A small SOC-style platform that analyzes traffic and detects suspicious behavior in a virtual lab.",
    fullDescription:
      "A network monitoring system running in a virtual lab: traffic capture and analysis with Wireshark, IDS alerts with Suricata, Python event processing, storage and visualization in Elasticsearch / Kibana, and security reporting.",
    technologies: ["Linux", "Wireshark", "Suricata", "Python", "Elasticsearch", "Kibana", "Docker", "FastAPI"],
    features: [
      "Network traffic capture",
      "Inbound and outbound connection analysis",
      "Port scan identification",
      "Abnormal connection detection",
      "Failed authentication monitoring",
      "Security event logging",
      "Alert dashboard",
      "Security reports",
    ],
    image: "",
    githubUrl: "",
    demoUrl: "",
    status: "planned",
    featured: true,
  },

  // ───────────── Odoo ─────────────
  {
    id: "procureflow",
    title: "ProcureFlow — Advanced Procurement Management",
    slug: "procureflow",
    category: "odoo",
    shortDescription: "End-to-end purchasing workflow for Odoo 19 with multi-level approvals and departmental budgets.",
    fullDescription:
      "A complete procurement management system built on Odoo 19 covering purchase requests, multi-level approval rules based on amount thresholds, departmental budgets, vendor quotation comparison, automatic purchase order generation and receipt tracking.",
    technologies: ["Odoo 19", "Python", "XML", "OWL", "QWeb", "PostgreSQL"],
    features: [
      "Purchase request creation",
      "Multi-level validation",
      "Departmental budget management",
      "Vendor offer comparison",
      "Automatic purchase order generation",
      "Delivery and partial receipt tracking",
      "Request history",
      "Purchasing dashboard",
      "Budget overrun alerts",
    ],
    image: "",
    githubUrl: "",
    demoUrl: "",
    status: "planned",
    featured: true,
  },
  {
    id: "smart-manufacturing",
    title: "SmartManufacturing — Production Management",
    slug: "smart-manufacturing",
    category: "odoo",
    shortDescription: "Production planning and tracking on Odoo MRP with quality control and real cost computation.",
    fullDescription:
      "An Odoo 19 solution for industrial production: bills of materials, manufacturing orders, work centers, raw material consumption, scrap, quality checks, real production cost and stock shortage alerts.",
    technologies: ["Odoo 19", "Python", "MRP", "Inventory", "OWL", "QWeb", "PostgreSQL"],
    features: [
      "Bills of materials (BOM)",
      "Manufacturing orders",
      "Operations planning",
      "Work center management",
      "Raw material consumption tracking",
      "Scrap management",
      "Quality control",
      "Production cost tracking",
      "Insufficient stock alerts",
    ],
    image: "",
    githubUrl: "",
    demoUrl: "",
    status: "planned",
    featured: false,
  },
  {
    id: "hrflow",
    title: "HRFlow — Human Resources Management",
    slug: "hrflow",
    category: "odoo",
    shortDescription: "HR system on Odoo 19 covering attendance, time off, overtime and appraisals.",
    fullDescription:
      "An Odoo 19 human resources system: employees and departments, contracts, attendance, leave requests with hierarchical approval, overtime, appraisals, HR dashboard and PDF reports.",
    technologies: ["Odoo 19", "Python", "XML", "OWL", "QWeb", "PostgreSQL"],
    features: [
      "Employee and department management",
      "Contract management",
      "Attendance tracking",
      "Leave requests and approval workflow",
      "Overtime management",
      "Employee appraisals",
      "HR dashboard",
      "PDF reports",
    ],
    image: "",
    githubUrl: "",
    demoUrl: "",
    status: "planned",
    featured: false,
  },
  {
    id: "helpdesk-pro",
    title: "HelpDesk Pro — Support & SLA Management",
    slug: "helpdesk-pro",
    category: "odoo",
    shortDescription: "Customer support ticketing on Odoo 19 with SLA tracking, auto-assignment and a client portal.",
    fullDescription:
      "A customer support system on Odoo 19: ticket creation, automatic technician assignment, priorities and categories, SLA management with escalation, automatic notifications, a customer portal, statistics and PDF reports.",
    technologies: ["Odoo 19", "Python", "OWL", "XML", "QWeb", "PostgreSQL"],
    features: [
      "Ticket creation",
      "Automatic technician assignment",
      "Priority management",
      "Issue categorization",
      "Intervention history",
      "SLA management",
      "Automatic notifications",
      "Customer portal",
      "Ticket statistics",
      "PDF reports",
    ],
    image: "",
    githubUrl: "",
    demoUrl: "",
    status: "planned",
    featured: false,
  },

  // ───────────── Data Science ─────────────
  {
    id: "sales-forecasting",
    title: "Sales Forecasting & Customer Analytics",
    slug: "sales-forecasting",
    category: "data-science",
    shortDescription: "Sales prediction and customer segmentation with an interactive Streamlit dashboard.",
    fullDescription:
      "A data science project that forecasts future sales from historical data and segments customers: data cleaning, exploratory analysis, regression and tree-based models, time-series forecasting, K-Means segmentation and an interactive dashboard.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Streamlit"],
    features: [
      "CSV import",
      "Data cleaning",
      "Exploratory data analysis",
      "Sales visualization",
      "Customer segmentation",
      "Sales forecasting",
      "Best-selling product identification",
      "Seasonal trend analysis",
      "Interactive dashboard",
    ],
    image: "",
    githubUrl: "",
    demoUrl: "",
    status: "planned",
    featured: false,
  },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  odoo: "Odoo Development",
  devops: "DevOps & Cloud",
  cybersecurity: "Cybersecurity",
  "data-science": "Data Science",
};

export const developmentAreas: DevelopmentArea[] = [
  {
    category: "odoo",
    title: "Odoo Development",
    description: "Business modules for procurement, manufacturing, HR and customer support on Odoo 19.",
    icon: Boxes,
    focus: ["Python ORM", "OWL", "QWeb", "PostgreSQL"],
  },
  {
    category: "devops",
    title: "DevOps & Cloud",
    description: "Automated delivery pipelines, containerized services and infrastructure observability.",
    icon: Cloud,
    focus: ["Docker", "GitHub Actions", "Prometheus", "Grafana"],
  },
  {
    category: "cybersecurity",
    title: "Cybersecurity",
    description: "Network traffic analysis and intrusion detection in a virtual security lab.",
    icon: ShieldCheck,
    focus: ["Suricata", "Wireshark", "Elasticsearch", "Kibana"],
  },
  {
    category: "data-science",
    title: "Data Science",
    description: "Forecasting and customer analytics that turn historical data into business decisions.",
    icon: BarChart3,
    focus: ["Pandas", "Scikit-learn", "Time series", "Streamlit"],
  },
];
