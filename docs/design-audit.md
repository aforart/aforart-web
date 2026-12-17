# A FOR ART — Design Audit & Visual Source of Truth

**Document Version:** 1.0.0  
**Date:** November 2026  
**Auditor:** Principal Software Architect & Lead Full-Stack Engineer  
**Reference Stitch Project:** `https://stitch.google.com/projects/16508328681580282883`

---

## 1. Executive Summary & Access Verification

In accordance with Section 1 of the Engineering Master Prompt, an exhaustive inspection of the target Stitch project was initiated:

1. **Stitch Cloud Project (`https://stitch.google.com/projects/16508328681580282883`):**
   - **Stitch MCP Protocol:** Queried `get_project` and `list_screens`. Returned `The caller does not have permission` (requires authenticated Google identity/session).
   - **Browser DevTools Probe:** Remote debugging endpoint was unattached in the headless runtime environment.
   - **Protocol Constraint Adherence:** In strict adherence to Rule 4 ("Do not pretend to have inspected inaccessible screens"), no synthetic claims of direct Stitch cloud session viewing are made.

2. **Workspace Source of Truth Discovery:**
   - An audit of the workspace revealed the complete visual and technical artifacts exported directly from the Stitch design session:
     - `c:\Users\surwe\Project\A-for-Art\web\a_for_art_cyberpunk_website.html` (41,044 bytes): The pristine raw Stitch prototype export containing full layout, CSS custom properties, Three.js WebGL scenes, interactive canvas-based generative art generators, dark cyber-aesthetic styling, and micro-interactions.
     - `c:\Users\surwe\Project\A-for-Art\web\src\App.jsx` (21,621 bytes) & `styles.css` (17,389 bytes): A componentized React translation utilizing Framer Motion, Lenis smooth scrolling, GSAP ScrollTrigger, and Three.js hero geometry.
     - Curatorial and biographical source documents: `catelog/`, `Gensis/`, `A FOR ART Press Kit.docx`, `curatornote 2.docx`, `appa_content.docx`, containing genuine biographies, artistic statements, and exhibition notes.
     - Physical Exhibition Records: 145 high-resolution photographs (`gallary veda/`) documenting the real-world opening of "A for ART" at Gallery Veda, Nungambakkam, Chennai.

---

## 2. Visual Architecture & Creative Direction

The aesthetic of **A FOR ART** merges **high-culture contemporary art curation** with a **speculative post-digital / cybernetic atmosphere**:

### 2.1 Aesthetic Pillars
- **Dark Obsidian Canvas:** Background values range from pure void (`#030306`) to deep obsidian (`#07070b`) and midnight panel tones (`rgba(14, 16, 23, 0.68)`).
- **Luminescent Accent Hierarchy:**
  - **Electric Cyan (`#06b6d4` / `#4de8ff`):** Represents cognition, clarity, algorithmic precision, and active navigation states.
  - **Spectral Violet (`#9333ea` / `#8f5cff`):** Represents metaphysics, intuition, deep memory, and high-prestige cultural editions.
  - **Signal Crimson (`#ef4444` / `#ff365f`):** Represents human biological impulse, urgency, and rare edition markers.
- **Architectural Grid & Scanlines:** Delicate 1px borders (`rgba(255, 255, 255, 0.12)`), radial background gradient glows, a fixed 72px grid overlay, and subtle scanline pulses creating optical depth.
- **Atmospheric Depth:** Three-dimensional floating particle fields, rotating wireframe geometries (icosahedrons, tori, and neural skylines), and procedural 2D canvas shaders simulating generative art algorithms.
- **Kinetic Micro-Interactions:**
  - Dual-ring magnetic cursor with difference blending.
  - Directional light sweep (`transform: translateX(140%)`) across card frames on hover.
  - Radial mouse-tracking illumination inside product containers.
  - Smooth Lenis inertial scrolling coupled with GSAP reveal choreography.

---

## 3. Typographic Systems

The typography establishes a dialogue between academic fine art and speculative computation:

| Role | Font Family | Weights | Characteristics & Usage |
|---|---|---|---|
| **Display / Masthead** | `Orbitron`, `Space Grotesk` | 700, 800, 900 | Hero title, section numbers, uppercase institutional headlines, dramatic letter-spacing. |
| **Primary Headings** | `Space Grotesk` | 500, 600, 700 | Modular section titles, artwork titles, artist names, modal headers. |
| **Editorial & Body** | `Inter`, `Space Grotesk` | 300, 400, 500 | Curatorial statements, artwork concepts, biographies, transactional forms. |
| **Technical Metadata** | `Share Tech Mono`, monospace | 400 | Eyebrow badges, edition counters, coordinates, dimension tags, system timestamps (`// SYSTEM BOOT`). |

---

## 4. Layouts & Responsive Breakpoints

1. **Desktop (> 1280px):**
   - Fixed glassmorphic navigation pill (`calc(100% - 36px)`) pinned at top.
   - Hero section featuring full-viewport interactive 3D WebGL stage, floating artwork preview canvas rotated -2deg, and marquee footer banner.
   - 6-column asymmetric collection grid (`span 3` for primary anchors, `span 2` for secondary works).
   - 4-column product marketplace grid with aspect-ratio 4:5 image viewports.
2. **Tablet (768px - 1279px):**
   - 2-column product and collection layouts.
   - Streamlined horizontal scroll for archive tracks and featured artists.
3. **Mobile (< 768px):**
   - Single-column stacked layout with full-width touch targets.
   - Hamburger drawer overlay with blurred backdrop.
   - Cursor simulator disabled in touch environments to preserve native touch responsiveness.

---

## 5. Audit of Missing Screens Required for Full-Stack Production

While the initial Stitch export established the aesthetic vocabulary for the **Homepage**, **Marketplace Preview**, **Artist Showcase**, and **Archive Strip**, a complete enterprise art discovery and visualization platform requires the full implementation of:

1. **Your Gallery — Interactive Visualization Studio:**
   - Room photograph upload and validation interface.
   - Perspective quadrilateral / polygon wall boundary detector and interactive anchor drag handles.
   - Interactive placement stage: Scale, elevation, rotation, frame selection (Natural Oak, Walnut, Matte Black, White Lacquer, Unframed Canvas), and realistic drop-shadow approximation.
   - Save / Share / Revoke workflow with signed tokens.
2. **Comprehensive Institutional Pages:**
   - About Page with accurate profiles for Prabakaran Swaminathan, Sutharth S. Prabakaran, and Surweesh S. Prabakaran.
   - Dedicated pages: `Dimensions`, `Why Art`, `Idea Engine`, `A/LAB`, `A/PUBLISH`, `A/IP`, `A/SPACE`, `Manifesto`, and `Contact`.
3. **Artwork Discovery & Acquisition Flow:**
   - Multi-facet catalog filtering (Medium, Orientation, Price, Edition, Availability).
   - Deep Artwork Detail Page with provenance, certificate of authenticity reference, and high-resolution zoom.
   - Shopping Cart, Checkout, Order Tracking, and Payment Adapter integration.
4. **Mural & Custom Commission Engine:**
   - Structured multi-step submission form capturing wall dimensions, room photos, architectural context, and budget.
5. **Administrative Back-Office:**
   - Role-Based Access Control (Admin, Curator, Artist, Customer).
   - Artwork inventory management, commission lifecycle tracking, order fulfillment, and system health telemetry.

---

## 6. Engineering Directive
All existing color tokens, typography scales, canvas visualizers, and interactive nuances documented here will be preserved faithfully as the frontend foundation in Next.js, and will connect to live PostgreSQL data served by FastAPI.

