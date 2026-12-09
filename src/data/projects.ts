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
    subtitle: {
      en: "Purchase requests, multi-level approvals, departmental budgets and vendor offer comparison on Odoo 19",
      fr: "Demandes d'achat, validation multiniveau, budgets par département et comparaison des offres fournisseurs sur Odoo 19",
    },
    category: "odoo",
    status: "published",
    featured: true,
    startDate: "2026-12",
    endDate: "2026-12",

    shortDescription: {
      en: "An Odoo 19 module that takes a purchase from the employee's request to the vendor receipt: amount-based approvals, budget control, multi-vendor RFQs and an OWL dashboard.",
      fr: "Un module Odoo 19 qui mène un achat de la demande de l'employé jusqu'à la réception fournisseur : validations selon le montant, contrôle budgétaire, appels d'offres multi-fournisseurs et tableau de bord OWL.",
    },
    fullDescription: {
      en: "ProcureFlow adds a complete purchase request process on top of Odoo Purchase. Employees create requests for their department; the department manager approves them, and a director also approves above a configurable amount or when the budget is exceeded. Approved requests are sent to several vendors as RFQs, offers are compared side by side and selecting one confirms it and cancels the others. Budget consumption follows the request from its estimate to the confirmed order amount, receipts are reflected back on the request, and a dashboard gives buyers and managers a live view of spend, approvals and budgets.",
      fr: "ProcureFlow ajoute un processus complet de demande d'achat au-dessus d'Odoo Achats. Les employés créent des demandes pour leur département ; le responsable du département les valide, et un directeur valide en plus au-delà d'un montant configurable ou en cas de dépassement de budget. Les demandes approuvées sont envoyées à plusieurs fournisseurs sous forme d'appels d'offres, les offres sont comparées côte à côte, et la sélection de l'une la confirme et annule les autres. La consommation du budget suit la demande, de son estimation jusqu'au montant de la commande confirmée, les réceptions remontent sur la demande, et un tableau de bord donne aux acheteurs et aux responsables une vue en temps réel des dépenses, des validations et des budgets.",
    },
    problemStatement: {
      en: "In many companies, purchase requests travel by email or spreadsheet: approvals are not traceable, budgets are checked after the money is committed, and buyers re-type requests into purchase orders without comparing vendors.",
      fr: "Dans beaucoup d'entreprises, les demandes d'achat circulent par e-mail ou tableur : les validations ne sont pas traçables, les budgets sont vérifiés après l'engagement de la dépense, et les acheteurs ressaisissent les demandes en bons de commande sans comparer les fournisseurs.",
    },
    solution: {
      en: "Model the request as an Odoo document with its own workflow, security and audit trail, connected to the standard Purchase and Inventory apps so that approvals, budget checks, RFQs and receipts happen in one place.",
      fr: "Modéliser la demande comme un document Odoo avec son propre workflow, sa sécurité et sa traçabilité, relié aux applications standard Achats et Inventaire, afin que validations, contrôles budgétaires, appels d'offres et réceptions se déroulent au même endroit.",
    },
    objectives: {
      en: [
        "Route every request to the right approver according to its amount and budget situation.",
        "Block or escalate requests that exceed the department budget, depending on company policy.",
        "Turn approved requests into RFQs for several vendors and compare offers before ordering.",
        "Prevent purchase orders from being confirmed for requests that are not approved.",
        "Give managers a clear view of spend, approvals and budget usage.",
      ],
      fr: [
        "Orienter chaque demande vers le bon valideur selon son montant et la situation budgétaire.",
        "Bloquer ou faire remonter les demandes qui dépassent le budget du département, selon la politique de l'entreprise.",
        "Transformer les demandes approuvées en appels d'offres à plusieurs fournisseurs et comparer les offres avant de commander.",
        "Empêcher la confirmation d'un bon de commande pour une demande non approuvée.",
        "Donner aux responsables une vision claire des dépenses, des validations et de l'utilisation des budgets.",
      ],
    },
    targetUsers: {
      en: ["Employees requesting goods for their department", "Department managers and directors approving spend", "Buyers sourcing and ordering from vendors"],
      fr: ["Employés qui demandent des achats pour leur département", "Responsables de département et directeurs qui valident les dépenses", "Acheteurs qui consultent les fournisseurs et passent les commandes"],
    },
    businessValue: {
      en: [
        "Every request has a complete approval history: who approved, when, with which feedback.",
        "Budget overruns are visible before ordering, not at month end.",
        "Competing offers are kept side by side, so the selected price can be justified.",
      ],
      fr: [
        "Chaque demande dispose d'un historique de validation complet : qui a validé, quand et avec quel commentaire.",
        "Les dépassements de budget sont visibles avant la commande, et non en fin de mois.",
        "Les offres concurrentes restent comparables côte à côte, ce qui permet de justifier le prix retenu.",
      ],
    },

    features: [
      {
        icon: "workflow",
        title: { en: "Multi-level approval", fr: "Validation multiniveau" },
        description: {
          en: "Department manager, then director above a configurable threshold or on budget exception; activities scheduled for the right approver, rejection with a mandatory reason.",
          fr: "Responsable du département, puis directeur au-delà d'un seuil configurable ou en cas d'exception budgétaire ; activités planifiées pour le bon valideur, refus avec motif obligatoire.",
        },
      },
      {
        icon: "chart",
        title: { en: "Departmental budgets", fr: "Budgets par département" },
        description: {
          en: "Consumed, remaining and usage per period; overrun either blocked or allowed with a justification, and an alert activity at a configurable threshold.",
          fr: "Consommé, restant et taux d'utilisation par période ; dépassement bloqué ou autorisé avec justification, et activité d'alerte à un seuil configurable.",
        },
      },
      {
        icon: "search",
        title: { en: "RFQs and offer comparison", fr: "Appels d'offres et comparaison" },
        description: {
          en: "One RFQ per vendor with prices from the vendor price lists, comparison grouped by vendor, and one-click selection that confirms the offer and cancels the others.",
          fr: "Un appel d'offres par fournisseur avec les prix de ses tarifs, comparaison regroupée par fournisseur et sélection en un clic qui confirme l'offre et annule les autres.",
        },
      },
      {
        icon: "document",
        title: { en: "Purchase and receipt integration", fr: "Intégration achats et réceptions" },
        description: {
          en: "Orders from a request cannot be confirmed until it is approved; partial and full receipts are reflected on the request.",
          fr: "Les commandes issues d'une demande ne peuvent pas être confirmées avant son approbation ; les réceptions partielles et complètes remontent sur la demande.",
        },
      },
      {
        icon: "monitor",
        title: { en: "OWL dashboard", fr: "Tableau de bord OWL" },
        description: {
          en: "Period and department filters, KPIs, spend by department, requests by status, top vendors, budgets and recent requests — every block opens the matching records.",
          fr: "Filtres par période et par département, indicateurs, dépenses par département, demandes par statut, meilleurs fournisseurs, budgets et demandes récentes : chaque bloc ouvre les enregistrements correspondants.",
        },
      },
      {
        icon: "users",
        title: { en: "Native Odoo user experience", fr: "Expérience Odoo native" },
        description: {
          en: "Counter banner on lists and kanban, approval stepper and budget gauge on the form, kanban cards coloured by budget status.",
          fr: "Bandeau de compteurs sur les listes et le kanban, étapes de validation et jauge budgétaire sur la fiche, cartes kanban colorées selon l'état du budget.",
        },
      },
      {
        icon: "shield",
        title: { en: "Security model", fr: "Modèle de sécurité" },
        description: {
          en: "Requester, Approver, Director and Administrator groups, record rules by department and multi-company rules; nobody approves their own request.",
          fr: "Groupes Demandeur, Valideur, Directeur et Administrateur, règles d'accès par département et multi-société ; personne ne valide sa propre demande.",
        },
      },
      {
        icon: "test",
        title: { en: "Automated tests", fr: "Tests automatisés" },
        description: {
          en: "36 Odoo tests covering the workflow, permissions, budgets, purchase integration, receipts and dashboard data.",
          fr: "36 tests Odoo couvrant le workflow, les droits, les budgets, l'intégration achats, les réceptions et les données du tableau de bord.",
        },
      },
    ],

    technologies: {
      languages: ["Python", "JavaScript", "XML", "SCSS"],
      frameworks: ["Odoo 19", "OWL", "QWeb", "Chart.js"],
      databases: ["PostgreSQL"],
      other: ["Odoo Purchase", "Odoo Inventory", "Odoo Employees", "Ruff"],
    },
    tags: ["Odoo 19", "Python", "OWL", "PostgreSQL", "Chart.js"],

    architecture: {
      overview: {
        en: "ProcureFlow is a single Odoo module that depends only on purchase_stock, hr and mail, so it runs on both Community and Enterprise. It adds its own request, line, budget and approval-log models and extends the standard purchase order, receipt, company and settings models.",
        fr: "ProcureFlow est un module Odoo unique qui dépend seulement de purchase_stock, hr et mail : il fonctionne donc sur Community comme sur Enterprise. Il ajoute ses propres modèles de demande, de ligne, de budget et d'historique de validation, et étend les modèles standard de bon de commande, de réception, de société et de paramètres.",
      },
      components: [
        {
          name: { en: "Request and lines", fr: "Demande et lignes" },
          description: {
            en: "procureflow.request with chatter and activities, its workflow states, approval level and budget status; lines with estimated price and suggested vendor.",
            fr: "procureflow.request avec chatter et activités, ses états de workflow, son niveau de validation et son état budgétaire ; lignes avec prix estimé et fournisseur suggéré.",
          },
        },
        {
          name: { en: "Budgets", fr: "Budgets" },
          description: {
            en: "procureflow.budget per department and period, computing consumption from the committed requests, with a daily cron for usage alerts.",
            fr: "procureflow.budget par département et par période, qui calcule la consommation à partir des demandes engagées, avec une tâche planifiée quotidienne pour les alertes.",
          },
        },
        {
          name: { en: "Purchase and Inventory extensions", fr: "Extensions Achats et Inventaire" },
          description: {
            en: "purchase.order blocks confirmation for unapproved requests and handles offer selection; stock.picking updates the request receipt status when a receipt is validated.",
            fr: "purchase.order bloque la confirmation pour les demandes non approuvées et gère la sélection d'offre ; stock.picking met à jour l'état de réception de la demande à la validation.",
          },
        },
        {
          name: { en: "Wizards", fr: "Assistants" },
          description: {
            en: "RFQ wizard creating one quotation per vendor, and a rejection wizard with a mandatory reason.",
            fr: "Assistant d'appel d'offres qui crée un devis par fournisseur, et assistant de refus avec motif obligatoire.",
          },
        },
        {
          name: { en: "OWL front end", fr: "Interface OWL" },
          description: {
            en: "Client action dashboard with Chart.js, custom list and kanban views with a counter banner, and form widgets for the approval stepper and budget gauge.",
            fr: "Tableau de bord en action client avec Chart.js, vues liste et kanban personnalisées avec bandeau de compteurs, et widgets de fiche pour les étapes de validation et la jauge budgétaire.",
          },
        },
      ],
      dataFlow: {
        en: [
          "An employee creates a request; lines are priced from the best vendor price, or the product cost.",
          "On submission, the approval level is computed from the amount, the threshold and the budget, and an activity is scheduled for the approver.",
          "Each approval is logged; above the threshold or on budget exception, the director approves after the manager.",
          "A buyer sends the approved request to several vendors; each RFQ is linked to the request.",
          "Selecting an offer confirms that order and cancels the competing ones; the budget now uses the confirmed amount.",
          "Validating receipts updates the request to partially or fully received.",
        ],
        fr: [
          "Un employé crée une demande ; les lignes sont valorisées au meilleur prix fournisseur, ou au coût du produit.",
          "À la soumission, le niveau de validation est calculé à partir du montant, du seuil et du budget, et une activité est planifiée pour le valideur.",
          "Chaque validation est historisée ; au-delà du seuil ou en cas d'exception budgétaire, le directeur valide après le responsable.",
          "Un acheteur envoie la demande approuvée à plusieurs fournisseurs ; chaque appel d'offres est rattaché à la demande.",
          "La sélection d'une offre confirme la commande et annule les offres concurrentes ; le budget utilise alors le montant confirmé.",
          "La validation des réceptions fait passer la demande en reçue partiellement ou totalement.",
        ],
      },
    },

    screenshots: [
      {
        src: "/projects/procureflow/screenshots/dashboard.webp",
        alt: {
          en: "ProcureFlow dashboard with KPIs, spend by department, requests by status, top vendors, budgets and recent requests",
          fr: "Tableau de bord ProcureFlow avec indicateurs, dépenses par département, demandes par statut, meilleurs fournisseurs, budgets et demandes récentes",
        },
        caption: {
          en: "Dashboard with period and department filters (demo data)",
          fr: "Tableau de bord avec filtres par période et par département (données de démonstration)",
        },
        category: "Application Interface",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/procureflow/screenshots/request-form.webp",
        alt: {
          en: "Purchase request form with the approval stepper, the budget gauge and the Over Budget ribbon",
          fr: "Fiche de demande d'achat avec les étapes de validation, la jauge budgétaire et le bandeau Hors budget",
        },
        caption: {
          en: "Request form: approval steps with approver and date, and budget usage including this request",
          fr: "Fiche de demande : étapes de validation avec valideur et date, et utilisation du budget incluant cette demande",
        },
        category: "Application Interface",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/procureflow/screenshots/requests-list.webp",
        alt: {
          en: "List of purchase requests with a counter banner for my requests and requests to approve",
          fr: "Liste des demandes d'achat avec un bandeau de compteurs pour mes demandes et les demandes à valider",
        },
        caption: {
          en: "Request list with counters; each tile applies the matching filter",
          fr: "Liste des demandes avec compteurs ; chaque tuile applique le filtre correspondant",
        },
        category: "Application Interface",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/procureflow/screenshots/requests-kanban.webp",
        alt: {
          en: "Kanban of purchase requests by status, with over-budget cards highlighted in red",
          fr: "Kanban des demandes d'achat par statut, avec les cartes hors budget signalées en rouge",
        },
        caption: {
          en: "Kanban by status with budget badges and deadlines",
          fr: "Kanban par statut avec badges budgétaires et échéances",
        },
        category: "Application Interface",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/procureflow/screenshots/budgets.webp",
        alt: {
          en: "Kanban of departmental budgets showing usage percentage, consumed, remaining and budget amounts",
          fr: "Kanban des budgets par département avec taux d'utilisation, consommé, restant et montant du budget",
        },
        caption: {
          en: "Departmental budgets with usage bars",
          fr: "Budgets par département avec barres d'utilisation",
        },
        category: "Application Interface",
        width: 1600,
        height: 900,
      },
    ],

    implementation: {
      backend: {
        summary: {
          en: "Python business logic in Odoo models, written against the Odoo 19 API.",
          fr: "Logique métier en Python dans des modèles Odoo, écrite pour l'API d'Odoo 19.",
        },
        points: {
          en: [
            "Workflow methods for submit, approve, reject, cancel and reset, with an approval log per decision.",
            "Purchase order confirmation guarded through Odoo 19's confirmation hook.",
            "Dashboard data computed server-side in one call, scoped by period and department.",
          ],
          fr: [
            "Méthodes de workflow pour soumettre, valider, refuser, annuler et réinitialiser, avec un historique par décision.",
            "Confirmation des bons de commande contrôlée via le hook de confirmation d'Odoo 19.",
            "Données du tableau de bord calculées côté serveur en un seul appel, filtrées par période et par département.",
          ],
        },
      },
      frontend: {
        summary: {
          en: "OWL components registered in Odoo's standard registries, so they behave like native views.",
          fr: "Composants OWL enregistrés dans les registres standard d'Odoo, pour se comporter comme des vues natives.",
        },
        points: {
          en: [
            "Client action dashboard using Odoo's Chart.js bundle, colour palette and currency formatting.",
            "List and kanban views extended with a counter banner that drives the search filters.",
            "Form widgets for the approval stepper and the budget gauge.",
          ],
          fr: [
            "Tableau de bord en action client utilisant le bundle Chart.js, la palette de couleurs et le formatage monétaire d'Odoo.",
            "Vues liste et kanban étendues avec un bandeau de compteurs qui pilote les filtres de recherche.",
            "Widgets de fiche pour les étapes de validation et la jauge budgétaire.",
          ],
        },
      },
      security: {
        summary: {
          en: "Access is defined by groups and record rules, not by hiding buttons.",
          fr: "Les accès sont définis par des groupes et des règles d'enregistrement, pas en masquant des boutons.",
        },
        points: {
          en: [
            "Requesters see their own requests, managers those of the departments they manage, directors and buyers all of them.",
            "Multi-company record rules on requests and budgets.",
            "Lines are locked after submission; only draft or cancelled requests can be deleted.",
          ],
          fr: [
            "Les demandeurs voient leurs demandes, les responsables celles des départements qu'ils gèrent, les directeurs et acheteurs toutes.",
            "Règles multi-société sur les demandes et les budgets.",
            "Les lignes sont verrouillées après soumission ; seules les demandes en brouillon ou annulées peuvent être supprimées.",
          ],
        },
      },
      testing: {
        summary: {
          en: "36 Odoo tests run with the module's test tag.",
          fr: "36 tests Odoo exécutés avec le tag de test du module.",
        },
        points: {
          en: [
            "Workflow and approval routing, including self-approval and department without manager.",
            "Budget policies, alerts and consumption, purchase integration, partial receipts and offer selection.",
            "Dashboard figures, counters, the late filter and the approval steps.",
          ],
          fr: [
            "Workflow et routage des validations, y compris l'auto-validation et le département sans responsable.",
            "Politiques budgétaires, alertes et consommation, intégration achats, réceptions partielles et sélection d'offre.",
            "Chiffres du tableau de bord, compteurs, filtre des retards et étapes de validation.",
          ],
        },
      },
    },

    challenges: [
      {
        challenge: {
          en: "Requesters without purchase rights got access errors when the request computed its order and receipt information.",
          fr: "Les demandeurs sans droits sur les achats obtenaient des erreurs d'accès lorsque la demande calculait ses informations de commande et de réception.",
        },
        solution: {
          en: "Computed those values with elevated rights on read only, and kept the purchase order screens restricted to buyers.",
          fr: "Calcul de ces valeurs avec des droits élevés en lecture seule, en gardant les écrans de bons de commande réservés aux acheteurs.",
        },
      },
      {
        challenge: {
          en: "Several Odoo 19 API changes broke patterns from earlier versions: model constraints, group privileges and required stored computed fields.",
          fr: "Plusieurs changements de l'API d'Odoo 19 ont cassé des pratiques des versions précédentes : contraintes de modèle, privilèges de groupes et champs calculés stockés obligatoires.",
        },
        solution: {
          en: "Followed the Odoo 19 source for each case: models.Constraint, res.groups.privilege, and precompute on required computed fields.",
          fr: "Alignement sur le code source d'Odoo 19 dans chaque cas : models.Constraint, res.groups.privilege et precompute sur les champs calculés obligatoires.",
        },
      },
    ],

    results: {
      en: [
        "36 automated tests passing on Odoo 19.",
        "Runs on Community and Enterprise, depending only on standard Purchase, Inventory, Employees and Discuss.",
        "Full process verified in the browser, from request to receipt.",
      ],
      fr: [
        "36 tests automatisés au vert sur Odoo 19.",
        "Fonctionne sur Community et Enterprise, avec uniquement les applications standard Achats, Inventaire, Employés et Discussion.",
        "Processus complet vérifié dans le navigateur, de la demande à la réception.",
      ],
    },
    futureImprovements: {
      en: [
        "Purchase agreements and blanket orders for recurring needs.",
        "Approval delegation during absences.",
        "Vendor performance indicators (delivery delays, price variance).",
      ],
      fr: [
        "Contrats-cadres et commandes ouvertes pour les besoins récurrents.",
        "Délégation de validation pendant les absences.",
        "Indicateurs de performance fournisseurs (retards de livraison, écarts de prix).",
      ],
    },
    documentation: [
      {
        title: { en: "README", fr: "README" },
        type: "Technical Documentation",
        url: "https://github.com/ibrahim1mahdhi/procureflow#readme",
        description: {
          en: "Business process, rules, features, installation and tests.",
          fr: "Processus métier, règles, fonctionnalités, installation et tests.",
        },
      },
      {
        title: { en: "Installation", fr: "Installation" },
        type: "Installation Guide",
        url: "https://github.com/ibrahim1mahdhi/procureflow#installation",
        description: {
          en: "Install the module and configure thresholds, budgets and groups.",
          fr: "Installer le module et configurer les seuils, les budgets et les groupes.",
        },
      },
    ],

    githubUrl: "https://github.com/ibrahim1mahdhi/procureflow",
    demoUrl: "",
    coverImage: {
      src: "/projects/procureflow/cover.webp",
      alt: {
        en: "ProcureFlow procurement dashboard in Odoo 19",
        fr: "Tableau de bord des achats ProcureFlow dans Odoo 19",
      },
      width: 1280,
      height: 720,
    },
  },
  {
    id: "remote-attendance-ai",
    slug: "remote-attendance-ai",
    title: {
      en: "Remote Attendance AI — Verified Remote Check-ins",
      fr: "Remote Attendance AI — Pointages à distance vérifiés",
    },
    subtitle: {
      en: "Odoo 19 HR Attendance with face, liveness and context checks at every remote check-in",
      fr: "Odoo 19 Présences avec contrôle du visage, de la vivacité et du contexte à chaque pointage à distance",
    },
    category: "odoo",
    status: "published",
    featured: false,
    startDate: "2026-12",
    endDate: "2026-12",

    shortDescription: {
      en: "An Odoo 19 module and a computer-vision service that check who is really behind a remote check-in: the employee's face, a live presence and a usual context, with HR review for doubtful cases.",
      fr: "Un module Odoo 19 et un service de vision par ordinateur qui vérifient qui est vraiment derrière un pointage à distance : le visage de l'employé, une présence réelle et un contexte habituel, avec révision RH des cas douteux.",
    },
    fullDescription: {
      en: "In Odoo HR Attendance, a remote check-in is a single click: nothing proves that the employee is the one clicking. This project replaces that click with a webcam check. After explicit consent, the employee enrolls once; Odoo keeps only an encrypted face template, never an image. At each check-in, a burst of five frames and a context computed from the employee's own history go to a stateless AI service that compares the face (RetinaFace + ArcFace), checks that it is a live face and not a photo or a screen (MiniFASNetV2), and scores how unusual the time, day, device and place are (One-Class SVM). The engine accepts, rejects, or records the attendance and sends it to HR review, always with readable reasons. HR follow everything in a dashboard and a review queue, and retention jobs delete biometric data automatically.",
      fr: "Dans Odoo Présences, un pointage à distance tient en un clic : rien ne prouve que c'est bien l'employé qui clique. Ce projet remplace ce clic par une vérification webcam. Après un consentement explicite, l'employé s'enrôle une fois ; Odoo ne conserve qu'un gabarit facial chiffré, jamais d'image. À chaque pointage, une rafale de cinq images et un contexte calculé à partir de l'historique de l'employé partent vers un service IA sans état qui compare le visage (RetinaFace + ArcFace), vérifie qu'il s'agit d'un visage réel et non d'une photo ou d'un écran (MiniFASNetV2), et évalue si l'heure, le jour, l'appareil et le lieu sont inhabituels (One-Class SVM). Le moteur accepte, rejette, ou enregistre le pointage et l'envoie en révision RH, toujours avec des raisons lisibles. Les RH suivent tout dans un tableau de bord et une file de révision, et des tâches de rétention suppriment automatiquement les données biométriques.",
    },
    problemStatement: {
      en: "With remote work, attendance is declared from home with one click. A colleague can check in for someone else, a photo can stand in for a face, and nobody notices a check-in at 3 a.m. from another city.",
      fr: "Avec le télétravail, la présence se déclare depuis chez soi en un clic. Un collègue peut pointer à la place d'un autre, une photo peut remplacer un visage, et personne ne remarque un pointage à 3 h du matin depuis une autre ville.",
    },
    solution: {
      en: "Verify each remote check-in with three independent signals (face, liveness, context), combine them into accept / review / reject, and keep a human in the loop for every doubtful case, while treating face data as sensitive personal data from the first line of code.",
      fr: "Vérifier chaque pointage à distance avec trois signaux indépendants (visage, vivacité, contexte), les combiner en accepter / réviser / rejeter, et garder un humain dans la boucle pour chaque cas douteux, en traitant les données du visage comme des données personnelles sensibles dès la première ligne de code.",
    },
    objectives: {
      en: [
        "Confirm that the person checking in remotely is the enrolled employee.",
        "Detect photos and screens presented to the webcam.",
        "Flag check-ins whose time, place or device is unusual for that employee.",
        "Never decide alone on a doubtful case: send it to HR with its reasons.",
        "Comply with GDPR and Tunisian law 2004-63: consent, encryption, retention, access control.",
      ],
      fr: [
        "Confirmer que la personne qui pointe à distance est bien l'employé enrôlé.",
        "Détecter les photos et les écrans présentés à la webcam.",
        "Signaler les pointages dont l'heure, le lieu ou l'appareil sont inhabituels pour cet employé.",
        "Ne jamais trancher seul un cas douteux : l'envoyer aux RH avec ses raisons.",
        "Respecter le RGPD et la loi tunisienne 2004-63 : consentement, chiffrement, rétention, contrôle d'accès.",
      ],
    },
    targetUsers: {
      en: ["Remote employees checking in from home", "HR reviewers handling doubtful check-ins", "Data protection officers managing consent and biometric data"],
      fr: ["Employés en télétravail qui pointent depuis chez eux", "Réviseurs RH qui traitent les pointages douteux", "Délégués à la protection des données qui gèrent consentements et données biométriques"],
    },
    businessValue: {
      en: [
        "Remote attendance that can be trusted without asking employees to come to the office.",
        "HR time spent only on the doubtful cases, each with its scores and reasons.",
        "Biometric processing designed for compliance: optional consent, encrypted templates, automatic deletion.",
      ],
      fr: [
        "Des présences à distance fiables sans faire venir les employés au bureau.",
        "Le temps des RH consacré aux seuls cas douteux, chacun avec ses scores et ses raisons.",
        "Un traitement biométrique pensé pour la conformité : consentement facultatif, gabarits chiffrés, suppression automatique.",
      ],
    },

    features: [
      {
        icon: "users",
        title: { en: "Face verification", fr: "Vérification du visage" },
        description: {
          en: "RetinaFace detection and alignment, ArcFace 512-d embeddings, median cosine similarity over a burst of five frames; thresholds calibrated on LFW.",
          fr: "Détection et alignement RetinaFace, embeddings ArcFace en 512 dimensions, similarité cosinus médiane sur une rafale de cinq images ; seuils calibrés sur LFW.",
        },
      },
      {
        icon: "shield",
        title: { en: "Liveness (anti-spoofing)", fr: "Vivacité (anti-usurpation)" },
        description: {
          en: "MiniFASNetV2 rejects photos and screens; a MobileNetV3-Small trained on CelebA-Spoof was built and compared.",
          fr: "MiniFASNetV2 rejette les photos et les écrans ; un MobileNetV3-Small entraîné sur CelebA-Spoof a été construit et comparé.",
        },
      },
      {
        icon: "alert",
        title: { en: "Context anomalies", fr: "Anomalies de contexte" },
        description: {
          en: "One-Class SVM on the employee's own history (usual hour, working day, new IP or device, distance, implied speed, time since last event), with readable flags for HR.",
          fr: "One-Class SVM sur l'historique de l'employé (heure habituelle, jour travaillé, nouvelle IP ou nouvel appareil, distance, vitesse implicite, délai depuis le dernier pointage), avec des indicateurs lisibles pour les RH.",
        },
      },
      {
        icon: "workflow",
        title: { en: "Decision engine and HR review", fr: "Moteur de décision et révision RH" },
        description: {
          en: "Accept / uncertain / reject, most severe check wins; an unusual context alone never rejects; refusals need a note and every review is tracked.",
          fr: "Accepter / incertain / rejeter, le contrôle le plus sévère l'emporte ; un contexte inhabituel seul ne rejette jamais ; un refus exige une note et chaque révision est tracée.",
        },
      },
      {
        icon: "secret",
        title: { en: "Privacy by design", fr: "Confidentialité dès la conception" },
        description: {
          en: "Versioned consent, camera opened only after consent, Fernet-encrypted templates with the key outside the database, no stored images, daily retention jobs.",
          fr: "Consentement versionné, caméra ouverte seulement après consentement, gabarits chiffrés Fernet avec une clé hors base, aucune image stockée, tâches de rétention quotidiennes.",
        },
      },
      {
        icon: "monitor",
        title: { en: "OWL webcam check-in and HR dashboard", fr: "Pointage webcam OWL et tableau de bord RH" },
        description: {
          en: "Step-by-step webcam dialog patched into the attendance systray; dashboard with KPIs, attempts per day, decision mix, reasons and review queue.",
          fr: "Fenêtre webcam par étapes intégrée au pointage du systray ; tableau de bord avec indicateurs, tentatives par jour, répartition des décisions, raisons et file de révision.",
        },
      },
      {
        icon: "chart",
        title: { en: "Measured evaluation", fr: "Évaluation mesurée" },
        description: {
          en: "Reproducible scripts and reports: LFW verification, CelebA-Spoof liveness, simulated anomalies and an end-to-end evaluation with impostors and attacks.",
          fr: "Scripts et rapports reproductibles : vérification sur LFW, vivacité sur CelebA-Spoof, anomalies simulées et évaluation de bout en bout avec imposteurs et attaques.",
        },
      },
      {
        icon: "test",
        title: { en: "Automated tests", fr: "Tests automatisés" },
        description: {
          en: "36 Odoo tests and 56 Python tests for the service, the engine, the metrics and the simulator.",
          fr: "36 tests Odoo et 56 tests Python pour le service, le moteur, les métriques et le simulateur.",
        },
      },
    ],

    technologies: {
      languages: ["Python", "JavaScript", "XML", "SCSS"],
      frameworks: ["Odoo 19", "OWL", "FastAPI", "PyTorch", "ONNX Runtime", "OpenCV", "scikit-learn"],
      databases: ["PostgreSQL"],
      other: ["RetinaFace", "ArcFace", "MiniFASNetV2", "MobileNetV3", "One-Class SVM", "Fernet encryption", "LFW", "CelebA-Spoof", "Pytest", "Ruff"],
    },
    tags: ["Odoo 19", "Computer Vision", "FastAPI", "PyTorch", "OWL"],

    architecture: {
      overview: {
        en: "Two parts that only talk over HTTP on the same server. The Odoo module owns the business side: consent, encrypted templates, context from the attendance history, decisions, review and retention. The FastAPI service owns the models and is stateless: it receives images and references, returns scores and a decision, and keeps nothing.",
        fr: "Deux parties qui ne communiquent qu'en HTTP sur le même serveur. Le module Odoo porte le métier : consentement, gabarits chiffrés, contexte issu de l'historique des présences, décisions, révision et rétention. Le service FastAPI porte les modèles et reste sans état : il reçoit images et références, renvoie scores et décision, et ne conserve rien.",
      },
      components: [
        {
          name: { en: "Odoo module hr_attendance_face", fr: "Module Odoo hr_attendance_face" },
          description: {
            en: "Consent, face template and verification models, controller routes, settings, security groups (employee, reviewer, biometric administrator) and two daily retention crons.",
            fr: "Modèles de consentement, de gabarit et de vérification, routes de contrôleur, paramètres, groupes de sécurité (employé, réviseur, administrateur biométrie) et deux tâches de rétention quotidiennes.",
          },
        },
        {
          name: { en: "OWL front end", fr: "Interface OWL" },
          description: {
            en: "Patch of the attendance systray opening a webcam dialog (consent, enrollment, check-in), and an HR dashboard client action with an SVG chart.",
            fr: "Patch du pointage du systray ouvrant une fenêtre webcam (consentement, enrôlement, pointage), et un tableau de bord RH en action client avec un graphique SVG.",
          },
        },
        {
          name: { en: "AI service (FastAPI)", fr: "Service IA (FastAPI)" },
          description: {
            en: "ONNX models for detection, recognition and liveness, the anomaly model and the decision engine, behind an API key on 127.0.0.1.",
            fr: "Modèles ONNX de détection, de reconnaissance et de vivacité, modèle d'anomalie et moteur de décision, derrière une clé d'API sur 127.0.0.1.",
          },
        },
        {
          name: { en: "Training and evaluation", fr: "Entraînement et évaluation" },
          description: {
            en: "Attendance simulator, anomaly and liveness training on GPU, and evaluation scripts that regenerate every published figure.",
            fr: "Simulateur de pointages, entraînement des modèles d'anomalie et de vivacité sur GPU, et scripts d'évaluation qui régénèrent chaque chiffre publié.",
          },
        },
      ],
      dataFlow: {
        en: [
          "The employee clicks Check in; the plain systray route is closed for employees under face verification.",
          "The webcam dialog captures five frames; Odoo decrypts the employee's template and computes the context from their history.",
          "The AI service detects and aligns the face, compares it with the template, scores liveness and the context, and returns a decision with reasons.",
          "Odoo records the verification, then records the attendance (accepted or uncertain) or refuses it (rejected, or recorded for review in flag mode).",
          "Uncertain and rejected attempts appear in the HR review queue; retention jobs later delete logs, evidence and orphan templates.",
        ],
        fr: [
          "L'employé clique sur Check in ; la route classique du systray est fermée aux employés soumis à la vérification faciale.",
          "La fenêtre webcam capture cinq images ; Odoo déchiffre le gabarit de l'employé et calcule le contexte à partir de son historique.",
          "Le service IA détecte et aligne le visage, le compare au gabarit, évalue la vivacité et le contexte, et renvoie une décision avec ses raisons.",
          "Odoo enregistre la vérification, puis enregistre le pointage (accepté ou incertain) ou le refuse (rejeté, ou enregistré pour révision en mode signalement).",
          "Les tentatives incertaines et rejetées arrivent dans la file de révision RH ; des tâches de rétention suppriment ensuite journaux, preuves et gabarits orphelins.",
        ],
      },
    },

    screenshots: [
      {
        src: "/projects/remote-attendance-ai/screenshots/dashboard.webp",
        alt: {
          en: "Face verification dashboard with KPI tiles, attempts per day by decision, decision mix, reasons and review queue",
          fr: "Tableau de bord de vérification faciale avec indicateurs, tentatives par jour par décision, répartition des décisions, raisons et file de révision",
        },
        caption: {
          en: "HR dashboard on the local test database, after the developer's own test check-ins",
          fr: "Tableau de bord RH sur la base de test locale, après les pointages de test du développeur",
        },
        category: "Application Interface",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/remote-attendance-ai/screenshots/consent-dialog.webp",
        alt: {
          en: "Webcam dialog, consent step: what happens to the data and an explicit consent checkbox",
          fr: "Fenêtre webcam, étape de consentement : ce que deviennent les données et une case de consentement explicite",
        },
        caption: {
          en: "Consent first: the camera only opens after the employee agrees",
          fr: "Le consentement d'abord : la caméra ne s'ouvre qu'après l'accord de l'employé",
        },
        category: "Application Interface",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/remote-attendance-ai/screenshots/enroll-dialog.webp",
        alt: {
          en: "Webcam dialog, enrollment step with an oval face guide (Chrome's test camera)",
          fr: "Fenêtre webcam, étape d'enrôlement avec un guide ovale pour le visage (caméra de test de Chrome)",
        },
        caption: {
          en: "Enrollment with a face guide; the video is Chrome's test camera, not a real face",
          fr: "Enrôlement avec un guide pour le visage ; la vidéo est la caméra de test de Chrome, pas un vrai visage",
        },
        category: "Application Interface",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/remote-attendance-ai/screenshots/verification-rejected.webp",
        alt: {
          en: "Verification record of a rejected check-out: photo on a phone detected, liveness 0.037, unusual context",
          fr: "Fiche d'une sortie rejetée : photo sur téléphone détectée, vivacité 0,037, contexte inhabituel",
        },
        caption: {
          en: "A real attack: a phone showing the employee's photo was rejected (spoof_suspected)",
          fr: "Une vraie attaque : un téléphone montrant la photo de l'employé a été rejeté (spoof_suspected)",
        },
        category: "Application Interface",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/remote-attendance-ai/screenshots/verification-review.webp",
        alt: {
          en: "Verification record waiting for review: face and liveness passed, check-out 3.5 minutes after check-in flagged",
          fr: "Fiche en attente de révision : visage et vivacité validés, sortie 3,5 minutes après l'entrée signalée",
        },
        caption: {
          en: "Face and liveness passed, but a check-out minutes after check-in goes to HR review (repeated_quickly)",
          fr: "Visage et vivacité validés, mais une sortie quelques minutes après l'entrée part en révision RH (repeated_quickly)",
        },
        category: "Application Interface",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/remote-attendance-ai/screenshots/settings.webp",
        alt: {
          en: "Face verification settings: enforcement mode, policy version, evidence and log retention, AI service URL and key",
          fr: "Paramètres de vérification faciale : mode d'application, version de la politique, rétention des preuves et des journaux, URL et clé du service IA",
        },
        caption: {
          en: "Company settings: enforcement, policy version, retention and AI service",
          fr: "Paramètres de la société : application, version de la politique, rétention et service IA",
        },
        category: "Application Interface",
        width: 1440,
        height: 900,
      },
    ],

    implementation: {
      backend: {
        summary: {
          en: "Odoo 19 models and controllers on one side, a stateless FastAPI service on the other.",
          fr: "Modèles et contrôleurs Odoo 19 d'un côté, service FastAPI sans état de l'autre.",
        },
        points: {
          en: [
            "The check-in route records the verification, then calls the standard attendance action, so overtime and reports keep working.",
            "The context sent to the anomaly model is computed in Odoo with the same rules as the simulator the model was trained on.",
            "If the AI service is down, the attendance is recorded and sent to review instead of blocking the employee.",
            "The service checks pinned SHA-256 hashes of every downloaded model.",
          ],
          fr: [
            "La route de pointage enregistre la vérification, puis appelle l'action de présence standard : heures supplémentaires et rapports continuent de fonctionner.",
            "Le contexte envoyé au modèle d'anomalie est calculé dans Odoo avec les mêmes règles que le simulateur sur lequel il a été entraîné.",
            "Si le service IA est indisponible, le pointage est enregistré et envoyé en révision au lieu de bloquer l'employé.",
            "Le service vérifie les empreintes SHA-256 de chaque modèle téléchargé.",
          ],
        },
      },
      frontend: {
        summary: {
          en: "OWL components patched into Odoo's own attendance menu and registered as a client action.",
          fr: "Composants OWL greffés sur le menu de présence d'Odoo et enregistrés comme action client.",
        },
        points: {
          en: [
            "Webcam dialog in three steps with an oval face guide, burst capture through a canvas and a result card.",
            "Dashboard with an SVG stacked chart, hover tooltip and table view; status colours always come with an icon and a label.",
            "Theme SCSS variables, so both views follow Odoo's light and dark modes.",
          ],
          fr: [
            "Fenêtre webcam en trois étapes avec guide ovale, capture en rafale via un canvas et carte de résultat.",
            "Tableau de bord avec graphique SVG empilé, info-bulle au survol et vue tableau ; les couleurs de statut sont toujours accompagnées d'une icône et d'un libellé.",
            "Variables SCSS du thème : les deux vues suivent les modes clair et sombre d'Odoo.",
          ],
        },
      },
      security: {
        summary: {
          en: "Biometric data is encrypted, minimised and deleted on schedule; access is split between three roles.",
          fr: "Les données biométriques sont chiffrées, minimisées et supprimées à échéance ; l'accès est réparti entre trois rôles.",
        },
        points: {
          en: [
            "Templates encrypted with Fernet; the key comes from an environment variable, never from the database.",
            "Reviewers see scores and reasons but never templates; the encrypted field is readable by the system administrator only.",
            "Withdrawing consent deletes the template at once; logs are deleted after 180 days and optional evidence after 30 days by default.",
            "Data protection impact assessment written for GDPR and Tunisian law 2004-63.",
          ],
          fr: [
            "Gabarits chiffrés avec Fernet ; la clé vient d'une variable d'environnement, jamais de la base.",
            "Les réviseurs voient scores et raisons mais jamais les gabarits ; le champ chiffré n'est lisible que par l'administrateur système.",
            "Le retrait du consentement supprime immédiatement le gabarit ; les journaux sont supprimés après 180 jours et les preuves facultatives après 30 jours par défaut.",
            "Analyse d'impact rédigée pour le RGPD et la loi tunisienne 2004-63.",
          ],
        },
      },
      testing: {
        summary: {
          en: "92 automated tests, plus evaluation scripts on public datasets.",
          fr: "92 tests automatisés, plus des scripts d'évaluation sur des jeux de données publics.",
        },
        points: {
          en: [
            "36 Odoo tests: consent, encryption, access rights, check-in routes with a mocked AI service, review, retention, dashboard and context computation.",
            "56 Python tests: API, decision engine, anomaly model, metrics, simulator and real models on LFW images.",
            "Evaluation reports regenerated by scripts, never edited by hand.",
          ],
          fr: [
            "36 tests Odoo : consentement, chiffrement, droits d'accès, routes de pointage avec un service IA simulé, révision, rétention, tableau de bord et calcul du contexte.",
            "56 tests Python : API, moteur de décision, modèle d'anomalie, métriques, simulateur et vrais modèles sur des images LFW.",
            "Rapports d'évaluation régénérés par des scripts, jamais modifiés à la main.",
          ],
        },
      },
    },

    challenges: [
      {
        challenge: {
          en: "The liveness model trained on CelebA-Spoof was almost perfect on validation (AUC 0.9999) but accepted most full-frame screen attacks of the test split.",
          fr: "Le modèle de vivacité entraîné sur CelebA-Spoof était presque parfait en validation (AUC 0,9999) mais acceptait la plupart des attaques par écran plein cadre du jeu de test.",
        },
        solution: {
          en: "Inspected the crops to find that it had learnt screen bezels, retrained with face-only crops, reported both versions honestly, and kept the pretrained MiniFASNetV2 in production with human review for doubtful cases.",
          fr: "Inspection des recadrages pour découvrir qu'il avait appris les bords d'écran, réentraînement avec des recadrages centrés sur le visage, publication honnête des deux versions, et maintien de MiniFASNetV2 en production avec révision humaine des cas douteux.",
        },
      },
      {
        challenge: {
          en: "Confident liveness scores were rounded to exactly 1.0 in float32, so attacks and live faces could not be separated at the useful thresholds.",
          fr: "Les scores de vivacité très confiants étaient arrondis à exactement 1,0 en float32 : attaques et visages réels devenaient inséparables aux seuils utiles.",
        },
        solution: {
          en: "Computed the softmax in float64 and rounded thresholds to 10⁻⁶ instead of 10⁻³.",
          fr: "Calcul du softmax en float64 et arrondi des seuils à 10⁻⁶ au lieu de 10⁻³.",
        },
      },
      {
        challenge: {
          en: "No public dataset of remote check-ins exists to train or evaluate the anomaly model.",
          fr: "Aucun jeu de données public de pointages en télétravail n'existe pour entraîner ou évaluer le modèle d'anomalie.",
        },
        solution: {
          en: "Wrote a documented simulator with six injected anomaly types, trained on normal events only, and labelled every anomaly figure as a simulation result.",
          fr: "Écriture d'un simulateur documenté avec six types d'anomalies injectées, entraînement sur des pointages normaux uniquement, et chaque chiffre d'anomalie présenté comme résultat de simulation.",
        },
      },
    ],

    results: {
      en: [
        "Face verification on LFW (6,000 pairs): EER 0.27 %, 10-fold accuracy 99.83 %; no impostor pair accepted at the production threshold.",
        "End-to-end on 394 people of CelebA-Spoof: 0 of 1,182 impostor attempts accepted; 66 % of genuine attempts accepted outright.",
        "Photo and screen attacks of the enrolled person accepted in 9.4 % of cases, mask attacks in 45.7 %: masks remain the main limit, documented as such.",
        "Context anomalies (simulation): 97.8 % detected for 0.7 % false alarms with the One-Class SVM.",
        "About 160 ms per image on CPU from detection to decision.",
        "Tested on a real webcam through Odoo: a live check-in was accepted and a photo shown on a phone was rejected.",
      ],
      fr: [
        "Vérification faciale sur LFW (6 000 paires) : EER 0,27 %, exactitude en 10 plis 99,83 % ; aucune paire d'imposteurs acceptée au seuil de production.",
        "Bout en bout sur 394 personnes de CelebA-Spoof : 0 tentative d'imposteur acceptée sur 1 182 ; 66 % des tentatives authentiques acceptées directement.",
        "Attaques par photo ou écran de la personne enrôlée acceptées dans 9,4 % des cas, par masque dans 45,7 % : les masques restent la principale limite, documentée comme telle.",
        "Anomalies de contexte (simulation) : 97,8 % détectées pour 0,7 % de fausses alertes avec le One-Class SVM.",
        "Environ 160 ms par image sur CPU, de la détection à la décision.",
        "Testé sur une vraie webcam via Odoo : un pointage réel accepté, une photo présentée sur un téléphone rejetée.",
      ],
    },
    lessonsLearned: {
      en: [
        "A near-perfect validation score can hide a shortcut: looking at the data explained what the metrics could not.",
        "For biometrics, the decision engine matters as much as the models: an uncertain zone with human review is what makes the system usable.",
      ],
      fr: [
        "Un score de validation quasi parfait peut cacher un raccourci : regarder les données a expliqué ce que les métriques ne disaient pas.",
        "En biométrie, le moteur de décision compte autant que les modèles : une zone incertaine avec révision humaine rend le système utilisable.",
      ],
    },
    futureImprovements: {
      en: [
        "Active liveness: a random head-turn challenge checked from the facial landmarks, against masks and replayed videos.",
        "Liveness thresholds tuned on real webcam captures.",
        "A recognition model under a commercial-friendly licence, and a demographic bias evaluation.",
      ],
      fr: [
        "Vivacité active : un mouvement de tête aléatoire vérifié à partir des points du visage, contre les masques et les vidéos rejouées.",
        "Seuils de vivacité réglés sur des captures webcam réelles.",
        "Un modèle de reconnaissance sous licence compatible avec un usage commercial, et une évaluation des biais démographiques.",
      ],
    },

    documentation: [
      {
        title: { en: "README", fr: "README" },
        type: "Technical Documentation",
        url: "https://github.com/ibrahim1mahdhi/odoo-remote-attendance-ai#readme",
        description: {
          en: "How it works, measured results, quick start, licences and data.",
          fr: "Fonctionnement, résultats mesurés, démarrage rapide, licences et données.",
        },
      },
      {
        title: { en: "Installation", fr: "Installation" },
        type: "Installation Guide",
        url: "https://github.com/ibrahim1mahdhi/odoo-remote-attendance-ai#démarrage-rapide",
        description: {
          en: "Run the AI service, install the Odoo module and configure it.",
          fr: "Lancer le service IA, installer le module Odoo et le configurer.",
        },
      },
      {
        title: { en: "Evaluation report", fr: "Rapport d'évaluation" },
        type: "Quality Report",
        url: "https://github.com/ibrahim1mahdhi/odoo-remote-attendance-ai/blob/main/docs/05-evaluation.md",
        description: {
          en: "Every measured result (LFW, CelebA-Spoof, anomalies, end-to-end) and its limits.",
          fr: "Tous les résultats mesurés (LFW, CelebA-Spoof, anomalies, bout en bout) et leurs limites.",
        },
      },
      {
        title: { en: "Privacy impact assessment", fr: "Analyse d'impact (AIPD)" },
        type: "Technical Documentation",
        url: "https://github.com/ibrahim1mahdhi/odoo-remote-attendance-ai/blob/main/docs/03-confidentialite-aipd.md",
        description: {
          en: "GDPR and Tunisian law 2004-63: data, measures, roles and residual risks (in French).",
          fr: "RGPD et loi tunisienne 2004-63 : données, mesures, rôles et risques résiduels.",
        },
      },
    ],

    githubUrl: "https://github.com/ibrahim1mahdhi/odoo-remote-attendance-ai",
    demoUrl: "",
    coverImage: {
      src: "/projects/remote-attendance-ai/cover.webp",
      alt: {
        en: "Face verification dashboard of Remote Attendance AI in Odoo 19",
        fr: "Tableau de bord de vérification faciale de Remote Attendance AI dans Odoo 19",
      },
      width: 1280,
      height: 720,
    },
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
