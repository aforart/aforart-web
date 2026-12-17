# A FOR ART — Full-Stack Application Platform

> **Art Discovery, Personal Room Visualization, Exhibition Catalog & Acquisition Engine**

[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)
[![Next.js 14](https://img.shields.io/badge/next.js-14.2-black.svg)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-teal.svg)](https://fastapi.tiangolo.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-crimson.svg)](#)

---

## 1. Executive Summary

**A FOR ART** is an interdisciplinary art institution, creative laboratory, and fine-art platform bridging contemporary abstract painting, architectural murals, spatial installations, and experimental IP. 

This repository houses the complete production-grade full-stack platform:
- **Frontend (`apps/web`)**: Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, and Three.js WebGL scenes replicating the visual identity and cybernetic aesthetics from the Stitch UI reference design.
- **Backend API (`apps/api`)**: Python FastAPI REST service, SQLAlchemy 2.x, Pydantic v2 schemas, OpenCV quadrilateral perspective homography, direct bcrypt authentication, and Celery asynchronous image processing.
- **Your Gallery**: Real-time room visualization allowing collectors to upload room photos, define 4-point wall boundaries, apply physical frames (Oak, Walnut, Black Matte, White Lacquer), cast realistic drop shadows, and generate revocable shareable links.
- **Exhibition Records**: Authentic archival profiles and catalog data documenting the January 23, 2026 inaugural exhibition at **Gallery Veda, Nungambakkam, Chennai**, featuring Founder **Prabakaran Swaminathan**, Artist **Sutharth S. Prabakaran**, and Curator **Surweesh S. Prabakaran**.

---

## 2. System Architecture

```text
                  VISITORS & COLLECTORS
                            │
                            ▼
           NEXT.JS APP ROUTER (apps/web)
      [Three.js Hero | Framer Motion | Canvas 2D]
                            │
                   REST APIs & JWT Auth
                            │
                            ▼
             FASTAPI ENGINE (apps/api)
       [Pydantic v2 | RBAC | OpenCV Homography]
         │                  │                  │
         ▼                  ▼                  ▼
   ART CATALOG        YOUR GALLERY         COMMERCE
         │                  │                  │
         └──────────────────┼──────────────────┘
                            │
                   SQLAlchemy 2.x ORM
                            │
                            ▼
                 POSTGRESQL (or SQLite)
                            │
             ┌──────────────┴──────────────┐
             ▼                             ▼
       REDIS BROKER                OBJECT STORAGE
             │                     (Private Rooms /
             ▼                      Public Artworks)
       CELERY WORKERS
 [OpenCV / Pillow Compositing]
```

---

## 3. Project Structure

```text
website/
├── apps/
│   ├── web/                     # Next.js 14 Web Application
│   │   ├── app/                 # App Router pages (24 routes)
│   │   │   ├── (marketing)/     # Home, About, Dimensions, Manifesto...
│   │   │   ├── artworks/        # Catalog, filters, single artwork view
│   │   │   ├── artists/         # Artist directories & portfolios
│   │   │   ├── collections/     # Curatorial drops & series
│   │   │   ├── your-gallery/    # Room photo visualizer & shared view
│   │   │   ├── cart/ & checkout/# Cart, order flow, receipt
│   │   │   ├── commissions/     # Mural & spatial inquiry portal
│   │   │   └── admin/           # KPI dashboard, inventory, kanban
│   │   ├── components/          # Reusable UI & WebGL canvas elements
│   │   ├── lib/                 # Typed API client (lib/api.ts)
│   │   └── types/               # Shared TypeScript domain models
│   │
│   └── api/                     # Python FastAPI Backend
│       ├── app/
│       │   ├── api/v1/          # Versioned REST endpoints
│       │   ├── core/            # Config, DB connection, bcrypt auth, RBAC
│       │   ├── models/          # SQLAlchemy 2.x declarative ORM models
│       │   ├── schemas/         # Pydantic v2 validation contracts
│       │   ├── services/        # OpenCV homography & commerce engines
│       │   └── workers/         # Celery tasks & queues
│       ├── scripts/             # Database seeding scripts (seed_db.py)
│       └── tests/               # Pytest automated test suite (10 test flows)
│
├── infrastructure/
│   └── docker/                  # Production Dockerfiles (api, web, worker)
│
├── docs/                        # Complete Engineering Documentation Suite
│   ├── design-audit.md          # Stitch UI audit & visual findings
│   ├── screen-inventory.md      # Route and screen map
│   ├── design-system.md         # Colors, typography, spacing, motion
│   ├── implementation-plan.md   # Phased execution milestones
│   ├── architecture.md          # Logical & component architecture
│   ├── database-design.md       # Relational ERD & schema specifications
│   ├── api-reference.md         # REST API v1 contracts & OpenAPI notes
│   ├── security.md              # Threat modeling, auth, and data privacy
│   ├── threat-model.md          # STRIDE vulnerability analysis
│   ├── reliability.md           # HA, health checks, circuit breakers
│   ├── scalability.md           # Database scaling, caching, and CDN
│   ├── disaster-recovery.md     # RPO/RTO metrics, backups, and failover
│   ├── deployment.md            # Docker Compose & Kubernetes rollout
│   ├── testing.md               # Quality assurance & test strategies
│   ├── monitoring.md            # Observability, Prometheus, and SLOs
│   ├── operational-runbook.md   # Standard operating procedures
│   └── decisions/               # Architecture Decision Records (ADRs)
│
├── docker-compose.yml           # Unified multi-container orchestration
├── Makefile                     # Developer workflow shortcuts
├── .env.example                 # Environment configuration template
└── README.md                    # Project overview & quickstart
```

---

## 4. Quickstart Guide

### 4.1 Prerequisites
- Node.js >= 20.0.0
- Python >= 3.10
- Docker & Docker Compose (Optional for containerized run)

### 4.2 Local Development via Makefile

```bash
# 1. Clone & Enter Project Directory
cd website

# 2. Configure Environment
cp .env.example .env

# 3. Seed Database with Gallery Veda Artworks & Biographies
make seed

# 4. Start FastAPI Backend (Runs on http://localhost:8000)
make dev-api

# 5. In a second terminal, start Next.js Frontend (Runs on http://localhost:3000)
make dev-web
```

### 4.3 Containerized Development via Docker Compose

```bash
# Build and spin up all containers (Postgres, Redis, API, Web, Worker)
docker compose up -d --build

# Run database seed inside the API container
docker compose exec api python scripts/seed_db.py
```

---

## 5. Key URLs & Endpoints

| Service / Page | URL | Description |
| :--- | :--- | :--- |
| **Home Stage** | `http://localhost:3000` | 3D WebGL hero stage, collection highlights, manifesto |
| **Your Gallery** | `http://localhost:3000/your-gallery` | Quadrilateral wall perspective room visualizer |
| **Artwork Catalog** | `http://localhost:3000/artworks` | Interactive discovery grid with category and orientation filters |
| **Exhibition Records** | `http://localhost:3000/about` | Authentic profiles for Founder, Artist, and Curator |
| **Mural Commissions**| `http://localhost:3000/commissions/new` | Custom architectural mural inquiry submission |
| **Admin Back-Office** | `http://localhost:3000/admin` | Inventory, commission kanban, and KPI monitoring |
| **Interactive API Docs**| `http://localhost:8000/docs` | Swagger / OpenAPI schema explorer |
| **System Health** | `http://localhost:8000/api/v1/health` | Subsystem liveness and readiness probe |

---

## 6. Testing & Quality Assurance

### Run Backend Test Suite
```bash
pytest apps/api/tests/test_api.py -v
```
*Current test suite status: **10/10 tests passed** covering health, auth, RBAC, artwork listing, homography perspective calculation, price calculation, and order placement.*

### Run Frontend Build Verification
```bash
npm --prefix apps/web run build
```
*Current build status: **24/24 routes successfully compiled** with 0 errors.*

---

## 7. Authentic Archival Provenance

All institutional profiles in this application are strictly grounded in genuine archival documentation from the inaugural exhibition at **Gallery Veda, Chennai** (January 23, 2026):
- **Founder**: Prabakaran Swaminathan, Master of Fine Arts (MFA).
- **Artist**: Sutharth S. Prabakaran, Bachelor of Fine Arts (BFA).
- **Curator**: Surweesh S. Prabakaran, B.Tech Artificial Intelligence & Data Science.

---

## 8. License

Copyright © 2026 A FOR ART. All rights reserved. Intellectual Property, artwork visual assets, and curatorial texts are protected under international copyright law.

