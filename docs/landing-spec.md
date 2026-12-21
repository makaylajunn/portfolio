# Landing page spec — Updating Landing Page

**Last updated:** 2025-12-19 (Eastern)  
**PR:** [portfolio-v01 #1](https://github.com/makaylajunn/portfolio-v01/pull/1)  
**Preview:** https://portfolio-v01-git-cursor-landing-hero-work-dd2d-alleluia.vercel.app  
**Repo:** `portfolio-v01` — design system: `.cursor/rules/design-system.mdc`, `app/globals.css`

---

## Goals

1. Rebuild **home** with **hero** + **work** (CarePortal first); more work cards later.
2. **Desktop:** Hero-only on load, one scroll step to work + divider; **no scroll-snap** (continuous document scroll after expand); content rail **max 1000px** (`--max-width-layout-landing`).
3. **Mobile:** Hero in viewport; work below; touch-specific layout and animation (see below).
4. All UI uses **design-system tokens** — no ad-hoc hex/spacing.
5. **Site content rail:** all pages use **`CONTAINER`** / **`max-w-layout-landing`** (`62.5rem` / 1000px) + `px-6 md:px-10` — about, case studies, fun, work, contact footer inner rail, nav pill.
6. **Sitemap.xml** — add when layout is finalized (user will request).

---

## Figma (Portfolio file)

| Area | Link | Node |
|------|------|------|
| Hero frame | [Figma](https://www.figma.com/design/OrQnC0sAwZ1qEf5ws64wMZ/Portfolio?node-id=2618-17565) | `2618:17565` |
| Hero tagline | [Figma](https://www.figma.com/design/OrQnC0sAwZ1qEf5ws64wMZ/Portfolio?node-id=2628-791) | `2628:791` |
| Hero subtext | [Figma](https://www.figma.com/design/OrQnC0sAwZ1qEf5ws64wMZ/Portfolio?node-id=2628-792) | `2628:792` |
| Work / CarePortal | [Figma](https://www.figma.com/design/OrQnC0sAwZ1qEf5ws64wMZ/Portfolio?node-id=2645-162) | `2645:162` |

Cloud agents need **Figma MCP auth** in this Project (separate from local Cursor).

---

## Desktop `(hover: hover)` + `min-width: 48rem`

- **Load:** Hero only on first paint — `.home-hero-viewport` **`min-height: 100svh`**, content centered, `overflow: clip`, no work peek below fold.
- **Scroll (Figma `2618:17563` / `2645:159`):** Desktop **split → collapse** on first wheel/key intent (~**600ms** soft ease-out, **FLIP** + **WAAPI** `transform` on hero + `.home-landing-body`; layout commits before play; **`commitStyles`** before clearing transforms to avoid end jump; easing **`cubic-bezier(0.32, 0.72, 0, 1)`**; `overflow-anchor: none`; stable scrollbar gutter — no `overflow: hidden` on `html` during animate). Trailing trackpad deltas swallowed ~**140ms** after start. Reverse at **scrollY 0** + scroll up (**one** motion). Logo / return top: **one** timeline (scroll + expand). Nav: collapse (**600ms**) then section scroll. Hash on load **collapsed**. **Mobile:** unchanged.
- **CarePortal impact (Figma `2645:130`):** Bordered card (`border-ink`, `rounded-2xl`, `p-4 sm:p-6`) with media → **24px** Lora outcome + **18px** lead paragraph → spec rows (**DURATION / ROLE / SCOPE / LINKS**, mono labels + shared value column) → **SCOPE** as pill chips → **LINKS** left-aligned vertical stack (mono uppercase + →).
- **Hero (Figma `2618:17565`):**
  - **Tagline row (`2628:791`):** Portrait `2655:16879` (~156×219px → `9.75rem` col) left; tagline text `2618:17566` right — **52px Lora / line-height 1.4 / letter-spacing 0** via `--text-landing-tagline` (`3.25rem`) + `lg:text-landing-tagline` on pointer headline only. Applied in CSS at **`(hover: hover)` and `min-width: 64rem`** on `.hero-hover-stack` only — **do not** change mobile `.hero-touch-intro` clamp. Ink `#403A3A`; max width **773px** (`48.3125rem`). Row inset **`pl-16`** → grid `padding-left: 1rem` at `lg+`.
  - **Tagline line breaks (desktop hover/static only):** exactly **3 lines** (`.hero-landing-tagline-line`), not the mobile 5-line intro:
    ```
    I design emotionally attuned,
    psychology-driven solutions for
    complex, trust-driven systems.
    ```
    Line 1 ends after *attuned,*; line 2 ends after `for ` (trailing space); line 3 is the strong complex/trust phrase. Hover: emoji on line 1 *attuned*, marker on line 2 *psychology-driven*, complex animation on line 3.
  - **Subtext row (`2628:792`):** Flex row, `justify-between`, gap **20px** (`1.25rem`). Bio `2624:72` left — Plus Jakarta **18px** / **`1.125rem`** (`--text-body-lg`, **not** `18pt`), **line-height 1.7** (`--text-body-lg--line-height`); pointer via `.hero-subtext-hover` / `.landing-hero-bio--pointer`. `#737373` (`--color-landing-bio`); max **828px** (`51.75rem`). **`HeroSubtextIllustration`** (bunny / `hero-subtext-illustration.svg`) **to the right** of the paragraph (`flex: 0 0 9.64375rem`, ~154×79), visible only `(hover: hover)` + **`min-width: 64rem`** — not stacked below bio on desktop. Pointer: **`cursor: zoom-in`** on the thumbnail; click opens native **`<dialog>`** lightbox: panel **hugs** content (`width: fit-content`), **1.5rem padding on all sides between panel border and image**, image **500px** wide with intrinsic height (`object-contain`); close control top-right in padding zone; backdrop / Escape; `aria-label="View illustration larger"`.
  - **Vertical rhythm:** **60px** between tagline block and subtext row (`row-gap: 3.75rem` at `lg+`).
  - **Behaviors (unchanged):** `HeroHeadline` hover read + emoji cluster above *emotionally attuned*; no desktop scroll-snap; `LANDING_CONTAINER` / `--max-width-layout-landing` (1000px).
- **Work:** CarePortal featured block; two-column layout at `lg+`; placeholders OK for project media / press URLs until assets land.

---

## Mobile `(hover: none)` / narrow

### Hero layout

Reference: `media/hero-touch-layout-mobile.png` — centered stack: portrait, tagline, subtext; nav pill not overlapping copy.

- **Grid (from frame 0):** Row 1 = **portrait** (centered); row 2 = full-width **tagline** (`text-align: center`); row 3 = **subtext** (`text-align: center`, max-width ~36rem). Bio row stays in layout while subtext is `opacity:0` during tagline intro — **no** collapse jump.
- **Position:** Hero block **below fixed nav** (`flex-start`); **hero-only first paint** — `.home-hero-viewport` **`min-height: 100svh`** with tuned inner gaps/portrait size so **only the hero block** is visible before scroll (work below fold).
- **Nav clearance:** `padding-top: calc(safe-area-inset-top + 10rem)` on `.home-hero-viewport` (**≥160px** below viewport top to hero copy).
- **Scroll:** Natural document scroll on touch — **no** scroll-snap on hero/work (`scroll-snap-type: none` on `html`); `scroll-padding-top` on landing for in-page nav so `#work` label/divider clears the floating pill.
- **Work handoff spacing:** `.home-work-handoff` uses **2rem** top padding on touch; `#work` gets `scroll-margin-top` under nav when jumped-to. Scrolling reveals work with room under nav without crushing the WORK label.
- **Spacing:** **~1.125rem** row gap between portrait, tagline, and subtext (tighter on short viewports).
- **Type:** Tagline `hero-touch-intro` clamp **~10% larger** than pre–`fda63a3` (`/10.65` fluid divisor on landing slot; tuned so **emotionally-attuned,** stays `nowrap` at **375px**). Bio **`--text-base` (16px)** with **line-height ~1.6** on touch (overrides legacy tiny cqi subtext clamp in landing bio slot).
- **Icons (touch):** **20×20** (`size-icon-md` / `--spacing-icon-md`) — nav pills, logo sparkle, section title marks (`SectionLabel`, WORK on landing).
- **No** “here’s my work” doodle in hero; **no** subtext illustration on touch (desktop only).

### Touch animation order

1. **Portrait** visible first (~520ms lead before tagline steps).
2. Tagline — **six** animation stages (one line each). Center-aligned; `nowrap` per line where possible:
   ```
   I design
   emotionally-attuned,
   psychology-driven
   solutions for
   complex, trust-driven
   systems.
   ```
   Faces pin at line 2; yellow marker on **psychology-driven** at line 3. Lines 5–6 **`hero-complex`** semibold with separate reveal; **jump + shine** starts when **line 5** appears (same moment as `complex, trust-driven`), continuing letter indices through line 6.
3. **Then:** subtext fade-in (portrait remains visible).

`prefers-reduced-motion` → static copy.

### Work — CarePortal stack order

1. Logo  
2. Title  
3. Duration / dates  
4. View memories CTA (16px directly below duration/dates)  
5. Subtext (org + what I did)  
6. Three press links  

---

## Navigation (mobile touch)

- **Active pill:** gradient + label inside clipped capsule (no outer rectangle bleed).
- **Inactive:** icon circle.
- **Bug to watch:** stale square fill on **previous** CTA after switching — fix in progress on PR #1.
- Do **not** remove gradient+label on tap; only fix clipping/focus ghost states.

---

## Assets

| Asset | Use |
|-------|-----|
| Hero portrait SVG | `/images/landing/` (in repo on PR) |
| CarePortal logo SVG | Work section mark |
| Memories | Carousel placeholders until photos + captions |
| Bunny subtext art | Desktop `lg+` only |

User delivers: **SVG** + Figma link + slot label in chat.

---

## Explicit don’ts

- Don’t re-add desktop scroll-snap while changing mobile.
- Don’t re-add hero “here’s my work” doodle without user ask.
- Don’t use one-off colors outside tokens.
- Don’t merge PR without user review.

---

## Open / later

- [x] Desktop hero Figma pass (`2618:17565`, `2628:791`, `2628:792`) — Dec 2025
- [ ] More work section cards
- [ ] Press link real URLs
- [ ] Project hero UI image (replace placeholder)
- [ ] Memories real images + captions
- [ ] `sitemap.ts` when layout final
- [ ] Mobile QA sign-off after portrait-first stack + complex timing pass

---

## Prompt template (copy into new chats)

```
Scope: [mobile only | desktop only | both]
Anchor: Library landing-spec.md + PR #1
Change: [one outcome]
Acceptance: [what to verify on preview]
Don’t touch: [list]
```

Continuing work: **“Follow Library `landing-spec.md`; task: Landing hero and work on PR #1.”**