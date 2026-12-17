# A FOR ART — Screen Inventory & Route Architecture

**Document Version:** 1.0.0  
**Date:** November 2026  
**System Scope:** Next.js Full-Stack Application & Python FastAPI Backend  

---

## 1. Route Map Overview

The application is structured into four primary routing domains:
1. **Institutional & Editorial (`(marketing)`)**
2. **Marketplace & Art Discovery (`(marketplace)`)**
3. **Your Gallery — Room Visualization Studio (`your-gallery`)**
4. **Commerce, Commissions & Accounts (`(commerce)` & `account`)**
5. **Administrative Console (`admin`)**

```
/
├── /about                     Institutional Story & Master Profiles
├── /dimensions                Philosophical & Dimensional Research
├── /why-art                   The Founding Premise: Intuition vs. Instruction
├── /idea-engine               Exploration & Conceptual Generators
├── /collections               Curated Institutional Collections
├── /collections/[slug]        Collection Deep-Dive
├── /lab                       A/LAB — AI, Entropy & Reinforcement Systems
├── /publish                   A/PUBLISH — Press Kit, Essays, Catalogs
├── /ip                        A/IP — Conceptual Licensing & Editions
├── /space                     A/SPACE — Murals & Spatial Installations
├── /manifesto                 The Cultural Manifesto
├── /contact                   General Inquiries & Press Liaison
│
├── /artworks                  Art Discovery Marketplace (Search & Facets)
├── /artworks/[slug]           Artwork Detail Stage & Acquisition Ingress
├── /artists                   Artist Directory
├── /artists/[id]              Artist & Curator Profile Portfolios
│
├── /your-gallery              Personal Room Visualization Studio
├── /your-gallery/shared/[token] Revocable Shared Visualization View
│
├── /commissions/new           Mural & Spatial Commission Inquiry Portal
├── /cart                      Shopping Cart & Order Re-validation
├── /checkout                  Secure Acquisition Checkout
├── /orders/[id]               Order Confirmation & Tracking
│
├── /login                     Secure Authentication
├── /register                  New Account Onboarding
├── /account                   Customer Dashboard (Saved Rooms & Orders)
│
└── /admin                     Administrative Control Center
    ├── /admin/artworks        Catalog & Inventory CRUD
    ├── /admin/artists         Profile & Statement Management
    ├── /admin/commissions     Pipeline Kanban (NEW -> COMPLETED)
    ├── /admin/orders          Commerce & Fulfillment
    ├── /admin/enquiries       Customer Inquiries & Collaboration Requests
    ├── /admin/galleries       Visualization Activity & Token Audits
    └── /admin/system          Health Telemetry, Cache & Worker Queues
```

---

## 2. Detailed Screen Specifications

### 2.1 Institutional & Editorial Screens

| Route | Screen Name | Visual Source | Primary Function & Dynamic Data |
|---|---|---|---|
| `/` | **Home Stage** | Stitch Export / `App.jsx` | Hero with Three.js WebGL background, collections showcase, marketplace preview, artist preview, archive strip, manifesto callout. |
| `/about` | **About Institutional** | Authentic Catalog Docs | Dual generations of fine art: Founder **Prabakaran Swaminathan** (MFA, 20+ yrs), Artist **Sutharth S. Prabakaran** (BFA), Curator **Surweesh S. Prabakaran** (BTech AIML). Includes Gallery Veda exhibition timeline and Genesis to G30 archive. |
| `/dimensions` | **Dimensions of Art** | Stitch Design System | Spatial, physical, cognitive, and philosophical dimensions of artistic creation. |
| `/why-art` | **Why Art** | Authentic Curatorial Text | "A for Apple (rote memorization) to A for Art (creativity as foundational language)". |
| `/idea-engine` | **Idea Engine** | Conceptual Interactive | Interactive concept matrix mapping entropy, identity, space, and materiality. |
| `/collections` | **Curated Collections** | Stitch Collection Grid | Asymmetric 6-column grid displaying curated exhibition cycles. |
| `/lab` | **A/LAB** | Research Papers in repo | Reinforcement learning systems, asymptotic behavior, entropy calculations, generative manifolds. |
| `/publish` | **A/PUBLISH** | Press Kit & Catalogs | Exhibition catalog downloads, monographs, essays, press releases. |
| `/ip` | **A/IP** | Intellectual Property | Art licensing frameworks, digital certificates, provenance tracking. |
| `/space` | **A/SPACE** | Gallery Veda & Murals | Spatial installations, architectural wall murals, interior art advisory. |
| `/manifesto` | **Cultural Manifesto** | Stitch Export | High-impact typography: "If machines learn to create, what becomes uniquely human?" |
| `/contact` | **Contact & Liaison** | Stitch Navigation | Direct inquiry form for press, curators, collectors, and corporate clients. |

---

### 2.2 Art Discovery & Marketplace Screens

| Route | Screen Name | Key Components | Backend Integration |
|---|---|---|---|
| `/artworks` | **Art Discovery** | Search input, Category pills, Medium filter, Price range slider, Availability toggles, Sort dropdown, 4-column responsive product grid. | `GET /api/v1/artworks` with full-text search, pagination, facet counts. |
| `/artworks/[slug]` | **Artwork Detail** | High-res image stage with inspection zoom, physical dimensions diagram, frame selector, authenticity certificate badge, "Visualize in Your Room" direct CTA, "Acquire Artwork" primary action. | `GET /api/v1/artworks/{slug}`, related works query. |
| `/artists` | **Artist Directory** | Card grid featuring artist portraits, disciplines, exhibition histories, and portfolio preview links. | `GET /api/v1/artists`. |
| `/artists/[id]` | **Artist Profile** | Hero banner, biography, artistic statement, past exhibitions, solo bodies of work, and integrated artworks showcase. | `GET /api/v1/artists/{id}`. |

---

### 2.3 Signature Module: Your Gallery (Room Visualization)

| Route | Sub-Components | Interactions & Architecture |
|---|---|---|
| `/your-gallery` | **1. Upload Stage** | Drag-and-drop room image (JPEG/PNG/WebP, max 15MB). Client-side validation + upload to private storage via `POST /api/v1/gallery/upload`. |
| | **2. Wall Selector** | Interactive 4-point quadrilateral / polygon wall plane selector. Homography matrix calculation for perspective correction. |
| | **3. Placement Stage** | Artwork carousel drawer. Drag-and-drop onto wall plane. Real-time canvas manipulation: scale (preserving aspect ratio), translation, rotation, and multi-frame toggling (Oak, Walnut, Black, White, None). |
| | **4. Shadow Engine** | Real-time drop shadow and soft ambient occlusion based on placement. |
| | **5. Persistence & Sharing** | Save project (`POST /api/v1/gallery/projects`), export rendered high-res preview (`POST /api/v1/gallery/render`), generate secure revocable share link (`POST /api/v1/gallery/share`). |
| | **6. Acquisition Bridge** | "Acquire This Arrangement" or "Request Custom Size / Mural Quote" with attached room design ID. |
| `/your-gallery/shared/[token]` | **Read-Only Viewer** | Clean presentation view of a shared room design with privacy guardrails and artist attribution. |

---

### 2.4 Commerce, Murals & Commissions

| Route | Key Functionality | Security & Integrity Rules |
|---|---|---|
| `/commissions/new` | Multi-step structured inquiry: space classification (Residential, Commercial, Institutional), wall dimensions, photo upload, timeline, budget range. | Data sanitized, uploaded photos stored securely, ticket created in staff Kanban pipeline. |
| `/cart` | Dynamic shopping cart with quantity, custom frame selection, and real-time backend price verification. | Client prices never trusted; backend calculates totals and currency conversions. |
| `/checkout` | Contact, shipping address, billing info, payment method selector (Stripe / Razorpay adapter). | Server-side transaction creation with inventory reservations. |
| `/orders/[id]` | Real-time order progress, invoice generation, authenticity documentation. | Accessible only by the authenticated owner or via signed receipt token. |

---

### 2.5 Administration Console

| Route | Managed Entities | Actions Supported |
|---|---|---|
| `/admin` | System KPIs | Total artworks, active commissions, revenue, visualization count, worker health. |
| `/admin/artworks` | Artworks & Editions | Create, update, upload high-res plates, set availability, publish/archive. |
| `/admin/artists` | Artist & Curator Profiles | Edit statements, link exhibitions, upload portraits. |
| `/admin/commissions` | Spatial Projects | Pipeline Kanban: `NEW` → `REVIEWING` → `DISCUSSION` → `QUOTED` → `APPROVED` → `IN PROGRESS` → `COMPLETED`. |
| `/admin/orders` | Orders & Payments | Payment reconciliation, tracking number input, refund handling. |
| `/admin/galleries` | Saved Visualizations | Inspect user room projects, view rendered composites, monitor rendering queue. |
| `/admin/system` | Logs & Background Tasks | Redis queue depth, Celery/FastAPI worker health, audit log inspection. |

