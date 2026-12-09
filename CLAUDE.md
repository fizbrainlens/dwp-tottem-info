# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A touch-screen **information totem (kiosk)** app for the IQOS presence at DWP (an event). It shows an interactive venue map, a "Program Privileges" video, and a 3-day stage rundown. It was scaffolded from the Brainlens Neon starter kit — the README describes that starter, not this app. The Neon/Drizzle/next-safe-action/bcrypt pieces (`src/db/`, `src/lib/safe-action.ts`, `drizzle.config.ts`) are leftover starter scaffolding: there is no schema and no page uses the database or server actions.

## Commands

```bash
npm run dev          # next dev (http://localhost:3000)
npm run build        # next build
npm run lint         # biome check (lint + format check)
npm run check:fix    # biome check --write (auto-fix lint + format)
npm run format       # biome format --write
```

There is no test suite. Biome (not ESLint/Prettier) is the linter/formatter; it uses **tab indentation**. `next.config.ts` sets `allowedDevOrigins: ["192.168.1.10"]` so the dev server can be opened from the physical kiosk device on the LAN.

## Architecture

- **Next.js 16 App Router, React 19, Tailwind v4** (theme tokens in `src/app/globals.css` via `@theme inline`). Path alias `@/*` → `src/*`.
- **Kiosk hardening lives in the root layout** (`src/app/layout.tsx`), wrapping every page:
  - `IdleTimeoutProvider` → `useIdleTimeout(80000)` redirects to `/` after 80s without input.
  - `DisableRightClick`, `DisableZoom` (blocks ctrl+wheel / ctrl +/-), and a viewport with `userScalable: false`.
  - `FooterPeringatan` (the 21+ health warning footer) is rendered on every page.
- **Sub-views are selected by query string, not nested routes.** Each top-level page is a client component that reads `useSearchParams()` and conditionally renders one component:
  - `/map?page=<key>` → one `MapCanvas` for every key, so it stays mounted and animates (zoom ×4) to the location in `src/components/maps/locations.ts`; unknown/missing key shows the whole map. Keys include `stage1`, `regbooth`, `houseofiqos`, `drumnbus`, etc.
  - `/rundown?day=day1|day2|day3` → `DayRundown` rendering that day from `src/components/rundown/rundown-data.ts` (falls back to `MainRundown`). The rundown is data, not images: edit set times/line-up there (start time only; changeover/prep omitted; `moment: true` = highlighted non-DJ slot).
  - Adding/editing a map location = one entry in `LOCATIONS` (`src/components/maps/locations.ts`): title, icon, popup copy, optional `highlight` / `points` / `pointItems` / `tnc`, and `hotspot` (% of `/2026/map-tottem-crop.png`; omit if not on the map). Add the key to `LEGEND_KEYS` to show it in the legend. Main-map hotspots and the legend are derived from this file.
- **2026 design system** (Curious Beats x DWP) lives in `src/app/globals.css`: `tottem-*` color tokens and the custom utilities `bg-tottem` (page background), `tottem-pill` (black glowing pill button), `tottem-round` (cyan→purple round back/close button) and `tottem-headline`. Shared pieces: `MainNavButton`, `MapsButton`, `BackButton`. Layout is pixel-tuned for a 1080×1920 portrait screen.
- **Map** (`MapCanvas.tsx`, `react-zoom-pan-pinch`): pan + pinch zoom (scale 1–4) at all times. Selecting a location (legend or hotspot) animates its hotspot to a fixed focus point; the white `LocationCard` follows the hotspot at a constant size (positioned from `onTransformed`), and a "View full map" button replaces "Back to menu" while zoomed. The empty margin around the map is computed from the outermost hotspots, so editing hotspots can change it. A drag that ends on a hotspot does not open it.
- **Responsive: kiosk vs mobile.** The `kiosk:` variant (`@custom-variant` in `globals.css`, `min-width: 1080px`) holds the original pixel-tuned totem layout; unprefixed classes are the phone layout. When editing a size, change the `kiosk:` value for the totem and the bare value for mobile. JS checks use `useKiosk()` / `isKioskViewport()` from `src/hooks/useKiosk.ts` (server render = kiosk). On mobile the map window is full-width in the page flow with the `LocationCard` (`compact`) below it, the legend is a 2-column in-flow grid, pages scroll with `pb-footer` room for the fixed 21+ footer, and the 80s idle redirect is off.
- **Content is mostly images** in `public/` (backgrounds, button PNGs, text-as-image headings, `popup/`, `mapzoom/`, `icon/`). Layout is tuned for a large portrait display with fixed pixel sizes/absolute positioning (`lg:` variants for the big screen).
- **Fonts**: local IQOS fonts in `src/fonts/` exposed as CSS vars `--font-iqos` / `--font-iqos-breathing` and used via `font-iqos` classes.
