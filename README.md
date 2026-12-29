# Lê Khả Định Quốc — Bakicode // MADOEZVN LAB

Personal engineering portfolio built with **Next.js 15 (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, and **Framer Motion**. Engineered as a monochrome obsidian + crimson Bento interface and exported as a static bundle (`output: 'export'`).

## Highlights

- **Monochrome Obsidian Design System:** `#050505` void canvas, 24px technical dot-grid overlay, subtle procedural SVG noise, animated ambient spotlight, and GPU-friendly mouse-tracking radial spotlight cards (`SpotlightCard`).
- **Full Bilingual Support (`VI / EN`):** Defaults to authentic Vietnamese developer copy with seamless runtime switching to English, hydrated safely with zero SSR mismatch.
- **Interactive Live Telemetry Terminal:** Tabbed hero terminal (`identity.json`, `vniac.log`, `telemetry.sh`) with 1-click copy.
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-navigable launcher to jump between sections, open any project case study, copy Discord (`bakicodevn`) or domain (`bakivfac.info`), open GitHub, or toggle language.
- **Filterable Project Catalog & Case Study Drawer:** All 8 flagship, open-source security, and ecosystem projects with custom inline vector SVG architecture schematics (`VNIAC v2.2.0`, `HyperXDLD v7.0 Pro`, `BakiFs Client`, `TITANBOOSTER v4.2`, `BLOGIN v3.0.1`, `AntiESPFreecam`, `AntiXag v2026.1.1 & BLagcore`, `TrollMc.Net & Automation Bots`).
- **Curated Focus Playlist Deck:** Minimalist obsidian turntable/waveform visualizer featuring 6 selectable tracks with direct external YouTube & Spotify links (zero broken MP3 dependencies).
- **Scroll-Linked Engineering Timeline:** Milestones from `04–08/2026` through the `2027 Roadmap`.
- **SEO & Static Ready:** Vietnamese metadata, OpenGraph/Twitter tags, custom geometric `B / Shield-V` SVG favicon (`src/app/icon.svg`), and `public/og-image.svg`.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js 15 (App Router, `output: 'export'`) |
| Language | TypeScript (`strict: true`) |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Motion | Framer Motion (respects `prefers-reduced-motion`) |
| Icons & Visuals | Lucide React + custom inline vector SVGs |
| Typography | `Plus Jakarta Sans` (Vietnamese supported) + `JetBrains Mono` |

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Obsidian design tokens, noise, dot-grid, spotlight CSS
│   ├── icon.svg             # Custom geometric B / Shield-V favicon
│   ├── layout.tsx           # Fonts, SEO, OpenGraph, Twitter Card metadata
│   └── page.tsx             # Entry mounting PortfolioApp
├── data/
│   └── profile.ts           # Bilingual data for identity, stats, stack, projects, timeline, playlist
└── components/
    ├── BrandMark.tsx        # Minimalist geometric SVG monogram
    ├── BentoGrid.tsx        # 12-column metrics, tech matrix, hardware/gaming, music
    ├── CommandPalette.tsx   # Ctrl+K / Cmd+K quick launcher
    ├── ContactFooter.tsx    # Contact Bento hub & monochrome footer
    ├── Hero.tsx             # Split hero & interactive telemetry terminal
    ├── InlineCodeText.tsx   # Lightweight inline monospace pill renderer
    ├── LanguageContext.tsx  # Hydration-safe VI / EN state provider
    ├── MusicWidget.tsx      # Visual equalizer deck + external links
    ├── Navbar.tsx           # Floating glass navbar + scroll-spy + mobile menu
    ├── PortfolioApp.tsx     # Root client shell & global shortcuts
    ├── ProjectModal.tsx     # Slide-over Technical Case Study Drawer
    ├── ProjectSchematic.tsx # Custom SVG engineering diagrams for all 8 projects
    ├── ProjectsSection.tsx  # Filterable showcase grid
    ├── ScrollProgress.tsx   # Crimson top viewport progress bar
    ├── SpotlightCard.tsx    # Pointer-tracking radial glow card wrapper
    ├── Timeline.tsx         # Scroll-linked engineering timeline
    └── ToastContext.tsx     # Clipboard toast notifications
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification & Static Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The production static bundle is emitted to `out/` (`output: 'export'`, `images: { unoptimized: true }`).

## Deployment

### Cloudflare Pages
- **Framework preset:** Next.js (Static HTML Export)
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Node version:** `20` or `22`

### Vercel
- Import the GitHub repository directly.
- Build command: `npm run build`
- Output directory: `out`

### GitHub Pages
- Enable **Settings → Pages → Build and deployment → GitHub Actions**.
- Upload the `out/` directory built with `npm run build` (note: if deploying to a project subpath `https://<user>.github.io/<repo>/`, set `basePath: '/<repo>'` in `next.config.ts`).

## Optional Dedication Badge

In `src/components/ContactFooter.tsx`, uncomment the marked block:

```tsx
// Optional personal dedication badge: Kin Yêna
```

## Links

- **GitHub:** [@taolaadminshopok1](https://github.com/taolaadminshopok1)
- **Discord:** `bakicodevn`
- **TikTok:** [@bakicode_34bf](https://www.tiktok.com/@bakicode_34bf)
- **Domain:** [bakivfac.info](https://bakivfac.info)

---

© 2026 Lê Khả Định Quốc (Bakicode • MADOEZVN). Engineered with precision.
