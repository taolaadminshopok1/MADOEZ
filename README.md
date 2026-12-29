# Lê Khả Định Quốc — Bakicode // MADOEZVN LAB

<p align="left">
  <img src="./public/brand/bakicode-logo.svg" alt="BAKICODE — MADOEZVN LAB" width="240" />
</p>

Personal engineering portfolio for **Lê Khả Định Quốc (Bakicode / MADOEZVN)** built with **Next.js 15 (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, and **Framer Motion**. Engineered as a monochrome obsidian + `#DC2626` crimson showcase and deployed automatically as a static bundle (`output: 'export'`) to **GitHub Pages**.

- **Live Site:** [https://taolaadminshopok1.github.io/MADOEZ/](https://taolaadminshopok1.github.io/MADOEZ/)
- **GitHub:** [@taolaadminshopok1](https://github.com/taolaadminshopok1)

## Key Features (V2.0 + MotionSites Craft)

- **Unified Shield-B Brand Identity:** Verbatim faceted shield `B` emblem across [`src/components/BakicodeLogo.tsx`](src/components/BakicodeLogo.tsx), [`src/app/icon.svg`](src/app/icon.svg), and [`public/brand/bakicode-logo.svg`](public/brand/bakicode-logo.svg), subpath-safe on both `/` and `/MADOEZ/`.
- **Obsidian VFX & Motion Engine:**
  - Session-scoped `BootPreloader` with SVG `pathLength` stroke drawing, `#DC2626` laser scanline, split-curtain reveal, and `Skip [ESC]`.
  - `devicePixelRatio`-aware `ObsidianFieldCanvas` with crosshair ticks, desktop proximity telemetry links, and calm mobile pulse wave.
  - Zero-re-render dual-layer `SpotlightCard` (`--mx`, `--my`, top specular hairline, `3deg` max GPU micro-tilt), `MagneticButton`, liquid-glass gradient hairline navbar rim, `.btn-roll` text-roll primary CTA with rotating arrow chip, and `.btn-metal` liquid-metal sweep shine button.
  - Orvante-inspired scroll-linked word-by-word `EngineeringManifesto`, seamless monochrome `TechMarquee`, viewport-triggered `CountUpMetric` KPIs, top scroll progress beam, and desktop right-edge section telemetry HUD (`01 // HERO` → `05 // CONTACT`).
- **Interactive Engineering Showcase:**
  - Real Hero CLI (`InteractiveTerminal`) supporting `help`, `whoami`, `neofetch`, `stack`, `vniac`, `hyperxdld`, `projects`, `open <id>`, `socials`, `clear`, history (`↑`/`↓`), and `Tab` autocomplete.
  - Animated SVG `ArchitectureDiagram` pipelines with `stroke-dashoffset` packet beams and interactive node inspection for **VNIAC v2.2.0** (Combat-Only), **HyperXDLD v7.0 Pro**, and **BakiFs Client**.
  - Filterable catalog of all 8 projects with structured bilingual `challenge`, `architecture`, verified `highlights` (`96/96` core unit tests on VNIAC v1.0.1 + expanded v2.2.0 audits), live `statusBadge` pills, and `←`/`→` keyboard-navigable Case Study Drawer.
  - `CommandPalette` (`Ctrl+K` / `Cmd+K`), 6-track inline SVG spectrum `MusicWidget`, live `HcmcClock` (ICT / UTC+7), and full **VI / EN** toggle.

## Project Structure

```text
.github/workflows/deploy.yml   # Automated GitHub Pages CI/CD
public/
├── .nojekyll                  # Disables Jekyll so _next/ serves cleanly
├── brand/bakicode-logo.svg    # Standalone Shield-B lockup SVG
└── og-image.svg               # OpenGraph banner SVG
src/
├── app/
│   ├── globals.css            # Obsidian tokens, liquid-glass, btn-roll, marquee, packet beams
│   ├── icon.svg               # Verbatim Shield-B favicon (icon / shortcut / apple)
│   ├── layout.tsx             # Subpath-safe SEO/OG metadata & Vietnamese Google Fonts
│   └── page.tsx               # App Router entry
├── data/profile.ts            # Bilingual data for identity, stats, stack, 8 projects, timeline, playlist
├── lib/motion.ts              # Shared springs, reveal variants & safe clipboard helper
└── components/                # Modular UI components (Hero, BentoGrid, Terminal, Diagrams, Modal, etc.)
```

## Development & Verification

```bash
npm install
npm run dev                        # http://localhost:3000
npx tsc --noEmit                   # Strict TypeScript check (0 errors)
npm run lint                       # ESLint check (0 errors / warnings)
npm run build                      # Root static export -> out/
GITHUB_ACTIONS=true npm run build  # Subpath /MADOEZ static export -> out/
```

## Deployment

- **GitHub Pages (configured):** Every push to `main` runs `.github/workflows/deploy.yml` (`npm ci` → `npm run build` with `GITHUB_ACTIONS=true` → `touch ./out/.nojekyll` → `upload-pages-artifact@v3` → `deploy-pages@v4`).
- **Cloudflare Pages / Vercel:** Connect the repo with build command `npm run build` and output directory `out`.

## Optional Dedication Badge

In `src/components/ContactFooter.tsx`, uncomment the marked block:

```tsx
// Optional personal dedication badge: Kin Yêna
```

---

© 2026 Lê Khả Định Quốc (Bakicode • MADOEZVN). Engineered with precision.
