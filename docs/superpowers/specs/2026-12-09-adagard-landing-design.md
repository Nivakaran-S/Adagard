# Adagard landing site — design (approved 2026-12-09)

**Intent:** One-page company site for Adagard (adagard.com), the company behind the MedVerse project. Layout and style follow the Zuu Crew clone (off-white #FAF9F4, near-black text, one deep accent, editorial headings, generous spacing).

**Goals:** Explain what Adagard is, why it exists, show a "coming soon" teaser, collect interest via a waitlist form.
**Non-goals:** Product specs, backend, CMS, multi-page.
**Anti-goals:** Leaking IP. Nothing from the Aegis proposal / MedVerse folder (sensors, hardware, firmware, algorithms, tiers, regulatory plan, diagrams, renders). No Zuu Crew text/images/logos. No diagnostic claims.

**Approach:** Next.js app router, Tailwind, no new deps. Single `app/page.tsx` composed of section components in `app/components/`. Logo: `adagard-logo-3.svg` copied to `public/`.

**Sections:** Nav, Hero, Problem, Approach (3 principles), Coming soon teaser, Waitlist form (front-end only), Footer.

**Builder's calls:** Placeholder copy written by me. Form does not send/store anything. Tagline says "Adagard" only unless told otherwise.
