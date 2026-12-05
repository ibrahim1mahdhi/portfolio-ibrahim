import { BarChart3, Boxes, Cloud, ShieldCheck } from "lucide-react";
import type { DevelopmentAreaSource, ProjectCategory, ProjectSource } from "@/types";

/**
 * Single source of truth for portfolio projects — see docs/ADDING_NEW_PROJECTS.md.
 *
 * Every text is written in English and French: { en: "...", fr: "..." }.
 * Only `status: "published"` projects are listed and get a /[lang]/projects/[slug] page.
 * Every optional section is hidden while empty: never fill fields with placeholder content,
 * placeholder URLs or invented metrics.
 */
export const projects: ProjectSource[] = [
  // ───────────── DevOps ─────────────
  {
    id: "devops-cicd-platform",
    slug: "devops-cicd-platform",
    title: { en: "DevOps CI/CD Platform", fr: "Plateforme DevOps CI/CD" },
    subtitle: {
      en: "Automated test, quality, packaging and deployment pipeline for a FastAPI + PostgreSQL API",
      fr: "Pipeline automatisé de tests, qualité, packaging et déploiement pour une API FastAPI + PostgreSQL",
    },
    category: "devops",
    status: "published",
    featured: true,
    startDate: "2026-12",
    endDate: "2026-12",

    shortDescription: {
      en: "A GitHub Actions pipeline that lints, tests, analyzes, containerizes and ships a FastAPI + PostgreSQL REST API, with a health-checked SSH deployment and automatic rollback.",
      fr: "Un pipeline GitHub Actions qui vérifie, teste, analyse, conteneurise et livre une API REST FastAPI + PostgreSQL, avec un déploiement SSH contrôlé par health check et un rollback automatique.",
    },
    fullDescription: {
      en: "The platform automates the full delivery lifecycle of TaskFlow API, a project and task management REST API built with FastAPI, SQLAlchemy and PostgreSQL. Every push runs linting, a Pytest suite against a real PostgreSQL service, a migration round-trip check and a SonarQube Cloud analysis gated on the quality gate. The application is packaged as a multi-stage, non-root Docker image, smoke-tested against PostgreSQL, and published to GitHub Container Registry. A separate deployment workflow copies the production Compose file to a Linux server over SSH, rolls out the new image, verifies readiness and rolls back automatically when the health check fails.",
      fr: "La plateforme automatise tout le cycle de livraison de TaskFlow API, une API REST de gestion de projets et de tâches construite avec FastAPI, SQLAlchemy et PostgreSQL. Chaque push déclenche le lint, une suite Pytest sur un vrai service PostgreSQL, une vérification aller-retour des migrations et une analyse SonarQube Cloud conditionnée par le quality gate. L'application est packagée dans une image Docker multi-étapes exécutée sans privilèges root, testée au démarrage contre PostgreSQL, puis publiée sur GitHub Container Registry. Un workflow de déploiement distinct copie le fichier Compose de production sur un serveur Linux via SSH, déploie la nouvelle image, vérifie sa disponibilité et revient automatiquement à la version précédente si le health check échoue.",
    },
    problemStatement: {
      en: "Manual builds and deployments are slow and error-prone: tests get skipped, database migrations drift, credentials leak into repositories and a broken release can reach the server with no quick way back.",
      fr: "Les builds et déploiements manuels sont lents et sources d'erreurs : des tests sont oubliés, les migrations de base divergent, des identifiants se retrouvent dans les dépôts, et une version défectueuse peut atteindre le serveur sans retour arrière rapide.",
    },
    solution: {
      en: "Encode every step of the delivery process as code. Each change is verified by the same automated checks, packaged once into an immutable image tagged with its commit SHA, and deployed through a script that only keeps a release if it passes a readiness check.",
      fr: "Décrire chaque étape de la livraison sous forme de code. Chaque modification passe par les mêmes contrôles automatisés, est packagée une seule fois dans une image immuable taguée avec le SHA du commit, puis déployée par un script qui ne conserve une version que si elle passe le contrôle de disponibilité.",
    },
    objectives: {
      en: [
        "Automate linting, testing and code-quality analysis on every push and pull request.",
        "Test against the same database engine as production, including migrations.",
        "Produce a small, non-root, reproducible Docker image tagged with the commit SHA.",
        "Deploy automatically to a Linux server with a health check and automatic rollback.",
        "Keep secrets out of the codebase and harden the CI supply chain.",
      ],
      fr: [
        "Automatiser le lint, les tests et l'analyse de qualité à chaque push et pull request.",
        "Tester avec le même moteur de base de données qu'en production, migrations comprises.",
        "Produire une image Docker légère, non-root et reproductible, taguée avec le SHA du commit.",
        "Déployer automatiquement sur un serveur Linux avec health check et rollback automatique.",
        "Garder les secrets hors du code et sécuriser la chaîne d'approvisionnement de la CI.",
      ],
    },
    targetUsers: {
      en: ["Development teams shipping Python web services", "DevOps engineers setting up delivery pipelines for small services"],
      fr: [
        "Équipes de développement qui livrent des services web Python",
        "Ingénieurs DevOps qui mettent en place des pipelines de livraison pour des services de petite taille",
      ],
    },
    businessValue: {
      en: [
        "Every release is tested, analyzed and traceable to a commit.",
        "Failed deployments revert to the previous version without manual intervention.",
        "Quality regressions block the pipeline through the SonarQube quality gate.",
      ],
      fr: [
        "Chaque version est testée, analysée et rattachée à un commit.",
        "Un déploiement en échec revient à la version précédente sans intervention manuelle.",
        "Toute régression de qualité bloque le pipeline grâce au quality gate SonarQube.",
      ],
    },

    features: [
      {
        icon: "api",
        title: { en: "FastAPI REST API", fr: "API REST FastAPI" },
        description: {
          en: "Projects and tasks CRUD with filtering, pagination and per-project statistics, plus liveness and readiness endpoints.",
          fr: "CRUD des projets et des tâches avec filtres, pagination et statistiques par projet, ainsi que des endpoints liveness et readiness.",
        },
      },
      {
        icon: "container",
        title: { en: "Containerization", fr: "Conteneurisation" },
        description: {
          en: "Multi-stage Dockerfile, non-root user, built-in HEALTHCHECK and migrations applied on start.",
          fr: "Dockerfile multi-étapes, utilisateur non-root, HEALTHCHECK intégré et migrations appliquées au démarrage.",
        },
      },
      {
        icon: "workflow",
        title: { en: "Docker Compose orchestration", fr: "Orchestration Docker Compose" },
        description: {
          en: "Local stack and a production stack where PostgreSQL stays on the internal network.",
          fr: "Une stack locale et une stack de production où PostgreSQL reste sur le réseau interne.",
        },
      },
      {
        icon: "pipeline",
        title: { en: "GitHub Actions CI/CD", fr: "CI/CD GitHub Actions" },
        description: {
          en: "Lint, test, quality, build and smoke-test jobs, then image publication to GHCR on main.",
          fr: "Jobs de lint, tests, qualité, build et smoke test, puis publication de l'image sur GHCR depuis main.",
        },
      },
      {
        icon: "test",
        title: { en: "Automated testing", fr: "Tests automatisés" },
        description: {
          en: "Pytest suite running against a PostgreSQL service container, with an Alembic up/down/up check.",
          fr: "Suite Pytest exécutée sur un conteneur PostgreSQL, avec une vérification Alembic montée/descente/montée.",
        },
      },
      {
        icon: "quality",
        title: { en: "SonarQube quality gate", fr: "Quality gate SonarQube" },
        description: {
          en: "Coverage and test reports sent to SonarQube Cloud; the pipeline waits for the gate result.",
          fr: "Rapports de couverture et de tests envoyés à SonarQube Cloud ; le pipeline attend le verdict du quality gate.",
        },
      },
      {
        icon: "deploy",
        title: { en: "Automated deployment", fr: "Déploiement automatisé" },
        description: {
          en: "SSH deployment with readiness polling and rollback to the previously deployed tag.",
          fr: "Déploiement SSH avec vérification de disponibilité et retour au tag précédemment déployé.",
        },
      },
      {
        icon: "secret",
        title: { en: "Secrets & supply chain", fr: "Secrets & supply chain" },
        description: {
          en: "No credentials in code, GitHub secrets for CI, actions pinned to commit SHAs and hash-locked dependencies.",
          fr: "Aucun identifiant dans le code, secrets GitHub pour la CI, actions figées par SHA de commit et dépendances verrouillées par empreinte.",
        },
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
        alt: {
          en: "Architecture of the DevOps CI/CD Platform: CI jobs, container registry and server-side deployment",
          fr: "Architecture de la plateforme DevOps CI/CD : jobs de CI, registre d'images et déploiement côté serveur",
        },
        caption: {
          en: "From push to server: CI jobs, image registry and health-checked deployment",
          fr: "Du push au serveur : jobs de CI, registre d'images et déploiement contrôlé par health check",
        },
        category: "Architecture Diagram",
        width: 1400,
        height: 860,
      },
      overview: {
        en: "The pipeline is split into two workflows. The CI workflow validates and packages every change; the deployment workflow only runs after a successful CI run triggered by a push to main, and delivers the exact image that CI built.",
        fr: "Le pipeline est découpé en deux workflows. Le workflow de CI valide et package chaque modification ; le workflow de déploiement ne s'exécute qu'après une CI réussie déclenchée par un push sur main, et livre exactement l'image construite par la CI.",
      },
      components: [
        {
          name: { en: "GitHub repository", fr: "Dépôt GitHub" },
          description: {
            en: "Source code, Dockerfile, Compose files and workflow definitions — the single source of truth.",
            fr: "Code source, Dockerfile, fichiers Compose et définitions des workflows : la source de vérité unique.",
          },
        },
        {
          name: { en: "CI workflow (ci.yml)", fr: "Workflow de CI (ci.yml)" },
          description: {
            en: "Lint and test jobs run in parallel; SonarQube analysis consumes the test reports; the Docker job builds, smoke-tests and pushes the image.",
            fr: "Les jobs de lint et de tests tournent en parallèle ; l'analyse SonarQube exploite les rapports de tests ; le job Docker construit, teste et publie l'image.",
          },
        },
        {
          name: { en: "GitHub Container Registry", fr: "GitHub Container Registry" },
          description: {
            en: "Stores immutable images tagged with the full commit SHA, plus latest for main.",
            fr: "Stocke des images immuables taguées avec le SHA complet du commit, plus latest pour main.",
          },
        },
        {
          name: { en: "Deployment workflow (deploy.yml)", fr: "Workflow de déploiement (deploy.yml)" },
          description: {
            en: "Copies the production Compose file and deploy script to the server over SSH and runs the rollout.",
            fr: "Copie le fichier Compose de production et le script de déploiement sur le serveur via SSH, puis lance le déploiement.",
          },
        },
        {
          name: { en: "Linux server", fr: "Serveur Linux" },
          description: {
            en: "Runs the API and PostgreSQL with Docker Compose. The API binds to localhost for a reverse proxy; PostgreSQL is not published.",
            fr: "Exécute l'API et PostgreSQL avec Docker Compose. L'API écoute sur localhost derrière un reverse proxy ; PostgreSQL n'est pas exposé.",
          },
        },
      ],
      dataFlow: {
        en: [
          "A push or pull request triggers the CI workflow on GitHub Actions.",
          "Ruff and Pytest run in parallel; Pytest uses a PostgreSQL service container and verifies that migrations apply and roll back.",
          "Coverage and JUnit reports are uploaded as artifacts and analyzed by SonarQube Cloud, which must pass its quality gate.",
          "The Docker image is built once, started against PostgreSQL and probed on /health/ready before anything is published.",
          "On main, the image is pushed to GHCR with the commit SHA as its tag.",
          "The deployment workflow connects to the server over SSH, pulls that tag and restarts the stack with Docker Compose.",
          "deploy.sh polls the readiness endpoint; on failure it restores the previously deployed tag.",
        ],
        fr: [
          "Un push ou une pull request déclenche le workflow de CI sur GitHub Actions.",
          "Ruff et Pytest s'exécutent en parallèle ; Pytest utilise un conteneur PostgreSQL et vérifie que les migrations s'appliquent et s'annulent.",
          "Les rapports de couverture et JUnit sont publiés comme artefacts puis analysés par SonarQube Cloud, dont le quality gate doit passer.",
          "L'image Docker est construite une seule fois, démarrée contre PostgreSQL et testée sur /health/ready avant toute publication.",
          "Sur main, l'image est poussée sur GHCR avec le SHA du commit comme tag.",
          "Le workflow de déploiement se connecte au serveur via SSH, récupère ce tag et redémarre la stack avec Docker Compose.",
          "deploy.sh interroge l'endpoint de disponibilité ; en cas d'échec, il restaure le tag précédemment déployé.",
        ],
      },
    },

    screenshots: [
      {
        src: "/projects/devops-cicd-platform/screenshots/ci-pipeline.webp",
        alt: {
          en: "GitHub Actions run showing the Tests, Lint, SonarQube and Docker jobs all successful",
          fr: "Exécution GitHub Actions montrant les jobs Tests, Lint, SonarQube et Docker tous réussis",
        },
        caption: {
          en: "CI run on main: tests, lint, SonarQube analysis and the Docker build/smoke-test/push job all green",
          fr: "Exécution de la CI sur main : tests, lint, analyse SonarQube et job Docker build/smoke test/push, tous au vert",
        },
        category: "CI/CD Pipeline",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/devops-cicd-platform/screenshots/api-docs.webp",
        alt: {
          en: "Swagger UI of TaskFlow API listing health, projects and tasks endpoints",
          fr: "Swagger UI de TaskFlow API listant les endpoints health, projects et tasks",
        },
        caption: {
          en: "OpenAPI documentation generated by FastAPI for the TaskFlow API",
          fr: "Documentation OpenAPI générée par FastAPI pour TaskFlow API",
        },
        category: "Application Interface",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/devops-cicd-platform/screenshots/repository.webp",
        alt: {
          en: "Public GitHub repository of the DevOps CI/CD Platform",
          fr: "Dépôt GitHub public de la plateforme DevOps CI/CD",
        },
        caption: {
          en: "Public GitHub repository with the application, workflows and infrastructure files",
          fr: "Dépôt GitHub public contenant l'application, les workflows et les fichiers d'infrastructure",
        },
        category: "Source Code",
        width: 1600,
        height: 900,
      },
    ],

    implementation: {
      backend: {
        summary: {
          en: "FastAPI application created through an app factory, with SQLAlchemy 2 ORM models, Pydantic schemas and routers for health, projects and tasks.",
          fr: "Application FastAPI créée via une app factory, avec des modèles ORM SQLAlchemy 2, des schémas Pydantic et des routeurs pour health, projects et tasks.",
        },
        points: {
          en: [
            "Settings loaded from environment variables with pydantic-settings; DATABASE_URL is required and has no default.",
            "Liveness (/health) and readiness (/health/ready, returns 503 when the database is unreachable) endpoints.",
            "Project statistics computed in SQL: tasks per status, overdue tasks and completion rate.",
          ],
          fr: [
            "Configuration lue depuis les variables d'environnement avec pydantic-settings ; DATABASE_URL est obligatoire et n'a pas de valeur par défaut.",
            "Endpoints liveness (/health) et readiness (/health/ready, qui renvoie 503 si la base est injoignable).",
            "Statistiques de projet calculées en SQL : tâches par statut, tâches en retard et taux de complétion.",
          ],
        },
      },
      database: {
        summary: {
          en: "PostgreSQL schema managed with Alembic migrations, applied automatically when the container starts.",
          fr: "Schéma PostgreSQL géré par des migrations Alembic, appliquées automatiquement au démarrage du conteneur.",
        },
        points: {
          en: [
            "Projects and tasks with a cascading foreign key and indexes on project and status.",
            "Native PostgreSQL enum types for task status and priority.",
            "CI checks that migrations upgrade, downgrade and upgrade again cleanly.",
          ],
          fr: [
            "Projets et tâches liés par une clé étrangère en cascade, avec des index sur le projet et le statut.",
            "Types enum PostgreSQL natifs pour le statut et la priorité des tâches.",
            "La CI vérifie que les migrations montent, descendent et remontent sans erreur.",
          ],
        },
      },
      testing: {
        summary: {
          en: "Pytest suite that runs against a real PostgreSQL database rather than an in-memory substitute.",
          fr: "Suite Pytest exécutée sur une vraie base PostgreSQL plutôt que sur un substitut en mémoire.",
        },
        points: {
          en: [
            "21 tests covering CRUD, validation, filtering, pagination, conflicts, cascades, statistics and health checks.",
            "Each test runs on a truncated database for isolation.",
            "Coverage and JUnit XML reports published as CI artifacts and consumed by SonarQube.",
          ],
          fr: [
            "21 tests couvrant le CRUD, la validation, les filtres, la pagination, les conflits, les cascades, les statistiques et les health checks.",
            "Chaque test s'exécute sur une base vidée pour garantir l'isolation.",
            "Rapports de couverture et JUnit XML publiés comme artefacts de CI et exploités par SonarQube.",
          ],
        },
      },
      security: {
        summary: {
          en: "Security issues raised by the first SonarQube scan were fixed at the root.",
          fr: "Les problèmes de sécurité relevés par la première analyse SonarQube ont été corrigés à la source.",
        },
        points: {
          en: [
            "No credentials in the codebase: CI uses a throwaway PostgreSQL with trust auth, the app requires DATABASE_URL.",
            "All GitHub Actions pinned to full commit SHAs.",
            "Python dependencies hash-locked with pip-tools and installed with --require-hashes from wheels only.",
            "The deployment workflow ignores runs that do not come from a push to this repository.",
            "Container runs as a non-root user; PostgreSQL is not exposed on the server.",
          ],
          fr: [
            "Aucun identifiant dans le code : la CI utilise un PostgreSQL jetable en authentification trust, l'application exige DATABASE_URL.",
            "Toutes les GitHub Actions sont figées sur le SHA complet de leur commit.",
            "Dépendances Python verrouillées par empreinte avec pip-tools et installées avec --require-hashes, uniquement depuis des wheels.",
            "Le workflow de déploiement ignore les exécutions qui ne proviennent pas d'un push sur ce dépôt.",
            "Le conteneur tourne avec un utilisateur non-root ; PostgreSQL n'est pas exposé sur le serveur.",
          ],
        },
      },
      deployment: {
        summary: {
          en: "The deployment workflow and server script are implemented. The project has not been deployed to a public server yet, so no live demo is available.",
          fr: "Le workflow de déploiement et le script serveur sont implémentés. Le projet n'a pas encore été déployé sur un serveur public : aucune démo en ligne n'est donc disponible.",
        },
        points: {
          en: [
            "deploy.yml runs after a successful CI on main, or manually with a chosen image tag.",
            "deploy.sh pulls the image, restarts the stack, polls /health/ready and rolls back on failure.",
            "Deployment is skipped with a notice while SSH secrets are not configured.",
          ],
          fr: [
            "deploy.yml s'exécute après une CI réussie sur main, ou manuellement avec le tag d'image de son choix.",
            "deploy.sh récupère l'image, redémarre la stack, interroge /health/ready et revient en arrière en cas d'échec.",
            "Le déploiement est ignoré, avec un avertissement, tant que les secrets SSH ne sont pas configurés.",
          ],
        },
      },
    },

    challenges: [
      {
        challenge: {
          en: "The first SonarQube scan reported 18 security issues: hardcoded database credentials, actions referenced by mutable tags, unlocked dependencies and a deployment workflow that could check out fork code.",
          fr: "La première analyse SonarQube a relevé 18 problèmes de sécurité : identifiants de base de données en dur, actions référencées par des tags modifiables, dépendances non verrouillées et un workflow de déploiement capable de récupérer du code issu d'un fork.",
        },
        solution: {
          en: "Removed every credential from the code, pinned actions to commit SHAs, introduced hash-locked requirements installed from wheels only, and restricted deployment to pushes on this repository. The next analysis reported zero open issues.",
          fr: "Suppression de tous les identifiants du code, actions figées par SHA de commit, dépendances verrouillées par empreinte et installées uniquement depuis des wheels, déploiement limité aux push sur ce dépôt. L'analyse suivante n'a relevé aucun problème.",
        },
      },
      {
        challenge: {
          en: "Alembic's autogenerated migration did not drop the PostgreSQL enum types on downgrade.",
          fr: "La migration générée par Alembic ne supprimait pas les types enum PostgreSQL lors d'un retour arrière.",
        },
        solution: {
          en: "Added explicit enum drops to the downgrade and made the CI run an upgrade → downgrade → upgrade round-trip on every push.",
          fr: "Ajout de la suppression explicite des enums dans le downgrade, et vérification aller-retour montée → descente → montée par la CI à chaque push.",
        },
      },
      {
        challenge: {
          en: "The pip flag --only-binary :all: broke the workflow file, because an unquoted colon followed by a space is invalid YAML.",
          fr: "L'option pip --only-binary :all: a cassé le fichier de workflow, car deux-points suivis d'une espace sans guillemets forment un YAML invalide.",
        },
        solution: {
          en: "Quoted the value and validated workflow YAML before pushing.",
          fr: "Mise entre guillemets de la valeur et validation du YAML des workflows avant chaque push.",
        },
      },
    ],

    results: {
      en: [
        "SonarQube Cloud quality gate passed on main.",
        "98.1% line coverage reported by SonarQube Cloud, with 21 automated tests.",
        "0 bugs, 0 vulnerabilities and 0 code smells; A rating for security, reliability and maintainability.",
        "All four CI jobs green; the image is published to GHCR on every push to main.",
      ],
      fr: [
        "Quality gate SonarQube Cloud validé sur main.",
        "98,1 % de couverture de lignes mesurée par SonarQube Cloud, avec 21 tests automatisés.",
        "0 bug, 0 vulnérabilité et 0 code smell ; note A en sécurité, fiabilité et maintenabilité.",
        "Les quatre jobs de CI au vert ; l'image est publiée sur GHCR à chaque push sur main.",
      ],
    },
    lessonsLearned: {
      en: [
        "Testing against the production database engine catches issues an in-memory database hides, such as enum types and migrations.",
        "Static analysis is most useful early: the first scan surfaced supply-chain risks that are cheap to fix before deployment exists.",
        "Separating CI and deployment into two workflows keeps deployment limited to images that already passed every check.",
      ],
      fr: [
        "Tester avec le moteur de base de production révèle des problèmes qu'une base en mémoire masque, comme les types enum et les migrations.",
        "L'analyse statique est la plus utile tôt : la première analyse a révélé des risques de supply chain peu coûteux à corriger avant tout déploiement.",
        "Séparer CI et déploiement en deux workflows garantit que seules des images ayant passé tous les contrôles sont déployées.",
      ],
    },
    futureImprovements: {
      en: [
        "Provision a Linux server and enable the deployment workflow (currently skipped because no server is configured).",
        "Put Caddy or Nginx in front of the API for HTTPS.",
        "Build multi-architecture images (amd64 and arm64).",
        "Automate dependency updates with Dependabot or Renovate.",
        "Add authentication to the API.",
      ],
      fr: [
        "Provisionner un serveur Linux et activer le workflow de déploiement (actuellement ignoré faute de serveur configuré).",
        "Placer Caddy ou Nginx devant l'API pour le HTTPS.",
        "Construire des images multi-architectures (amd64 et arm64).",
        "Automatiser la mise à jour des dépendances avec Dependabot ou Renovate.",
        "Ajouter l'authentification à l'API.",
      ],
    },
    documentation: [
      {
        title: { en: "README", fr: "README" },
        type: "Technical Documentation",
        url: "https://github.com/ibrahim1mahdhi/devops-cicd-platform#readme",
        description: {
          en: "Architecture, pipeline stages, endpoints, secrets and server setup.",
          fr: "Architecture, étapes du pipeline, endpoints, secrets et configuration du serveur.",
        },
      },
      {
        title: { en: "Run locally", fr: "Lancer en local" },
        type: "Installation Guide",
        url: "https://github.com/ibrahim1mahdhi/devops-cicd-platform#run-locally",
        description: {
          en: "Start the stack with Docker Compose and run the test suite.",
          fr: "Démarrer la stack avec Docker Compose et lancer les tests.",
        },
      },
      {
        title: { en: "Workflow definitions", fr: "Définition des workflows" },
        type: "Source Code",
        url: "https://github.com/ibrahim1mahdhi/devops-cicd-platform/tree/main/.github/workflows",
        description: { en: "ci.yml and deploy.yml.", fr: "ci.yml et deploy.yml." },
      },
      {
        title: { en: "SonarQube Cloud report", fr: "Rapport SonarQube Cloud" },
        type: "Quality Report",
        url: "https://sonarcloud.io/summary/overall?id=ibrahim1mahdhi_devops-cicd-platform",
        description: {
          en: "Public quality gate, coverage and issue history.",
          fr: "Quality gate, couverture et historique des problèmes, en accès public.",
        },
      },
    ],

    githubUrl: "https://github.com/ibrahim1mahdhi/devops-cicd-platform",
    demoUrl: "",
    coverImage: {
      src: "/projects/devops-cicd-platform/cover.webp",
      alt: {
        en: "GitHub Actions CI graph with all jobs successful",
        fr: "Graphe de CI GitHub Actions avec tous les jobs réussis",
      },
      width: 1280,
      height: 720,
    },
  },
  {
    id: "infrastructure-monitoring",
    slug: "infrastructure-monitoring",
    title: { en: "Infrastructure Monitoring & Logging", fr: "Supervision & journalisation d'infrastructure" },
    subtitle: {
      en: "Observability stack for servers, containers and applications",
      fr: "Stack d'observabilité pour serveurs, conteneurs et applications",
    },
    category: "devops",
    status: "planned",
    featured: false,
    shortDescription: {
      en: "Docker-based observability stack for server and application metrics, logs and alerts.",
      fr: "Stack d'observabilité sous Docker pour les métriques, les logs et les alertes des serveurs et applications.",
    },
    fullDescription: {
      en: "A Docker infrastructure that monitors server and application performance: metrics collection with Prometheus and Node Exporter, centralized logs with Loki, Grafana dashboards and Alertmanager notifications.",
      fr: "Une infrastructure Docker qui supervise les performances des serveurs et des applications : collecte de métriques avec Prometheus et Node Exporter, logs centralisés avec Loki, tableaux de bord Grafana et notifications Alertmanager.",
    },
    features: [
      { icon: "monitor", title: { en: "CPU, RAM and disk monitoring", fr: "Supervision CPU, RAM et disque" } },
      { icon: "container", title: { en: "Docker container monitoring", fr: "Supervision des conteneurs Docker" } },
      { icon: "chart", title: { en: "Performance dashboards", fr: "Tableaux de bord de performance" } },
      { icon: "document", title: { en: "Centralized logs", fr: "Logs centralisés" } },
      { icon: "alert", title: { en: "Threshold-based alerting", fr: "Alertes sur seuils" } },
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
    title: {
      en: "Network Security Monitoring & Intrusion Detection System",
      fr: "Surveillance réseau & système de détection d'intrusion",
    },
    subtitle: {
      en: "A small SOC-style platform for a virtual network lab",
      fr: "Une petite plateforme de type SOC pour un laboratoire réseau virtuel",
    },
    category: "cybersecurity",
    status: "planned",
    featured: false,
    shortDescription: {
      en: "Traffic analysis and intrusion detection in a virtual lab, with a security alerts dashboard.",
      fr: "Analyse de trafic et détection d'intrusion dans un laboratoire virtuel, avec un tableau de bord des alertes.",
    },
    fullDescription: {
      en: "A network monitoring system running in a virtual lab: traffic capture and analysis with Wireshark, IDS alerts with Suricata, Python event processing, storage and visualization in Elasticsearch / Kibana, and security reporting.",
      fr: "Un système de surveillance réseau dans un laboratoire virtuel : capture et analyse du trafic avec Wireshark, alertes IDS avec Suricata, traitement des événements en Python, stockage et visualisation dans Elasticsearch / Kibana, et rapports de sécurité.",
    },
    features: [
      { icon: "search", title: { en: "Traffic capture and analysis", fr: "Capture et analyse du trafic" } },
      { icon: "shield", title: { en: "Port scan and anomaly detection", fr: "Détection de scans de ports et d'anomalies" } },
      { icon: "alert", title: { en: "Failed authentication monitoring", fr: "Surveillance des échecs d'authentification" } },
      { icon: "chart", title: { en: "Alerts dashboard and reports", fr: "Tableau de bord des alertes et rapports" } },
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
    title: {
      en: "ProcureFlow — Advanced Procurement Management",
      fr: "ProcureFlow — Gestion avancée des achats",
    },
    subtitle: { en: "End-to-end purchasing workflow on Odoo 19", fr: "Processus d'achat complet sur Odoo 19" },
    category: "odoo",
    status: "planned",
    featured: false,
    shortDescription: {
      en: "Purchase requests, multi-level approvals and departmental budgets on Odoo 19.",
      fr: "Demandes d'achat, validation multiniveau et budgets par département sur Odoo 19.",
    },
    fullDescription: {
      en: "A procurement management system built on Odoo 19 covering purchase requests, approval rules based on amount thresholds, departmental budgets, vendor quotation comparison, automatic purchase order generation and receipt tracking.",
      fr: "Un système de gestion des achats sur Odoo 19 : demandes d'achat, règles de validation selon des seuils de montant, budgets par département, comparaison des offres fournisseurs, génération automatique des bons de commande et suivi des réceptions.",
    },
    features: [
      { icon: "workflow", title: { en: "Multi-level approval workflow", fr: "Circuit de validation multiniveau" } },
      { icon: "chart", title: { en: "Departmental budgets and overrun alerts", fr: "Budgets par département et alertes de dépassement" } },
      { icon: "search", title: { en: "Vendor offer comparison", fr: "Comparaison des offres fournisseurs" } },
      { icon: "document", title: { en: "Automatic purchase orders", fr: "Bons de commande automatiques" } },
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
    title: {
      en: "SmartManufacturing — Production Management",
      fr: "SmartManufacturing — Gestion de production",
    },
    subtitle: {
      en: "Production planning and tracking on Odoo MRP",
      fr: "Planification et suivi de la production sur Odoo MRP",
    },
    category: "odoo",
    status: "planned",
    featured: false,
    shortDescription: {
      en: "Bills of materials, manufacturing orders, quality control and real production cost on Odoo 19.",
      fr: "Nomenclatures, ordres de fabrication, contrôle qualité et coût réel de production sur Odoo 19.",
    },
    fullDescription: {
      en: "An Odoo 19 solution for industrial production: bills of materials, manufacturing orders, work centers, raw material consumption, scrap, quality checks, real production cost and stock shortage alerts.",
      fr: "Une solution Odoo 19 pour la production industrielle : nomenclatures, ordres de fabrication, postes de travail, consommation des matières premières, rebuts, contrôles qualité, coût réel de production et alertes de rupture de stock.",
    },
    features: [
      { icon: "workflow", title: { en: "Manufacturing orders and planning", fr: "Ordres de fabrication et planification" } },
      { icon: "quality", title: { en: "Quality control", fr: "Contrôle qualité" } },
      { icon: "chart", title: { en: "Production cost tracking", fr: "Suivi des coûts de production" } },
      { icon: "alert", title: { en: "Stock shortage alerts", fr: "Alertes de rupture de stock" } },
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
    title: { en: "HRFlow — Human Resources Management", fr: "HRFlow — Gestion des ressources humaines" },
    subtitle: {
      en: "Attendance, time off and appraisals on Odoo 19",
      fr: "Présences, congés et évaluations sur Odoo 19",
    },
    category: "odoo",
    status: "planned",
    featured: false,
    shortDescription: {
      en: "HR system on Odoo 19 covering attendance, time off, overtime and appraisals.",
      fr: "Système RH sur Odoo 19 : présences, congés, heures supplémentaires et évaluations.",
    },
    fullDescription: {
      en: "An Odoo 19 human resources system: employees and departments, contracts, attendance, leave requests with hierarchical approval, overtime, appraisals, HR dashboard and PDF reports.",
      fr: "Un système de ressources humaines sur Odoo 19 : employés et départements, contrats, présences, demandes de congés avec validation hiérarchique, heures supplémentaires, évaluations, tableau de bord RH et rapports PDF.",
    },
    features: [
      { icon: "users", title: { en: "Employees, departments and contracts", fr: "Employés, départements et contrats" } },
      { icon: "workflow", title: { en: "Leave approval workflow", fr: "Circuit de validation des congés" } },
      { icon: "chart", title: { en: "HR dashboard", fr: "Tableau de bord RH" } },
      { icon: "document", title: { en: "PDF reports", fr: "Rapports PDF" } },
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
    title: { en: "HelpDesk Pro — Support & SLA Management", fr: "HelpDesk Pro — Support client & gestion des SLA" },
    subtitle: {
      en: "Customer support ticketing with SLA tracking on Odoo 19",
      fr: "Gestion des tickets de support avec suivi des SLA sur Odoo 19",
    },
    category: "odoo",
    status: "planned",
    featured: false,
    shortDescription: {
      en: "Ticketing, automatic assignment, SLA escalation and a customer portal on Odoo 19.",
      fr: "Tickets, affectation automatique, escalade des SLA et portail client sur Odoo 19.",
    },
    fullDescription: {
      en: "A customer support system on Odoo 19: ticket creation, automatic technician assignment, priorities and categories, SLA management with escalation, automatic notifications, a customer portal, statistics and PDF reports.",
      fr: "Un système de support client sur Odoo 19 : création de tickets, affectation automatique aux techniciens, priorités et catégories, gestion des SLA avec escalade, notifications automatiques, portail client, statistiques et rapports PDF.",
    },
    features: [
      { icon: "users", title: { en: "Automatic technician assignment", fr: "Affectation automatique des techniciens" } },
      { icon: "alert", title: { en: "SLA tracking and escalation", fr: "Suivi des SLA et escalade" } },
      { icon: "api", title: { en: "Customer portal", fr: "Portail client" } },
      { icon: "chart", title: { en: "Ticket statistics", fr: "Statistiques des tickets" } },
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
    title: {
      en: "Sales Forecasting & Customer Analytics",
      fr: "Prévision des ventes & analyse clients",
    },
    subtitle: {
      en: "Sales prediction and customer segmentation",
      fr: "Prédiction des ventes et segmentation de la clientèle",
    },
    category: "data-science",
    status: "planned",
    featured: false,
    shortDescription: {
      en: "Sales forecasting and customer segmentation with an interactive Streamlit dashboard.",
      fr: "Prévision des ventes et segmentation des clients avec un tableau de bord Streamlit interactif.",
    },
    fullDescription: {
      en: "A data science project that forecasts future sales from historical data and segments customers: data cleaning, exploratory analysis, regression and tree-based models, time-series forecasting, K-Means segmentation and an interactive dashboard.",
      fr: "Un projet de data science qui prévoit les ventes futures à partir de l'historique et segmente les clients : nettoyage des données, analyse exploratoire, modèles de régression et à base d'arbres, prévision de séries temporelles, segmentation K-Means et tableau de bord interactif.",
    },
    features: [
      { icon: "chart", title: { en: "Exploratory data analysis", fr: "Analyse exploratoire des données" } },
      { icon: "users", title: { en: "Customer segmentation", fr: "Segmentation des clients" } },
      { icon: "monitor", title: { en: "Sales forecasting", fr: "Prévision des ventes" } },
      { icon: "api", title: { en: "Interactive dashboard", fr: "Tableau de bord interactif" } },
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

/** Display order of the catalogue filters. Labels come from the dictionary (categories.*). */
export const categoryOrder: ProjectCategory[] = ["odoo", "devops", "cybersecurity", "data-science"];

export const developmentAreas: DevelopmentAreaSource[] = [
  {
    category: "odoo",
    title: { en: "Odoo Development", fr: "Développement Odoo" },
    description: {
      en: "Business modules for procurement, manufacturing, HR and customer support on Odoo 19.",
      fr: "Modules métier pour les achats, la production, les RH et le support client sur Odoo 19.",
    },
    icon: Boxes,
    focus: ["Python ORM", "OWL", "QWeb", "PostgreSQL"],
  },
  {
    category: "devops",
    title: { en: "DevOps & Cloud", fr: "DevOps & Cloud" },
    description: {
      en: "Automated delivery pipelines, containerized services and infrastructure observability.",
      fr: "Pipelines de livraison automatisés, services conteneurisés et observabilité de l'infrastructure.",
    },
    icon: Cloud,
    focus: ["Docker", "GitHub Actions", "Prometheus", "Grafana"],
  },
  {
    category: "cybersecurity",
    title: { en: "Cybersecurity", fr: "Cybersécurité" },
    description: {
      en: "Network traffic analysis and intrusion detection in a virtual security lab.",
      fr: "Analyse du trafic réseau et détection d'intrusion dans un laboratoire de sécurité virtuel.",
    },
    icon: ShieldCheck,
    focus: ["Suricata", "Wireshark", "Elasticsearch", "Kibana"],
  },
  {
    category: "data-science",
    title: { en: "Data Science", fr: "Data Science" },
    description: {
      en: "Forecasting and customer analytics that turn historical data into business decisions.",
      fr: "Prévisions et analyses clients qui transforment l'historique des données en décisions métier.",
    },
    icon: BarChart3,
    focus: ["Pandas", "Scikit-learn", "Time series", "Streamlit"],
  },
];
