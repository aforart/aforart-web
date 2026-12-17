# A FOR ART — System Architecture Documentation

**Version:** 1.0.0  
**Status:** Approved Architecture  

---

## 1. High-Level System Architecture

A FOR ART is designed as a modular modern architecture separating client presentation, REST orchestration, computational image processing, and relational persistence.

```mermaid
flowchart TD
    subgraph ClientLayer ["Client Layer (Browser / Mobile)"]
        UI["Next.js 14 App Router (React, TypeScript)"]
        ThreeCanvas["Three.js 3D Neural Stage"]
        RoomEditor["Interactive Canvas Room Visualizer"]
    end

    subgraph EdgeLayer ["Edge & Ingress"]
        CORS["CORS & Rate Limiter Middleware"]
        AuthM["JWT & Role Authorization"]
    end

    subgraph BackendLayer ["FastAPI Application (/api/v1)"]
        ArtSvc["Artwork & Catalog Service"]
        ArtistSvc["Artist & Curation Service"]
        GalSvc["Gallery & Homography Service"]
        CommSvc["Commerce & Acquisition Service"]
        MuralSvc["Commission Pipeline Service"]
        AdminSvc["Back-Office & Audit Service"]
    end

    subgraph PersistenceLayer ["Persistence & Storage"]
        PG[("PostgreSQL Relational DB")]
        RedisStore[("Redis Cache & Task Queue")]
        DiskStore[("S3 / Local Object Storage (/uploads)")]
    end

    subgraph WorkerLayer ["Asynchronous Background Workers"]
        CeleryWorker["Celery Worker Processes"]
        CVEngine["OpenCV & Pillow Perspective Engine"]
    end

    UI --> EdgeLayer
    EdgeLayer --> BackendLayer
    BackendLayer --> PG
    BackendLayer --> RedisStore
    BackendLayer --> DiskStore
    BackendLayer --> CeleryWorker
    CeleryWorker --> CVEngine
    CVEngine --> DiskStore
```

---

## 2. Component Breakdown

### 2.1 Next.js 14 Frontend (`apps/web`)
- **Rendering Model:** Server Components for static marketing pages (About, Dimensions, Why Art, Manifesto) for maximum SEO and sub-100ms first paint; Client Components for interactive 3D WebGL scenes, shopping cart, and room visualizer canvas.
- **Styling Strategy:** Tailwind CSS configured with custom color tokens (`--void`, `--obsidian`, `--cyan`, `--purple`) reproducing the cybernetic/contemporary art aesthetic from Stitch.
- **State Management:** Local client state with responsive localStorage sync for anonymous user carts and project drafts.

### 2.2 FastAPI Backend (`apps/api`)
- **Routing:** Versioned REST API under `/api/v1` with automatic OpenAPI documentation.
- **Data Validation:** Pydantic v2 schemas validating request payloads and sanitizing data before database execution.
- **Relational ORM:** SQLAlchemy 2.0 with declarative Base models, explicit UUID primary keys, and foreign key cascades.

### 2.3 Image & Homography Engine (`GalleryService`)
- Performs quadrilateral perspective warping via OpenCV (`cv2.getPerspectiveTransform` and `cv2.warpPerspective`).
- Applies handcrafted museum framing (Black Matte, Natural Oak, Walnut, White Lacquer) with realistic bevels and matting.
- Approximates directional soft ambient occlusion and drop shadows using Pillow Gaussian blur masks.

### 2.4 Persistence & Cache
- **PostgreSQL:** ACID relational compliance, foreign key constraints, indexes on slugs, categories, and foreign keys.
- **Redis:** Token-bucket rate limiting, session storage, and Celery task broker.

