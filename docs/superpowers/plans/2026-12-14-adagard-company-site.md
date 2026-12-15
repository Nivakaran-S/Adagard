# Adagard company site: plan

Spec: ../specs/2026-12-14-adagard-company-site-design.md
Change after approval: items listed as non-goals (projects, blog, testimonials, stats, clients,
certifications, offices, capabilities PDF) are now included as clearly labelled placeholders.

1. `app/content.ts`: all copy and placeholder data.
2. `app/components/`: Services, Aegis (scroll-driven SVG), Proof, Faq, Cta, Placeholder; `Band` gains `page` (h1).
3. Pages: `/`, services, industries, about, contact, projects, blog, privacy, capabilities.
4. Header, footer, metadata, JSON-LD, sitemap, OG image updated. Old sections deleted.
5. Check: `npm run build`, `npm run lint`, browser at desktop and mobile widths.

Not committed until asked.

Later change: every SRQ page now has a counterpart (detail pages for services, industries, projects, blog; signature engineering; app privacy and terms). Own copy; unknown facts are placeholders.
