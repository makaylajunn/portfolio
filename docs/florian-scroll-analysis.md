# Florian Boelter — scroll & motion analysis (desktop + mobile)

**Source:** Read-only inspection of live `https://florianboelter.com` (HTML, CSS, JS bundles) on 2026-12-19. Site was reachable via curl with a desktop and mobile User-Agent; no bot block encountered.

---

## 1. Stack

| Layer | Finding |
|--------|---------|
| **Host / build** | Vite-bundled SPA served from `/assets/*`; **Lovable L5e** artifacts (`/__l5e/events.js`, `/__l5e/assets-v1/…`). |
| **UI** | **React** (client entry `/assets/index-D4pd-2Ts.js`), **TanStack Query** (in main chunk). **Radix Slot** patterns in shared utilities. |
| **Smooth scroll** | **Lenis 1.3.30** — full library vendored inside `routes-D51Cb5kx.js` (`window.lenisVersion = "1.3.30"`). **Not** used as the document-level scroller. |
| **GSAP / ScrollTrigger / Locomotive** | **Not present** in fetched bundles (no string matches). |
| **Motion elsewhere** | Custom **“hairline”** SVG line-art runtime (injected via `Function(...)` + `HL.inject`), **WebGL** dither/shader components, **CSS View Transitions** (`startViewTransition` / `viewTransitionName` in routes), IntersectionObserver gates, WAAPI-style rAF loops. |
| **Analytics** | Deferred `__l5e/events.js` with consent/autocapture flags. |

**Scripts on homepage (representative):**

- `/assets/index-D4pd-2Ts.js` (hydration)
- `/assets/routes-D51Cb5kx.js` (page + Lenis + scene logic)
- `/assets/ExpandedWindow-DOObihz-.js` (expanded work windows, motion toggle)
- `/assets/useThemeColors-B9OFk5md.js` (global motion pause / reduced-motion sync)
- Inline boot: `document.documentElement.dataset.js = ''` (enables JS-only reveal styles)

---

## 2. Desktop behavior

### 2.1 Load state & “portfolio scene”

The landing lives under **`[data-portfolio-scene]`** with a React layout effect hook (`function jd` in routes) that drives **`data-scene`** on that node:

| `data-scene` | Meaning |
|--------------|---------|
| `intro` | Hero block vertically centered in (at least) one viewport; work chrome hidden. |
| `entering` / `exiting` | Short transitional states before/after gesture. |
| `active` | Compact hero; work section and pixel side nav visible. |

**Initial state:**

1. Inline script sets `html[data-portfolio-entry=active]` when: URL hash, **reload/back-forward** with `sessionStorage['fb-scene:'+path]==='active'`.
2. Hook then sets `data-scene` to **`active`** if hash, `scrollY > 2`, or `dataset.portfolioEntry === 'active'`; else **`intro`**.
3. One frame uses **`data-scene-instant`** to skip CSS transitions on that first paint.

**Persistence:** `sessionStorage` key `fb-scene:${pathname}${search}` stores `intro` vs `active`.

### 2.2 Document scroll: native + top-of-page gesture hijack

- **No Lenis on `window` / `document`.** Page scroll is **native**.
- **`html { scroll-behavior: smooth }`** globally; disabled when `prefers-reduced-motion: reduce`.
- While **`scrollY ≤ 2`**, the scene hook listens with **`wheel` (passive: false)** and **keyboard** (arrows, Page Up/Down, Space):
  - **Wheel down** in `intro` → `preventDefault` → `entering` → after **600ms** → `active`.
  - **Wheel up** in `active` (with cooldown / debouncing rules) → `exiting` → after **550ms** → `intro`.
- Accumulated wheel delta must exceed **~4px** before triggering; horizontal-dominant wheel ignored.
- If user scrolls past top (`scrollY > 2`), scene **auto-promotes to `active`**.
- During `entering`/`exiting`, further gestures are blocked (~transition duration + 120ms guard).
- **Hash links, focus outside intro, and in-page clicks** can force `active`.

This is **partial scroll hijacking** (only at the document top), not a full smooth-scroll takeover.

### 2.3 Hero / layout motion (CSS-driven)

`portfolio-intro` uses **`min-height: 100svh`** and flex centering in intro; when `data-scene` is set:

- **`height: var(--scene-height)`** and **`padding-top: var(--scene-padding)`** — computed in JS from child heights and **lg** name-artwork token heights (`--name-expanded-height` 416px vs `--name-compact-height` 176px).
- Transitions: **`600ms cubic-bezier(0.22, 1, 0.36, 1)`** on height/padding.
- **`portfolio-name-cutout`**: `transform: translateY(20px) scale(0.42)` when entering/active.
- **`scene-work-window`**: opacity/top reveal with **450ms** easing and staggered delays.
- **`scene-intro-nav`**: fixed left rail (`hidden md:block`); pixel cross/label **step animations** on enter/exit.

No FLIP-style transform inversion on the main hero; motion is **layout + CSS transform on artwork**, not scroll-synced FLIP.

### 2.4 Pinning / snap (main page)

- **No `position: sticky` scene pin** on the hero container for the intro transition.
- **No document-level scroll-snap** on the homepage.
- **`overflow-anchor: none`** on scene-related blocks to avoid scroll anchoring jumps during height changes.

### 2.5 Case-study panels: Lenis + snap assist (desktop pointer fine)

Inside **`.work-editorial-scroll`** modals/panels:

- Lenis instance created only when **`matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)')`** matches.
- Config: **`autoRaf: true`**, **`lerp: 0.12`**, **`syncTouch: false`**; sets **`data-smooth`** on the scroll container (CSS disables native scroll-snap on that element while smooth).
- CSS: **`scroll-snap-type: y mandatory`** from 768px up on `.work-editorial-scroll`; slides **`scroll-snap-align: start`**, **`scroll-snap-stop: always`**, ~`88dvh` slide height.
- After wheel inside Lenis, a **180ms** idle timer runs **`ps()`** — custom snap-to-nearest **`[data-work-slide]`** with velocity/direction heuristics; easing **`duration: 0.7`**, **`easing: t => 1 - (1-t)³`**.

### 2.6 Velocity / easing summary (desktop)

| Mechanism | Easing / feel |
|-----------|----------------|
| Scene height/padding | `cubic-bezier(0.22, 1, 0.36, 1)` ~0.55–0.6s |
| Lenis (work panels) | `lerp: 0.12`; programmatic scroll uses cubic ease-out |
| Global anchor navigation | `scroll-behavior: smooth` on `html` |
| Read-more cursor tip | `translate3d` follow + 140ms opacity/scale |

### 2.7 Ancillary desktop UX

- **“Read more”** floating tip (`read-more-tip`, `data-on`) follows pointer via rAF; toggled by custom events `Uu` / `Wu`.
- **Motion toggle** (`data-motion-toggle`, `useThemeColors`): user pause ↔ `prefers-reduced-motion`; passed into hairline mounts as `still` / `HL.setReducedMotion(true)`.
- **Low-power mode:** heuristic (`pointer: coarse`, width &lt; 900, low memory/CPU) caps concurrent WebGL/hairline boards (3 vs 6).

---

## 3. Mobile behavior

### 3.1 Same bundles, responsive gates

- **Identical JS module graph** for iPhone UA vs desktop UA (no separate mobile chunk).
- Scene intro/exit logic **runs on mobile** (touch listeners mirror wheel rules).

### 3.2 Touch vs wheel at top

- **`touchstart` / `touchmove` (passive: false)** on `window`: swipe **down ≥ 12px** from intro → collapse scene; swipe **up** from active → expand — only when **`scrollY ≤ 2`**.
- Same guards: modal open, `overflow: hidden`, form controls, transitioning states.

### 3.3 Mobile-specific layout / scroll features

| Feature | Mobile |
|---------|--------|
| Side section nav | **`scene-intro-nav` hidden** below `md` |
| Work panel Lenis | **Disabled** (requires hover + fine pointer + ≥768px) → native **`overflow-y-scroll`** + CSS snap |
| Work editorial snap | **`scroll-snap-type: y proximity`** below 768px; **mandatory** at md+ |
| Expanded work UI | Focus trap sets **`touch-action: none`** on body during overlay |
| Performance | Stricter **animation budget** on coarse/low-end devices |

### 3.4 Reduced motion

- **CSS:** `html { scroll-behavior: auto }` under `prefers-reduced-motion: reduce`; scene step animations suppressed via **`[data-scene-instant]`** / transition none rules where applied.
- **JS:** Scene transitions use **0ms** duration when `prefers-reduced-motion` matches (instant state flip).
- **Lenis:** `lerp: 1` (immediate) when reduced motion.
- **Hairline / typewriter:** `ce()` === global **`animationsPaused()`** (manual pause OR system reduce); figures mount with `still` when true.
- **User control:** **Pause animations** button (page-level and inside expanded windows).

---

## 4. Implementation clues

### 4.1 Key attributes

| Attribute | Role |
|-----------|------|
| `data-portfolio-scene` | Root scene container |
| `data-scene` | `intro` \| `entering` \| `exiting` \| `active` |
| `data-scene-instant` | Skip transition one frame |
| `html[data-portfolio-entry=active]` | SSR/hydration hint for active layout |
| `html[data-js]` | Gates `.reveal-pending` opacity/transform |
| `data-work-slide` | Snap targets in case studies |
| `data-smooth` | Lenis active on editorial scroller |
| `data-motion-toggle` | Pause/play animations |
| `data-on` (read-more-tip) | Tip visibility |
| `data-slice-follow` / `data-slice-real` | Parallax/slice footer imagery |

### 4.2 Key classes

- `portfolio-intro`, `portfolio-name-artwork`, `portfolio-name-cutout`, `scene-work-section`, `scene-work-window`
- `work-editorial-scroll`, `work-slide`, `work-slide-hero`
- `reveal-pending` / `reveal-pending-hidden`
- `motion-toggle`, `read-more-tip`, `scene-intro-nav`, `nav-pixel-crosses`

### 4.3 CSS patterns

```css
html { scroll-behavior: smooth; }
.work-editorial-scroll { scroll-snap-type: y proximity; overflow-anchor: none; scrollbar-width: none; }
.work-editorial-scroll[data-smooth] { scroll-snap-type: none; scroll-behavior: auto; }
@media (width >= 768px) { .work-editorial-scroll { scroll-snap-type: y mandatory; } }
[data-scene] .portfolio-intro { height: var(--scene-height); transition: height .6s cubic-bezier(.22, 1, .36, 1); }
```

### 4.4 Inferred JS patterns

1. **Scene controller** — single `useLayoutEffect` with state machine + `sessionStorage` + non-passive wheel/touch at scroll top.
2. **Lenis scoped** — construct/destroy on media query change; nest only inside editorial scrollers; custom snap resolver after wheel end.
3. **Motion budget** — subscribe pattern (`useSyncExternalStore`) for global pause; hairline runtime respects `reducedMotion()`.
4. **Reveal** — elements start `.reveal-pending`; IO or mount triggers typewriter ticks (with optional scroll-linked delay hook `h(delay)`).

---

## 5. Comparison to Makayla’s portfolio (`portfolio-v01` main, desktop hero split)

Designer-oriented deltas only (from `lib/home/desktopLandingSplit.ts` + `globals.css`):

- **Intro mechanism:** Florian uses a **CSS state machine** (`data-scene`) that **reshapes hero height/padding and artwork scale** over ~600ms while keeping **native document scroll**; Makayla uses a **locked split layout** (`home-landing--hero-lock`, 100svh hero) and a **FLIP collapse** on first wheel/keyboard intent, **syncing `window.scrollTo` with transform animation** (~450ms, `cubic-bezier(0.32, 0.72, 0, 1)`).
- **Scroll takeover scope:** Florian **only intercepts wheel/touch when `scrollY ≤ 2`** for intro↔active; Makayla intercepts at the same band for split↔collapsed but relies on **transform-based FLIP**, not container height transitions, before returning to continuous scroll.
- **Smooth-scroll library:** Florian ships **Lenis for in-panel case-study reading** (desktop fine pointer); Makayla’s desktop landing path is **native scroll + WAAPI FLIP**, with **no Lenis** in the hero split module.

---

## Methods & limits

- Fetched: homepage HTML (desktop + mobile UA), `styles-BS1xX9E9.css`, `routes-D51Cb5kx.js`, `index-D4pd-2Ts.js`, `ExpandedWindow-DOObihz-.js`, `useThemeColors-B9OFk5md.js`.
- Did not run a headed browser session; behavior above is from bundle/CSS decompilation and may miss runtime-only branches (e.g. feature flags).
- Source maps were not required; minified names (`jd`, `ds`, `ps`, `ce`) are inferred from usage.