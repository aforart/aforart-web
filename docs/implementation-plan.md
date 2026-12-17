# A FOR ART — Master Implementation Plan

**Version:** 1.0.0  
**Target:** Production-Grade Full-Stack Application  
**Architecture:** Monorepo (Next.js App Router + Python FastAPI + PostgreSQL + Redis + S3 Object Storage)  

---

## 1. Project Overview & Philosophy

A FOR ART bridges fine art, cinema, space, and algorithmic culture into an institutional platform. The software must faithfully bring to life the visual vocabulary established in the Stitch prototype while engineering a resilient, secure, and production-ready system.

---

## 2. Technical Stack Matrix

| Layer | Technology | Justification & Architectural Role |
|---|---|---|
| **Frontend Framework** | **Next.js 14/15 (App Router)** | Server Components for SEO and fast initial load, Client Components for interactive 3D, canvas, and visualization tools. |
| **Styling & Design** | **Tailwind CSS + CSS Modules** | Zero-runtime CSS with tokenized custom properties matching the Stitch design system. |
| **Motion & Graphics** | **Framer Motion + Three.js / R3F** | Inertial scroll, mouse-tracking glow, dual-ring cursor, and 3D hero neural geometry. |
| **State & Client Cache**| **Zustand + TanStack Query** | High-performance client-side cart, room editor state, and optimistic data fetching. |
| **Backend API** | **Python 3.10+ / FastAPI** | High-throughput asynchronous REST API (`/api/v1`) with Pydantic v2 schemas and auto OpenAPI docs. |
| **Database & ORM** | **PostgreSQL + SQLAlchemy 2.x** | Strict relational modeling, UUID primary keys, foreign key constraints, indexes, and Alembic migrations. |
| **Caching & Queues** | **Redis + Background Workers** | Session storage, rate limiting, and asynchronous image rendering pipelines. |
| **Image Engine** | **OpenCV + Pillow + NumPy** | Wall homography transformations, perspective compositing, shadow approximation, and image optimization. |
| **Storage Layer** | **S3-Compatible Object Storage** | Private bucket storage for room uploads, public/CDN bucket for artwork plates. |
| **Containerization** | **Docker & Docker Compose** | Portable multi-service configuration for local dev and cloud deployment. |

---

## 3. Phased Execution Roadmap

### Phase 0: Design Audit & System Specifications (Completed)
- [x] Inspect Stitch URL and workspace exports.
- [x] Create `docs/design-audit.md`.
- [x] Create `docs/screen-inventory.md`.
- [x] Create `docs/design-system.md`.
- [x] Create `docs/implementation-plan.md`.

### Phase 1: Full-Stack Foundation & Monorepo Setup
- [ ] Initialize monorepo directory structure:
  - `apps/web` (Next.js with TypeScript, Tailwind CSS, Lucide, Three.js, Framer Motion)
  - `apps/api` (FastAPI with SQLAlchemy 2.x, Pydantic, Alembic, Celery/Worker tasks)
  - `packages/types` (Shared domain interfaces and DTOs)
  - `infrastructure/docker` (Dockerfiles and docker-compose configurations)
- [ ] Implement database models in SQLAlchemy:
  - `User`, `Role`, `UserProfile`
  - `Artist`, `Artwork`, `ArtworkImage`, `ArtworkCategory`, `Collection`
  - `GalleryProject`, `GalleryImage`, `GalleryPlacement`, `ShareToken`
  - `Commission`, `CommissionAttachment`, `Enquiry`
  - `Cart`, `CartItem`, `Order`, `OrderItem`, `Payment`, `PaymentEvent`
  - `AuditLog`
- [ ] Setup Alembic migrations and database seed script with authentic artworks and biographies.
- [ ] Implement foundational API health checks (`/api/v1/health`), OpenAPI docs, CORS, and error handlers.

### Phase 2: Frontend Implementation & Stitch Reproduction
- [ ] Setup Next.js App Router with root layout, navigation bar (`NavShell`), dual-ring cursor, footer, and styling tokens.
- [ ] Implement 3D WebGL hero scene (interactive neural skyline, rotating geometries, and particle fields).
- [ ] Build institutional marketing pages:
  - Homepage (`/`)
  - About (`/about`) with authentic biographies: Founder Prabakaran Swaminathan, Artist Sutharth S. Prabakaran, Curator Surweesh S. Prabakaran, Gallery Veda exhibition timeline.
  - Institutional pages: `Dimensions`, `Why Art`, `Idea Engine`, `A/LAB`, `A/PUBLISH`, `A/IP`, `A/SPACE`, `Manifesto`, `Contact`.
- [ ] Implement responsive layouts, mobile drawers, and smooth motion choreography.

### Phase 3: Art Discovery & Catalog Management
- [ ] Implement Artwork & Artist FastAPI endpoints with filtering, full-text search, pagination, and relational joins.
- [ ] Build `/artworks` marketplace page with real-time category filters, medium selection, price range, and instant search.
- [ ] Build `/artworks/[slug]` artwork detail stage with high-res zoom, provenance, certificate references, and room visualization triggers.
- [ ] Build `/artists` and `/artists/[id]` showcasing artist statements, exhibitions, and portfolio pieces.

### Phase 4: Your Gallery — Signature Room Visualization Studio
- [ ] Implement `/your-gallery` interactive workspace.
- [ ] Client-side room upload with MIME type, dimension, and size validation.
- [ ] Interactive 4-point wall boundary selection canvas with homography perspective matrix calculation.
- [ ] Artwork placement engine:
  - Drag, scale, rotate, and elevation controls.
  - Multi-frame options (Oak, Walnut, Black, White, None).
  - Dynamic ambient occlusion / drop-shadow rendering.
  - Undo / Redo history stack.
- [ ] Backend visualization engine in Python:
  - Image resizing, perspective warping via OpenCV/Pillow.
  - Render composite generation and storage.
- [ ] Project save, revocable share link creation with secure expiration tokens, and read-only shared view `/your-gallery/shared/[token]`.

### Phase 5: Commerce, Custom Commissions & Inquiries
- [ ] Authentication system: JWT / Secure HTTP-only cookies, password hashing with Argon2/bcrypt, registration, login, profile management.
- [ ] Shopping cart with real-time server-side price recalculation (protecting against client tampering).
- [ ] Checkout flow with address validation, order creation in PostgreSQL transaction, and configurable payment gateway adapter (Stripe / Razorpay).
- [ ] Commission inquiry portal (`/commissions/new`): multi-step form capturing wall dimensions, room photos, architectural context, budget, and timeline.
- [ ] Customer account dashboard (`/account`) displaying saved rooms, order status, and commission tracking.

### Phase 6: Administration Back-Office Console
- [ ] Role-Based Access Control (`admin`, `curator`, `artist`, `customer`).
- [ ] Admin Dashboard (`/admin`) with KPI cards (inventory, revenue, active commissions, room designs).
- [ ] Artwork & Artist CRUD management.
- [ ] Commission Kanban pipeline (`NEW` → `REVIEWING` → `DISCUSSION` → `QUOTED` → `APPROVED` → `IN PROGRESS` → `COMPLETED`).
- [ ] Order fulfillment, payment audit log, and system health telemetry.

### Phase 7: Security, Reliability & Quality Assurance
- [ ] Comprehensive security hardening:
  - Content Security Policy (CSP), CORS, Rate Limiting (Redis-backed token bucket).
  - Object-level authorization (preventing IDOR).
  - Upload security (file magic number check, strip EXIF, secure storage).
  - Audit logging of all administrative actions.
- [ ] Automated testing suite:
  - Unit & Integration tests for FastAPI endpoints with `pytest`.
  - Frontend component and schema validation tests with `vitest`.
  - End-to-end critical journey tests with `playwright`.
- [ ] Observability: OpenTelemetry instrumentation, Prometheus metrics endpoint (`/metrics`), structured JSON logging.

### Phase 8: Deployment, Documentation & Delivery
- [ ] Dockerfiles for web, api, and background worker.
- [ ] `docker-compose.yml` orchestrating Next.js, FastAPI, PostgreSQL, Redis, and Object Storage.
- [ ] Production documentation suite:
  - `docs/architecture.md`
  - `docs/database-design.md`
  - `docs/api-reference.md`
  - `docs/security.md`
  - `docs/threat-model.md`
  - `docs/reliability.md`
  - `docs/scalability.md`
  - `docs/disaster-recovery.md`
  - `docs/deployment.md`
  - `docs/testing.md`
  - `docs/operational-runbook.md`
- [ ] Final verification against all acceptance criteria.

