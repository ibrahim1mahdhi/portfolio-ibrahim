import { BarChart3, Boxes, Cloud, ShieldCheck } from "lucide-react";
import type { DevelopmentArea, Project, ProjectCategory, ProjectStatus } from "@/types";

/**
 * Single source of truth for portfolio projects — see docs/ADDING_NEW_PROJECTS.md.
 *
 * Only `status: "published"` projects are listed and get a /projects/[slug] page.
 * Every optional section is hidden while empty: never fill fields with placeholder content,
 * placeholder URLs or invented metrics.
 */
export const projects: Project[] = [
  // ───────────── DevOps ─────────────
  {
    id: "devops-cicd-platform",
    slug: "devops-cicd-platform",
    title: "DevOps CI/CD Platform",
    subtitle: "Automated test, quality, packaging and deployment pipeline for a FastAPI + PostgreSQL API",
    category: "devops",
    status: "published",
    featured: true,
    startDate: "2026-12",
    endDate: "2026-12",

    shortDescription:
      "A GitHub Actions pipeline that lints, tests, analyzes, containerizes and ships a FastAPI + PostgreSQL REST API, with a health-checked SSH deployment and automatic rollback.",
    fullDescription:
      "The platform automates the full delivery lifecycle of TaskFlow API, a project and task management REST API built with FastAPI, SQLAlchemy and PostgreSQL. Every push runs linting, a Pytest suite against a real PostgreSQL service, a migration round-trip check and a SonarQube Cloud analysis gated on the quality gate. The application is packaged as a multi-stage, non-root Docker image, smoke-tested against PostgreSQL, and published to GitHub Container Registry. A separate deployment workflow copies the production Compose file to a Linux server over SSH, rolls out the new image, verifies readiness and rolls back automatically when the health check fails.",
    problemStatement:
      "Manual builds and deployments are slow and error-prone: tests get skipped, database migrations drift, credentials leak into repositories and a broken release can reach the server with no quick way back.",
    solution:
      "Encode every step of the delivery process as code. Each change is verified by the same automated checks, packaged once into an immutable image tagged with its commit SHA, and deployed through a script that only keeps a release if it passes a readiness check.",
    objectives: [
      "Automate linting, testing and code-quality analysis on every push and pull request.",
      "Test against the same database engine as production, including migrations.",
      "Produce a small, non-root, reproducible Docker image tagged with the commit SHA.",
      "Deploy automatically to a Linux server with a health check and automatic rollback.",
      "Keep secrets out of the codebase and harden the CI supply chain.",
    ],
    targetUsers: [
      "Development teams shipping Python web services",
      "DevOps engineers setting up delivery pipelines for small services",
    ],
    businessValue: [
      "Every release is tested, analyzed and traceable to a commit.",
      "Failed deployments revert to the previous version without manual intervention.",
      "Quality regressions block the pipeline through the SonarQube quality gate.",
    ],

    features: [
      {
        icon: "api",
        title: "FastAPI REST API",
        description:
          "Projects and tasks CRUD with filtering, pagination and per-project statistics, plus liveness and readiness endpoints.",
      },
      {
        icon: "container",
        title: "Containerization",
        description: "Multi-stage Dockerfile, non-root user, built-in HEALTHCHECK and migrations applied on start.",
      },
      {
        icon: "workflow",
        title: "Docker Compose orchestration",
        description: "Local stack and a production stack where PostgreSQL stays on the internal network.",
      },
      {
        icon: "pipeline",
        title: "GitHub Actions CI/CD",
        description: "Lint, test, quality, build and smoke-test jobs, then image publication to GHCR on main.",
      },
      {
        icon: "test",
        title: "Automated testing",
        description: "Pytest suite running against a PostgreSQL service container, with an Alembic up/down/up check.",
      },
      {
        icon: "quality",
        title: "SonarQube quality gate",
        description: "Coverage and test reports sent to SonarQube Cloud; the pipeline waits for the gate result.",
      },
      {
        icon: "deploy",
        title: "Automated deployment",
        description: "SSH deployment with readiness polling and rollback to the previously deployed tag.",
      },
      {
        icon: "secret",
        title: "Secrets & supply chain",
        description:
          "No credentials in code, GitHub secrets for CI, actions pinned to commit SHAs and hash-locked dependencies.",
      },
    ],

    technologies: {
      languages: ["Python 3.12", "Bash", "YAML"],
      frameworks: ["FastAPI", "SQLAlchemy 2", "Pydantic", "Alembic", "Uvicorn"],
      databases: ["PostgreSQL 16"],
      devops: ["GitHub Actions", "Docker", "Docker Compose", "GitHub Container Registry", "SonarQube Cloud"],
      infrastructure: ["Linux", "SSH"],
      other: ["Pytest", "pytest-cov", "Ruff", "pip-tools"],
    },
    tags: ["FastAPI", "PostgreSQL", "Docker", "GitHub Actions", "SonarQube", "Pytest"],

    architecture: {
      diagram: {
        src: "/projects/devops-cicd-platform/architecture.svg",
        alt: "Architecture of the DevOps CI/CD Platform: CI jobs, container registry and server-side deployment",
        caption: "From push to server: CI jobs, image registry and health-checked deployment",
        category: "Architecture Diagram",
        width: 1400,
        height: 860,
      },
      overview:
        "The pipeline is split into two workflows. The CI workflow validates and packages every change; the deployment workflow only runs after a successful CI run triggered by a push to main, and delivers the exact image that CI built.",
      components: [
        {
          name: "GitHub repository",
          description: "Source code, Dockerfile, Compose files and workflow definitions — the single source of truth.",
        },
        {
          name: "CI workflow (ci.yml)",
          description:
            "Lint and test jobs run in parallel; SonarQube analysis consumes the test reports; the Docker job builds, smoke-tests and pushes the image.",
        },
        {
          name: "GitHub Container Registry",
          description: "Stores immutable images tagged with the full commit SHA, plus latest for main.",
        },
        {
          name: "Deployment workflow (deploy.yml)",
          description: "Copies the production Compose file and deploy script to the server over SSH and runs the rollout.",
        },
        {
          name: "Linux server",
          description:
            "Runs the API and PostgreSQL with Docker Compose. The API binds to localhost for a reverse proxy; PostgreSQL is not published.",
        },
      ],
      dataFlow: [
        "A push or pull request triggers the CI workflow on GitHub Actions.",
        "Ruff and Pytest run in parallel; Pytest uses a PostgreSQL service container and verifies that migrations apply and roll back.",
        "Coverage and JUnit reports are uploaded as artifacts and analyzed by SonarQube Cloud, which must pass its quality gate.",
        "The Docker image is built once, started against PostgreSQL and probed on /health/ready before anything is published.",
        "On main, the image is pushed to GHCR with the commit SHA as its tag.",
        "The deployment workflow connects to the server over SSH, pulls that tag and restarts the stack with Docker Compose.",
        "deploy.sh polls the readiness endpoint; on failure it restores the previously deployed tag.",
      ],
    },

    screenshots: [
      {
        src: "/projects/devops-cicd-platform/screenshots/ci-pipeline.webp",
        alt: "GitHub Actions run showing the Tests, Lint, SonarQube and Docker jobs all successful",
        caption: "CI run on main: tests, lint, SonarQube analysis and the Docker build/smoke-test/push job all green",
        category: "CI/CD Pipeline",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/devops-cicd-platform/screenshots/api-docs.webp",
        alt: "Swagger UI of TaskFlow API listing health, projects and tasks endpoints",
        caption: "OpenAPI documentation generated by FastAPI for the TaskFlow API",
        category: "Application Interface",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/devops-cicd-platform/screenshots/repository.webp",
        alt: "Public GitHub repository of the DevOps CI/CD Platform",
        caption: "Public GitHub repository with the application, workflows and infrastructure files",
        category: "Source Code",
        width: 1600,
        height: 900,
      },
    ],

    implementation: {
      backend: {
        summary:
          "FastAPI application created through an app factory, with SQLAlchemy 2 ORM models, Pydantic schemas and routers for health, projects and tasks.",
        points: [
          "Settings loaded from environment variables with pydantic-settings; DATABASE_URL is required and has no default.",
          "Liveness (/health) and readiness (/health/ready, returns 503 when the database is unreachable) endpoints.",
          "Project statistics computed in SQL: tasks per status, overdue tasks and completion rate.",
        ],
      },
      database: {
        summary: "PostgreSQL schema managed with Alembic migrations, applied automatically when the container starts.",
        points: [
          "Projects and tasks with a cascading foreign key and indexes on project and status.",
          "Native PostgreSQL enum types for task status and priority.",
          "CI checks that migrations upgrade, downgrade and upgrade again cleanly.",
        ],
      },
      testing: {
        summary: "Pytest suite that runs against a real PostgreSQL database rather than an in-memory substitute.",
        points: [
          "21 tests covering CRUD, validation, filtering, pagination, conflicts, cascades, statistics and health checks.",
          "Each test runs on a truncated database for isolation.",
          "Coverage and JUnit XML reports published as CI artifacts and consumed by SonarQube.",
        ],
      },
      security: {
        summary: "Security issues raised by the first SonarQube scan were fixed at the root.",
        points: [
          "No credentials in the codebase: CI uses a throwaway PostgreSQL with trust auth, the app requires DATABASE_URL.",
          "All GitHub Actions pinned to full commit SHAs.",
          "Python dependencies hash-locked with pip-tools and installed with --require-hashes from wheels only.",
          "The deployment workflow ignores runs that do not come from a push to this repository.",
          "Container runs as a non-root user; PostgreSQL is not exposed on the server.",
        ],
      },
      deployment: {
        summary:
          "The deployment workflow and server script are implemented. The project has not been deployed to a public server yet, so no live demo is available.",
        points: [
          "deploy.yml runs after a successful CI on main, or manually with a chosen image tag.",
          "deploy.sh pulls the image, restarts the stack, polls /health/ready and rolls back on failure.",
          "Deployment is skipped with a notice while SSH secrets are not configured.",
        ],
      },
    },

    challenges: [
      {
        challenge:
          "The first SonarQube scan reported 18 security issues: hardcoded database credentials, actions referenced by mutable tags, unlocked dependencies and a deployment workflow that could check out fork code.",
        solution:
          "Removed every credential from the code, pinned actions to commit SHAs, introduced hash-locked requirements installed from wheels only, and restricted deployment to pushes on this repository. The next analysis reported zero open issues.",
      },
      {
        challenge: "Alembic's autogenerated migration did not drop the PostgreSQL enum types on downgrade.",
        solution:
          "Added explicit enum drops to the downgrade and made the CI run an upgrade → downgrade → upgrade round-trip on every push.",
      },
      {
        challenge:
          "The pip flag --only-binary :all: broke the workflow file, because an unquoted colon followed by a space is invalid YAML.",
        solution: "Quoted the value and validated workflow YAML before pushing.",
      },
    ],

    results: [
      "SonarQube Cloud quality gate passed on main.",
      "98.1% line coverage reported by SonarQube Cloud, with 21 automated tests.",
      "0 bugs, 0 vulnerabilities and 0 code smells; A rating for security, reliability and maintainability.",
      "All four CI jobs green; the image is published to GHCR on every push to main.",
    ],
    lessonsLearned: [
      "Testing against the production database engine catches issues an in-memory database hides, such as enum types and migrations.",
      "Static analysis is most useful early: the first scan surfaced supply-chain risks that are cheap to fix before deployment exists.",
      "Separating CI and deployment into two workflows keeps deployment limited to images that already passed every check.",
    ],
    futureImprovements: [
      "Provision a Linux server and enable the deployment workflow (currently skipped because no server is configured).",
      "Put Caddy or Nginx in front of the API for HTTPS.",
      "Build multi-architecture images (amd64 and arm64).",
      "Automate dependency updates with Dependabot or Renovate.",
      "Add authentication to the API.",
    ],
    documentation: [
      {
        title: "README",
        type: "Technical Documentation",
        url: "https://github.com/ibrahim1mahdhi/devops-cicd-platform#readme",
        description: "Architecture, pipeline stages, endpoints, secrets and server setup.",
      },
      {
        title: "Run locally",
        type: "Installation Guide",
        url: "https://github.com/ibrahim1mahdhi/devops-cicd-platform#run-locally",
        description: "Start the stack with Docker Compose and run the test suite.",
      },
      {
        title: "Workflow definitions",
        type: "Source Code",
        url: "https://github.com/ibrahim1mahdhi/devops-cicd-platform/tree/main/.github/workflows",
        description: "ci.yml and deploy.yml.",
      },
      {
        title: "SonarQube Cloud report",
        type: "Quality Report",
        url: "https://sonarcloud.io/summary/overall?id=ibrahim1mahdhi_devops-cicd-platform",
        description: "Public quality gate, coverage and issue history.",
      },
    ],

    githubUrl: "https://github.com/ibrahim1mahdhi/devops-cicd-platform",
    demoUrl: "",
    coverImage: {
      src: "/projects/devops-cicd-platform/cover.webp",
      alt: "GitHub Actions CI graph with all jobs successful",
      width: 1280,
      height: 720,
    },
  },
  {
    id: "infrastructure-monitoring",
    slug: "infrastructure-monitoring",
    title: "Infrastructure Monitoring & Logging",
    subtitle: "Observability stack for servers, containers and applications",
    category: "devops",
    status: "planned",
    featured: false,
    shortDescription: "Docker-based observability stack for server and application metrics, logs and alerts.",
    fullDescription:
      "A Docker infrastructure that monitors server and application performance: metrics collection with Prometheus and Node Exporter, centralized logs with Loki, Grafana dashboards and Alertmanager notifications.",
    features: [
      { icon: "monitor", title: "CPU, RAM and disk monitoring" },
      { icon: "container", title: "Docker container monitoring" },
      { icon: "chart", title: "Performance dashboards" },
      { icon: "document", title: "Centralized logs" },
      { icon: "alert", title: "Threshold-based alerting" },
    ],
    technologies: {
      devops: ["Docker", "Prometheus", "Grafana", "Loki", "Alertmanager", "Node Exporter"],
      infrastructure: ["Linux"],
    },
    githubUrl: "",
    demoUrl: "",
  },

  // ───────────── Cybersecurity ─────────────
  {
    id: "network-security-monitoring",
    slug: "network-security-monitoring",
    title: "Network Security Monitoring & Intrusion Detection System",
    subtitle: "A small SOC-style platform for a virtual network lab",
    category: "cybersecurity",
    status: "planned",
    featured: false,
    shortDescription: "Traffic analysis and intrusion detection in a virtual lab, with a security alerts dashboard.",
    fullDescription:
      "A network monitoring system running in a virtual lab: traffic capture and analysis with Wireshark, IDS alerts with Suricata, Python event processing, storage and visualization in Elasticsearch / Kibana, and security reporting.",
    features: [
      { icon: "search", title: "Traffic capture and analysis" },
      { icon: "shield", title: "Port scan and anomaly detection" },
      { icon: "alert", title: "Failed authentication monitoring" },
      { icon: "chart", title: "Alerts dashboard and reports" },
    ],
    technologies: {
      languages: ["Python"],
      frameworks: ["FastAPI"],
      databases: ["Elasticsearch"],
      devops: ["Docker"],
      infrastructure: ["Linux"],
      other: ["Wireshark", "Suricata", "Kibana"],
    },
    githubUrl: "",
    demoUrl: "",
  },

  // ───────────── Odoo ─────────────
  {
    id: "procureflow",
    slug: "procureflow",
    title: "ProcureFlow — Advanced Procurement Management",
    subtitle: "End-to-end purchasing workflow on Odoo 19",
    category: "odoo",
    status: "planned",
    featured: false,
    shortDescription: "Purchase requests, multi-level approvals and departmental budgets on Odoo 19.",
    fullDescription:
      "A procurement management system built on Odoo 19 covering purchase requests, approval rules based on amount thresholds, departmental budgets, vendor quotation comparison, automatic purchase order generation and receipt tracking.",
    features: [
      { icon: "workflow", title: "Multi-level approval workflow" },
      { icon: "chart", title: "Departmental budgets and overrun alerts" },
      { icon: "search", title: "Vendor offer comparison" },
      { icon: "document", title: "Automatic purchase orders" },
    ],
    technologies: {
      languages: ["Python", "XML", "JavaScript"],
      frameworks: ["Odoo 19", "OWL", "QWeb"],
      databases: ["PostgreSQL"],
    },
    githubUrl: "",
    demoUrl: "",
  },
  {
    id: "smartmanufacturing",
    slug: "smartmanufacturing",
    title: "SmartManufacturing — Production Management",
    subtitle: "Production planning and tracking on Odoo MRP",
    category: "odoo",
    status: "planned",
    featured: false,
    shortDescription: "Bills of materials, manufacturing orders, quality control and real production cost on Odoo 19.",
    fullDescription:
      "An Odoo 19 solution for industrial production: bills of materials, manufacturing orders, work centers, raw material consumption, scrap, quality checks, real production cost and stock shortage alerts.",
    features: [
      { icon: "workflow", title: "Manufacturing orders and planning" },
      { icon: "quality", title: "Quality control" },
      { icon: "chart", title: "Production cost tracking" },
      { icon: "alert", title: "Stock shortage alerts" },
    ],
    technologies: {
      languages: ["Python", "XML", "JavaScript"],
      frameworks: ["Odoo 19", "MRP", "Inventory", "OWL", "QWeb"],
      databases: ["PostgreSQL"],
    },
    githubUrl: "",
    demoUrl: "",
  },
  {
    id: "hrflow",
    slug: "hrflow",
    title: "HRFlow — Human Resources Management",
    subtitle: "Attendance, time off and appraisals on Odoo 19",
    category: "odoo",
    status: "planned",
    featured: false,
    shortDescription: "HR system on Odoo 19 covering attendance, time off, overtime and appraisals.",
    fullDescription:
      "An Odoo 19 human resources system: employees and departments, contracts, attendance, leave requests with hierarchical approval, overtime, appraisals, HR dashboard and PDF reports.",
    features: [
      { icon: "users", title: "Employees, departments and contracts" },
      { icon: "workflow", title: "Leave approval workflow" },
      { icon: "chart", title: "HR dashboard" },
      { icon: "document", title: "PDF reports" },
    ],
    technologies: {
      languages: ["Python", "XML", "JavaScript"],
      frameworks: ["Odoo 19", "OWL", "QWeb"],
      databases: ["PostgreSQL"],
    },
    githubUrl: "",
    demoUrl: "",
  },
  {
    id: "helpdesk-pro",
    slug: "helpdesk-pro",
    title: "HelpDesk Pro — Support & SLA Management",
    subtitle: "Customer support ticketing with SLA tracking on Odoo 19",
    category: "odoo",
    status: "planned",
    featured: false,
    shortDescription: "Ticketing, automatic assignment, SLA escalation and a customer portal on Odoo 19.",
    fullDescription:
      "A customer support system on Odoo 19: ticket creation, automatic technician assignment, priorities and categories, SLA management with escalation, automatic notifications, a customer portal, statistics and PDF reports.",
    features: [
      { icon: "users", title: "Automatic technician assignment" },
      { icon: "alert", title: "SLA tracking and escalation" },
      { icon: "api", title: "Customer portal" },
      { icon: "chart", title: "Ticket statistics" },
    ],
    technologies: {
      languages: ["Python", "XML", "JavaScript"],
      frameworks: ["Odoo 19", "OWL", "QWeb"],
      databases: ["PostgreSQL"],
    },
    githubUrl: "",
    demoUrl: "",
  },

  // ───────────── Data Science ─────────────
  {
    id: "sales-forecasting",
    slug: "sales-forecasting",
    title: "Sales Forecasting & Customer Analytics",
    subtitle: "Sales prediction and customer segmentation",
    category: "data-science",
    status: "planned",
    featured: false,
    shortDescription: "Sales forecasting and customer segmentation with an interactive Streamlit dashboard.",
    fullDescription:
      "A data science project that forecasts future sales from historical data and segments customers: data cleaning, exploratory analysis, regression and tree-based models, time-series forecasting, K-Means segmentation and an interactive dashboard.",
    features: [
      { icon: "chart", title: "Exploratory data analysis" },
      { icon: "users", title: "Customer segmentation" },
      { icon: "monitor", title: "Sales forecasting" },
      { icon: "api", title: "Interactive dashboard" },
    ],
    technologies: {
      languages: ["Python"],
      frameworks: ["Pandas", "NumPy", "Scikit-learn", "Streamlit"],
      other: ["Matplotlib", "Seaborn"],
    },
    githubUrl: "",
    demoUrl: "",
  },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  odoo: "Odoo Development",
  devops: "DevOps & Cloud",
  cybersecurity: "Cybersecurity",
  "data-science": "Data Science",
};

/** Display order of the catalogue filters. */
export const categoryOrder: ProjectCategory[] = ["odoo", "devops", "cybersecurity", "data-science"];

export const statusLabels: Record<ProjectStatus, string> = {
  planned: "Planned",
  "in-progress": "In progress",
  published: "Completed",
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
