# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Hiring managers and recruiters evaluating candidates for Senior or Staff Product Designer roles.
- **Situation and job:** Reviewing a portfolio in a short window to assess product thinking, systems-level craft, real shipped impact, leadership maturity, and whether to reach out for an interview.

## Product Purpose

Personal design portfolio for Makayla Jun, Senior Product Designer. It showcases shipped product work, design leadership, and personal background so hiring managers and recruiters can quickly understand her impact, evaluate her craft in depth through case studies, and get in touch.

## Positioning

Psychology-driven, emotionally attuned design for complex, trust-heavy systems, paired with founding player-coach impact (M.A. in Psychology, 4+ years shipping 0→1 products, legacy redesigns, and accessible design systems at CarePortal, plus mentoring 6 designers and counting).

## Operating Context

- Evaluated on desktop and mobile browsers by busy hiring teams skimming the home page first and drilling into selected case studies (`/work/[slug]`) or the About page (`/about`).
- Connects to external touchpoints: email (`makaylajunn@gmail.com`), LinkedIn (`in/makaylajun`), Substack (`makaylajun.substack.com`), resume PDF (`/makayla-jun-resume.pdf`), press links (White House blog, WSJ, Fox News), and side project PetalTimer (`petaltimer`).

## Capabilities and Constraints

- **Routes:** Home (`/`), About (`/about`), and dynamic case study pages (`/work/[slug]`).
- **Existing tech boundaries:** Next.js App Router, React, TypeScript, Tailwind CSS v4, deployed on Vercel.
- **Strict truthfulness rule:** Never invent metrics, quotes, team details, or copy for unfinished case studies or missing photos; keep placeholders honest until real evidence is provided.
- **Undecided / in-progress items:** Some case study sections (`carepotal-core-experience`, `design-culture`), scrapbook/storybook images, and resume PDF links still contain bracketed placeholders or pending assets.

## Brand Commitments

- **Name:** Makayla Jun.
- **Voice:** Warm, personal, emotionally grounded, and clear—balancing systems rigor with storytelling (e.g., interactive storybook on About, CarePortal memories scrapbook on Home).
- **Existing design system rulebook:** `.cursor/rules/design-system.mdc` and tokens in `app/globals.css` govern the incumbent site.

## Evidence on Hand

- **Home page copy and hero assets:** `lib/home/landing.ts`, `public/images/landing/`, `public/images/home/`.
- **Published / drafted case studies:** `lib/case-studies/data.ts` (`impact-map` with assets under `public/work/impact-map/`; `carepotal-core-experience` and `design-culture` with confirmed headline outcomes and bracketed placeholders for unfinished sections).
- **About story and portraits:** `lib/about.ts`, `public/images/about/portrait.jpg`, `public/images/about/candid.jpg` (storybook era images are currently placeholders).
- **Fun / side project:** `lib/fun/petaltimer.ts`, `public/images/fun/`.
- **Contact and profile metadata:** `lib/profile.ts` (note: verify `/makayla-jun-resume.pdf` exists before promising resume download).
- **Absences not to fabricate:** Unwritten case-study details, team rosters, testimonials, press quotes not linked in the repo, or missing project screenshots.

## Product Principles

- Lead with real outcomes and judgment, not generic UX process templates.
- Treat emotional clarity and systems rigor as inseparable in trust-driven products.
- Keep every metric, quote, and artifact strictly factual—leave gaps explicitly marked rather than inventing filler.
- Respect readers' time with scannable summaries up front and depth on demand.

## Accessibility & Inclusion

- Incumbent standard targets WCAG 2.2 AA (minimum 24×24 CSS px hit targets aiming for 44×44, 4.5:1+ text contrast, semantic heading hierarchy, mobile-first 16px+ body text, and reduced-motion support).
