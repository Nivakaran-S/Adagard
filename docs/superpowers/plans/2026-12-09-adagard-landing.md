# Adagard Landing Implementation Plan

**Goal:** One-page Adagard company site.
**Architecture:** Next.js app router, one `app/page.tsx` composing section components in `app/components/`. Tailwind only.
**Spec:** docs/superpowers/specs/2026-12-09-adagard-landing-design.md

## Global Constraints
- No new dependencies. No IP (see spec anti-goals). No Zuu Crew copy/assets. No diagnostic claims.
- Palette: bg #FAF9F4, ink #0B0B0B, accent single deep colour.

## Review Focus
- Logo SVG fails to render or leaks Corel metadata -> verify in browser.
- Form submit does nothing visible -> show confirmation, no network call.
- Mobile nav/overflow at 375px.

### Task 1: Assets + theme
Files: `public/adagard-logo.svg` (copy of Pictures/adagard-logo-3.svg), `app/globals.css`, `app/layout.tsx` (metadata title "Adagard", description).
- [ ] Copy logo, set theme vars, update metadata, run `npm run build` passes.

### Task 2: Sections
Files: `app/components/{Nav,Hero,Problem,Approach,Teaser,Waitlist,Footer}.tsx`, `app/page.tsx`.
- Waitlist is `"use client"`, email input, local `submitted` state, no fetch.
- [ ] Build all, run `npm run lint` and `npm run build`; screenshot at 1280 and 375 via Playwright.
