# AUREVON — Time. Perfected.

An immersive, scroll-choreographed luxury watch digital experience built with **React, TypeScript, Vite, Tailwind CSS, GSAP ScrollTrigger, Lenis, and HTML5 Canvas**.

> **Portfolio Concept Notice:** AUREVON is a fictional haute horlogerie showcase created to demonstrate cinematic product storytelling, high-FPS scroll-controlled frame rendering, and refined digital craftsmanship.

---

## Key Features

- **Critical-First Preloader**: Preloads hero assets (`k1`, `k2`, and `clip1` frames) for immediate entry while progressively streaming `clip2` and `clip3` frames in the background.
- **Reusable `ScrollFrameSequence` Engine**:
  - Bounded-concurrency progressive frame decoding (`WebP` 1600×900 derivatives).
  - Keyframe-first priority queue + closest-loaded-frame fallback (zero blank frames or flicker).
  - Capped device pixel ratio (`maxDpr = 2`) and dirty-check rendering to skip redundant canvas draws.
  - Reverse playback support (dark-to-light Hero emergence), responsive `fit`/`objectPosition`, reduced-motion fallback, and touch-safe drag scrubbing.
- **Signature Exploded View (`Anatomy of perfection.`)**:
  - 120-frame pinned scroll choreography (`clip3`) with continuous forward/reverse assembly.
  - Synchronized technical callouts for domed crystal, rose-gold-toned bezel, skeleton dial, mechanical movement, sculpted case, and dark textured leather strap.
  - Accessible **Assembled — Exploded** slider synced bidirectionally with scroll progress.
- **Editorial Craftsmanship, Video Gallery & Interactive Inspection**:
  - Custom video player with viewport auto-pause, clip switcher, replay, mute toggle, and fullscreen support.
  - Drag-to-scrub inspection canvas with controlled zoom (`1.0×` / `1.55×` / `2.1×`), pan controls, and accessible feature hotspots.
- **Accessible Concierge Demonstration Modal**:
  - Full client-side validation, keyboard focus trapping, `Escape`-to-close, and transparent portfolio demonstration disclosure.

---

## Installation & Development

### Prerequisites
- **Node.js** `>= 20`
- **npm** `>= 10`

### Local Setup

```bash
npm install
npm run dev
```

### Generate Asset Manifest

If you add or update frames in `public/assets/frames/`, regenerate `src/config/assetManifest.ts`:

```bash
npm run generate-manifest
```

### Production Build

```bash
npm run build
npm run preview
```

---

## Asset Structure & Optimization

Original assets supplied in the project root (`clip 1.mp4`–`clip 3.mp4`, `k1.png`–`k4.png`, `clip1-jpg-frames/`–`clip3-jpg-frames/`) are preserved untouched.

Optimized runtime assets live in `public/assets/`:
- `public/assets/frames/clip1/` — 96 WebP frames (`ezgif-frame-001.webp` … `096.webp`)
- `public/assets/frames/clip2/` — 120 WebP frames (`ezgif-frame-001.webp` … `120.webp`)
- `public/assets/frames/clip3/` — 120 WebP frames (`ezgif-frame-001.webp` … `120.webp`)
- `public/assets/images/` — WebP & PNG key visuals (`k1`–`k4`)
- `public/assets/videos/` — MP4 video clips (`clip1.mp4`–`clip3.mp4`)

---

## Customizing Brand Details

All brand copy, colors, navigation links, exploded-view annotations, video gallery metadata, hotspot descriptions, and developer credits are centralized in:

- [`src/config/brand.ts`](src/config/brand.ts)
- [`src/config/assetManifest.ts`](src/config/assetManifest.ts)

Update `BRAND_CONFIG` in `src/config/brand.ts` to customize the brand name, tagline, concierge placeholders, or developer links without altering the animation engine.

---

## Configuring a Real Enquiry Backend

Currently, [`src/components/EnquiryModal/EnquiryModal.tsx`](src/components/EnquiryModal/EnquiryModal.tsx) runs in **Portfolio Demonstration Mode** (`BRAND_CONFIG.concierge.isDemoMode = true`), validating inputs locally without transmitting data.

To connect a production backend (e.g., Resend, Formspree, or a custom REST endpoint):
1. Set `BRAND_CONFIG.concierge.isDemoMode = false` in `src/config/brand.ts` and update `demoNotice`.
2. In `EnquiryModal.tsx` inside `handleSubmit`, replace the local demonstration completion with an `async fetch('/api/enquiry', { method: 'POST', ... })` call and render loading/server-error states accordingly.

---

## Deployment (Vercel / Netlify / Render)

1. Connect the repository to **Vercel**, **Netlify**, or **Render (Static Site)**.
2. Set:
   - **Build Command:** `npm run build`
   - **Publish / Output Directory:** `dist`
3. Deploy — Vite bundles static assets from `public/` automatically into `dist/`.

---

## Credits

**Designed & Developed by Majeti Lasya**
