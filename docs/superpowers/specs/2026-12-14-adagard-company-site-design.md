# Adagard company site: design

## Intent
Turn the single landing page about independent-living monitoring into the site of an electronics and
software product development company, with the same offer and page flow as the SRQ Robotics site.
Aegis, a medical vest, is the product Adagard is currently working on.

## Goals
- Offer all six SRQ services: PCB Design, Embedded & IoT, Sensor Fusion & DSP, Mobile Apps,
  Full-Stack & Dashboards, Simulations (plus managed manufacturing, mentioned in the process).
- Cover the six industries: Wearables & Health, Trackers & IoT, Sports, Industrial, Audio, AgriTech.
- Keep Adagard's current style (paper, teal, type, pill buttons, masked headings).
- Tease Aegis without revealing it.

## Non-goals and anti-goals
- No blog, project case studies or capabilities PDF.
- No invented proof: no testimonials, client names, stats, awards, years, offices or certifications.
- No SRQ text or images. All copy is written for Adagard.
- No Aegis specifications, sensors, medical claims, dates or full product view.

## Pages
- `/` : hero, three strengths (ultra-low power, miniaturisation, RF), six services, Aegis teaser,
  technology strip, five-phase process (Scope, Design, Prototype, Validate, Manufacture), FAQ,
  closing call to action.
- `/services` : the six services with their capabilities, one anchored section each.
- `/industries` : the six industries.
- `/about` : who Adagard is and how it works.
- `/contact` : email to contact@adagard.com.
- Shared header and footer across all pages. Metadata, JSON-LD and sitemap updated to the new positioning.

## Aegis teaser
Drawn in code (SVG and CSS, no new dependency), advanced by scroll: a vest silhouette in darkness,
a teal edge light tracing part of the outline, a few cropped close-ups. Labelled "Aegis, a medical
wearable, in development". With reduced motion it shows as a still image.

## Approaches
1. Adagard style plus a scroll-driven Aegis reveal. Keeps the brand. **Chosen.**
2. SRQ's dark look on Adagard. More dramatic, but drops the brand style.

## Builder's calls (correct any of these)
- Services pages are anchored sections, not six separate detail pages.
- FAQ answers avoid anything unconfirmed: no prices, timelines, locations or certifications.
- "Book a call" becomes an email link, since there is no booking system.
- The waitlist form currently discards addresses. It is replaced by an email link for Aegis updates.
- Current independent-living sections (Problem, Approach) are removed.

## Check
`npm run build` and `npm run lint` pass; pages viewed at desktop and mobile widths.
