# Lê Khả Định Quốc — Bakicode // MADOEZVN LAB

<p align="left">
  <img src="./public/brand/bakicode-logo.svg" alt="BAKICODE — MADOEZVN LAB" width="240" />
</p>

Personal engineering portfolio built with **Next.js 15 (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, and **Framer Motion**. Styled around a monochrome obsidian + `#DC2626` crimson Bento system and exported cleanly as a static bundle (`output: 'export'`).

## Highlights

- **Unified Brand Identity:** Faceted shield `B` emblem across [`src/components/BakicodeLogo.tsx`](src/components/BakicodeLogo.tsx), [`src/app/icon.svg`](src/app/icon.svg) (`icon`, `shortcut`, `apple`), and [`public/brand/bakicode-logo.svg`](public/brand/bakicode-logo.svg).
- **Monochrome Obsidian Design System:** `#050505` void canvas, matte `#0A0A0C` depth layers, 24px dot-grid overlay, subtle noise texture, metallic silver `#BFC3CA`, crimson `#DC2626`, and pointer-tracking spotlight cards.
- **Bilingual Support (`VI / EN`):** Defaults to Vietnamese with instant switching to English and hydration-safe persistence.
- **Interactive Telemetry Terminal & Command Palette:** Tabbed hero readout (`identity.json`, `vniac.log`, `telemetry.sh`) reflecting verified `96/96` core unit tests (expanding in VNIAC Checkpoint v2.2.0), plus a keyboard-driven `Ctrl+K` / `Cmd+K` palette.
- **Filterable Project Catalog & Case Study Modal:** All 8 flagship, open-source security, and ecosystem projects with inline SVG system schematics and links to real public repositories (`vniac-web`, `blogin-plugin`, `vfesp-plugin`, `antixag-plugin`).
- **Curated Focus Playlist Deck:** 6-track visual equalizer deck linking directly to YouTube & Spotify search (zero broken MP3 dependencies).
- **Scroll-Linked Engineering Timeline:** Milestones from `04–08/2026` through the `2027 Roadmap`.

## Tech Stack

- **Framework:** Next.js 15 (App Router, `output: 'export'`, `images: { unoptimized: true }`)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **Motion:** Framer Motion (respects `prefers-reduced-motion`)
- **Icons & Graphics:** Lucide React + custom inline vector SVGs
- **Typography:** `Plus Jakarta Sans` (Vietnamese supported) + `JetBrains Mono`

## Project Structure

```text
public/
├── brand/bakicode-logo.svg  # Standalone lockup SVG
└── og-image.svg             # OpenGraph preview banner
src/
├── app/
│   ├── globals.css          # Obsidian tokens (#050505, #0A0A0C, #BFC3CA, #DC2626)
│   ├── icon.svg             # Verbatim shield favicon (icon / shortcut / apple)
│   ├── layout.tsx           # Viewport, fonts, SEO & OpenGraph metadata
│   └── page.tsx             # Entry mounting PortfolioApp
├── data/
│   └── profile.ts           # Bilingual identity, stats, stack, projects, timeline, playlist
└── components/
    ├── BakicodeLogo.tsx     # Verbatim mark & lockup logo component
    ├── BentoGrid.tsx        # 12-column metrics, tech matrix, setup & music deck
    ├── CommandPalette.tsx   # Ctrl+K / Cmd+K quick launcher
    ├── ContactFooter.tsx    # Contact Bento hub & footer (optional dedication toggle)
    ├── Hero.tsx             # Split hero & interactive telemetry terminal
    ├── InlineCodeText.tsx   # Inline monospace chip renderer
    ├── LanguageContext.tsx  # Hydration-safe VI / EN context
    ├── MusicWidget.tsx      # Visual spectrum deck + external links
    ├── Navbar.tsx           # Floating glass navbar + scroll-spy + mobile sheet
    ├── PortfolioApp.tsx     # Root client shell & global shortcuts
    ├── ProjectModal.tsx     # Technical Case Study Drawer
    ├── ProjectSchematic.tsx # Inline SVG architecture diagrams
    ├── ProjectsSection.tsx  # Filterable showcase grid
    ├── ScrollProgress.tsx   # Crimson top scroll progress indicator
    ├── SocialIcons.tsx      # Inline GitHub / TikTok / Facebook SVGs
    ├── SpotlightCard.tsx    # Pointer-tracking radial glow wrapper
    ├── Timeline.tsx         # Scroll-linked engineering timeline
    └── ToastContext.tsx     # Clipboard toast notifications
```

## Local Development & Verification

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build    # outputs static bundle to out/
```

## Deployment

### Cloudflare Pages
- **Framework preset:** Next.js (Static HTML Export)
- **Build command:** `npm run build`
- **Build output directory:** `out`

### Vercel
- Import the repository from GitHub.
- **Build command:** `npm run build`
- **Output directory:** `out`

### GitHub Pages
- Deploy the `out/` folder via GitHub Actions. If serving under a subpath (`/<repo>/`), configure `basePath: '/<repo>'` in `next.config.ts`.

## Optional Dedication Badge

Uncomment the marked line inside `src/components/ContactFooter.tsx`:

```tsx
// Optional personal dedication badge: Kin Yêna
```

---

© 2026 Lê Khả Định Quốc (Bakicode • MADOEZVN). Engineered with precision.
