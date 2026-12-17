# ADR 0001: Next.js App Router and Python FastAPI Architecture

## Status
Accepted

## Context
A FOR ART required a modern, highly responsive frontend replicating the cybernetic aesthetic of the Stitch UI design (featuring Three.js WebGL rendering, cyber scanlines, real-time interactive canvas controls, and rich typography) coupled with heavy mathematical computer-vision image processing and secure transactional commerce.

## Decision
We adopted a decoupled monorepo architecture:
1. **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS, Framer Motion, and Three.js.
2. **Backend**: Python FastAPI with SQLAlchemy 2.x, Pydantic v2, and Celery.

## Rationale
- Next.js App Router provides Server Components for SEO and fast initial HTML delivery of editorial essays, while isolating client components for interactive canvas room visualizers and 3D hero canvases.
- Python FastAPI provides native performance, asynchronous request handling, type safety via Pydantic v2, and direct access to first-class scientific computing and image processing libraries (OpenCV, Pillow, NumPy) without needing inter-process bridges.

## Consequences
- Requires running both Node.js and Python runtimes in development and containerized environments.
- Clean API contract maintained via OpenAPI schema and typed TypeScript client (`apps/web/lib/api.ts`).

