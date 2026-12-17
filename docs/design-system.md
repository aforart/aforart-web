# A FOR ART — Design System Specification

**Design Version:** 1.0.0  
**Design Reference:** Stitch Project & Workspace HTML/CSS Export  
**Status:** Living Design Standard  

---

## 1. Color Palette & Token Architecture

The design system is rooted in high-contrast obsidian depth balanced with luminescent cybernetic accents.

### 1.1 Core Chromatic Tokens

```css
:root {
  /* Surface & Base Tones */
  --color-void: #030306;           /* Absolute backdrop black */
  --color-obsidian: #07070b;       /* Primary page surface */
  --color-dark: #0a0a0f;           /* Secondary section surface */
  --color-gunmetal: #171b22;       /* Inset viewports & media wells */
  --color-card: #0f0f18;           /* Elevated container surface */
  --color-panel: rgba(14, 16, 23, 0.75); /* Translucent glassmorphic panels */
  --color-panel-strong: rgba(18, 21, 31, 0.90);

  /* Linear & Boundary Tones */
  --color-border: rgba(255, 255, 255, 0.10);  /* Default structural dividers */
  --color-border-subtle: rgba(255, 255, 255, 0.05);
  --color-border-bright: rgba(77, 232, 255, 0.35); /* Focus & hover glow */

  /* Luminescent Accents */
  --color-cyan: #06b6d4;           /* Primary interactive signal / intelligence */
  --color-cyan-bright: #4de8ff;    /* Core hover text glow */
  --color-purple: #9333ea;         /* Metaphysics, high edition value */
  --color-violet-bright: #8f5cff;  /* Secondary gradient anchor */
  --color-crimson: #ef4444;        /* Critical badges, urgent / rare edition */
  --color-crimson-bright: #ff365f;

  /* Text & Readability Tones */
  --color-text-primary: #f4f7fb;   /* Primary high-contrast text */
  --color-text-secondary: #e4e4e7; /* Standard body prose */
  --color-text-muted: #9ca3af;     /* Descriptions, secondary captions */
  --color-text-dim: #71717a;       /* Monospace metadata, timestamps */
  --color-chrome: #d7dde7;         /* Subheadings, high-spec accents */

  /* Structural Geometry */
  --radius-xs: 4px;
  --radius-sm: 6px;
  --radius-md: 8px;                /* Standard container border radius */
  --radius-lg: 12px;
  --radius-full: 9999px;
}
```

### 1.2 Semantic Color Mapping
- **Primary CTA:** Gradient `linear-gradient(135deg, rgba(77, 232, 255, 0.95), rgba(143, 92, 255, 0.85))` with dark contrasting text (`#020307`).
- **Interactive Focus / Outline:** `--color-cyan-bright` with 0 0 16px glow.
- **Collector / Rare Tier Badge:** `--color-purple` with dark translucent background.
- **Limited Edition Badge:** `--color-crimson` with subtle red glow.
- **Verified Cultural Author Badge:** `--color-cyan` with verified check icon.

---

## 2. Typography

### 2.1 Font Families
- **Display & Large Titles:** `Space Grotesk` & `Orbitron` (`font-display: swap`)
- **Primary Body & Prose:** `Inter` & `Space Grotesk`
- **Technical Badges & Metadata:** `Share Tech Mono`, monospace

### 2.2 Scale & Hierarchy

| Class / Style | Font | Size (Desktop) | Line Height | Letter Spacing | Case |
|---|---|---|---|---|---|
| **Hero Title** | `Space Grotesk` | `clamp(4rem, 12vw, 10rem)` | 0.86 | `-0.02em` | Uppercase |
| **Section Title** | `Space Grotesk` | `clamp(2.25rem, 5vw, 5.5rem)` | 0.95 | `-0.01em` | Uppercase |
| **Display Heading (H2)** | `Space Grotesk` | `clamp(1.75rem, 3.5vw, 3rem)` | 1.1 | `0` | Uppercase |
| **Card Title (H3)** | `Space Grotesk` | `clamp(1.2rem, 2vw, 2rem)` | 1.2 | `0.02em` | Sentence / Title |
| **Eyebrow / Category** | `Share Tech Mono` | `0.72rem - 0.78rem` | 1.0 | `0.18em` | Uppercase |
| **Editorial Body** | `Inter` | `1.0rem - 1.125rem` | 1.75 | `0` | Normal |
| **Metadata Tag** | `Share Tech Mono` | `0.65rem - 0.75rem` | 1.4 | `0.12em` | Uppercase |

---

## 3. Atmospheric Backgrounds & Textures

1. **Ambient Gradient Blooms:**
   ```css
   background:
     radial-gradient(circle at 16% 8%, rgba(77, 232, 255, 0.15), transparent 28rem),
     radial-gradient(circle at 82% 18%, rgba(143, 92, 255, 0.14), transparent 30rem),
     linear-gradient(135deg, #030306 0%, #09090f 45%, #030306 100%);
   ```
2. **Fixed Grid Overlay:** 72px x 72px subtle 1px grid line mask fading toward bottom:
   ```css
   background:
     linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
     linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
   background-size: 72px 72px;
   mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.65), transparent 70%);
   ```
3. **Scanline Animation:** 2px high cyan gradient bar slowly scanning top-to-bottom over 6s.
4. **Noise Texture:** SVG-based fractal noise overlay at 3.5% opacity for tactile filmic grain.

---

## 4. Reusable UI Components

### 4.1 Navigation Shell (`NavShell`)
- Floating frosted pill pinned at `top: 16px`, margins `left: 18px`, `right: 18px`.
- Backdrop filter `blur(22px)`.
- Brand logo: `A for ART` with Space Grotesk 800 uppercase.
- Navigation links with hover text glow (`0 0 18px rgba(77, 232, 255, 0.62)`).
- Action buttons: Quick Search, User Account, Shopping Cart with count badge, Mobile drawer toggle.

### 4.2 Dual-Ring Magnetic Cursor (`InteractiveCursor`)
- Center dot: 8px cyan circle with `mix-blend-mode: difference` and `box-shadow: 0 0 22px var(--color-cyan-bright)`.
- Follower ring: 38px outer ring smoothed with Framer Motion spring physics (`stiffness: 420, damping: 36`).
- Expanding hover state on interactive links/buttons (ring widens to 54px).
- Disabled automatically on mobile/touch devices.

### 4.3 Product & Artwork Cards (`ProductCard`)
- 1px border with glassmorphism gradient fill.
- Aspect ratio 4:5 image well.
- Hover sweep effect: diagonal linear light beam traversing card (`transform: translateX(140%)`).
- Reactive radial mouse follow glow inside card background.
- Price badge, edition badge, quick preview trigger, wishlist icon, and "Add to Cart" / "Visualize" actions.

### 4.4 Button Styles
- **Primary Button (`btn primary`):** Vibrant cyan-to-violet gradient, high contrast dark text, 0 0 38px glow, translateY(-3px) on hover.
- **Ghost Button (`btn ghost`):** Translucent white surface (`rgba(255, 255, 255, 0.045)`), 1px border, high-contrast white text.
- **Outline Action Button (`btn outline`):** Precision 1px border with chamfered clip-path (`polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)`).

### 4.5 Modals & Slide-out Panels
- Dark glass backdrop with blur `16px`.
- Subtle cyan/violet border accent with ESC key and click-outside dismissal.

---

## 5. Motion & Physics Standards

- **Lenis Smooth Scroll:** `lerp: 0.08`, `smoothWheel: true`.
- **GSAP ScrollTrigger Reveals:**
  ```javascript
  gsap.fromTo(element, 
    { autoAlpha: 0, y: 42 }, 
    { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" }
  );
  ```
- **Framer Motion Micro-Interactions:**
  - Card Hover: `{ y: -8, scale: 1.01, transition: { duration: 0.25, ease: "easeOut" } }`
  - Spring Physics: `{ type: "spring", stiffness: 350, damping: 28 }`

