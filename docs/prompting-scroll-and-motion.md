# Prompting for scroll and motion (portfolio)

Short reference for giving clear direction on landing-style scroll and animation in this Project.

## What to specify (checklist)

1. **Viewport / breakpoint** — e.g. "desktop only `(hover: hover)`", "mobile / touch only", "375px wide phone".
2. **States** — describe **State A** (on load) and **State B** (after interaction). Example: "Hero centered in one viewport" → "Work divider sits Xpx below hero (Figma frame)".
3. **Trigger** — what starts the change:
   - First wheel tick (consumed vs scroll-linked)
   - Any scroll past a threshold
   - Nav click (which pill)
   - Reach `scrollY === 0`
4. **What moves** — list elements separately: what **animates** vs what **scrolls with the document**.
5. **Motion feel** — duration (e.g. 450ms), easing name or curve, "one continuous motion" vs "two beats".
6. **What feels wrong** — stutter, delay before start, jump at end, abrupt start/stop (pick all that apply).
7. **References** — Figma URL + node id; screenshot; optional DevTools snippet.

## Wording that works well

Use explicit behavior, not vibes alone:

| Weak | Stronger |
|------|----------|
| "Smooth scroll" | "First wheel tick **only** plays the layout transition; page does not scroll until it finishes." |
| "Hero moves up" | "Close padding between `.home-hero-viewport` and `.home-work-handoff` to match Figma `2645:159`." |
| "Fix nav" | "Nav pills: **collapse layout first**, then `smoothScrollTo` section; no square gradient flash on tap." |
| "Animate like Figma" | Link frame + node id; call out spacing in px/rem if you know it. |

**Nav vs user scroll:** Say whether programmatic nav should match user scroll or can snap layout then scroll.

**Reduced motion:** "Instant swap when `prefers-reduced-motion`" if you care.

## How to name elements (best → OK)

1. **Figma** — `figma.com/design/...?node-id=2645-159` (we map to `2645:159`).
2. **Stable CSS classes** — e.g. `.home-work-handoff`, `.landing-hero`, `#work`.
3. **Screenshot** — circle or describe position ("floating nav", "WORK label under dotted rule").
4. **DevTools paste** — outerHTML of one node (keep it short) or a unique class list.
5. **React/component names** — when you know them: `LandingWorkSection`, `SiteNav`.
6. **Avoid alone** — "the div under the hero" without class or screenshot (ambiguous after refactors).

Add **`desktop only` / `mobile only`** whenever behavior differs.

## Selecting elements on Vercel preview

There is **no built-in tool** in this chat that lets you click an element on the live **makaylajun.com** or Vercel preview and drop a stable reference into the thread.

**Practical options:**

| Method | Good for |
|--------|----------|
| **Local `npm run dev`** + Chrome DevTools → right‑click → Copy → Copy outerHTML / Copy selector | Exact DOM the code renders |
| **Figma** link to the frame/layer | Layout, spacing, typography intent |
| **Screenshot** (attach in chat) | "This gap", "this flash", alignment |
| **Vercel Preview Comments** (browser overlay on preview) | Pin feedback on a deploy for humans; still re-describe in chat for the agent |
| **This repo** — search class name in GitHub or ask agent to grep `home-work-handoff` | Tying chat to source |

For ongoing landing work, the **[Landing spec](landing-spec.md)** already lists key classes and Figma nodes.

## Example prompt (desktop hero handoff)

```
Desktop only (hover: hover), landing page.

Load: hero centered in 100svh (current behavior).
First wheel tick: consume scroll; animate hero + body so gap matches Figma 2645:159 (~600ms soft ease-out).
After that, normal document scroll. No scroll-snap.

Scroll back to top: at scrollY 0, scroll up again → reverse animation, hero re-centers (one motion, not scroll-then-snap).

Nav: Work/Fun/Contact collapse gap then smooth-scroll; logo smooth-scroll home then re-center hero.

Problems today: stutter mid-animation, ~100ms delay on first tick, jump when animation ends.

Do not change mobile.
```

## Example prompt (mobile nav tap)

```
Mobile / touch only. Nav pills in SiteNav.

On tap, no square gradient flash before active capsule; active state shows 20px icon + label with ~320ms ease.

Classes: .nav-pill, globals.css touch block. Desktop hover nav unchanged.
```

## Scroll & animation glossary (terms to use in prompts)

### Scroll behavior (page-level)

| Term | Meaning | Example wording |
|------|---------|-----------------|
| **Smooth scroll** | Animated scroll position (CSS or JS), not instant jump | "Smooth-scroll to `#work` with scroll-padding for the fixed nav." |
| **Scroll snap** | Browser locks sections to viewport edges | "No scroll-snap on desktop; proximity snap only on mobile hero." |
| **Scroll-jacking** | Page scroll drives custom animation (often disliked) | "Don't hijack scroll; one transition then native scroll." |
| **Scroll-linked / scrubbed** | Progress tied 1:1 to scroll delta | "Scrub hero offset with scroll position from 0 to 200px." |
| **Consumed scroll tick** | First wheel event triggers animation, doesn't scroll yet | "Consume the first tick; only after 450ms allow document scroll." |
| **Scroll threshold** | Animation starts after N px scrolled | "After 80px scroll, fade in the WORK label." |
| **Sticky / fixed** | Element stays in viewport while section scrolls | "Nav pill fixed; content scrolls underneath." |
| **Scroll margin / padding** | Offset for in-page links under fixed UI | "`#work` scroll-margin-top 5.5rem under floating nav." |
| **Parallax** | Layers move at different rates while scrolling | "Background dots move slower than foreground copy." |
| **Pin / stick then release** | Block fixed for a scroll range, then scrolls away | "Pin hero for 100vh, then release into normal flow." |

### Layout transition (hero ↔ body)

| Term | Meaning | Example wording |
|------|---------|-----------------|
| **Collapse / close the gap** | Reduce vertical space between blocks | "Collapse padding between hero and `.home-work-handoff`." |
| **Split / expand** | Reverse: re-open gap, re-center hero | "At scroll top, expand gap and re-center hero in viewport." |
| **Handoff** | Visual transition between sections | "Hero-to-work handoff like Figma 2645:159." |
| **Ride up** | Content moves upward as user scrolls | "Hero rides up; work rises to meet it." |
| **Full-bleed viewport hero** | Hero fills one screen on load | "Hero min-height 100svh, content vertically centered." |

### Motion (how it moves)

| Term | Meaning | Example wording |
|------|---------|-----------------|
| **Ease / easing** | Speed curve over time | "Soft ease-out; no linear start." |
| **Ease-out** | Fast start, gentle stop | "450ms ease-out for collapse." |
| **Ease-in-out** | Gentle both ends | "Re-split with ease-in-out over 600ms." |
| **Spring** | Bouncy overshoot | "Light spring on pill width, no bounce on page scroll." |
| **Duration** | How long the transition runs | "~450ms collapse; respect reduced motion = instant." |
| **Stagger** | Sequential delays per item | "Stagger tagline lines 120ms apart." |
| **FLIP** | Animate after layout swap without jump | "FLIP: commit collapsed layout, invert, animate transform only." |
| **Transform-only** | `translate` / `scale` / `opacity` (GPU-friendly) | "Animate `translateY` only; don't animate padding mid-flight." |
| **Reveal / fade-in** | Opacity or clip appears on scroll | "Reveal WORK label when section enters 20% viewport." |
| **Enter / exit** | In-view vs out-of-view | "On enter: rise 12px + fade; on exit: no animation." |

### Direction (spatial)

| Phrase | Use when |
|--------|----------|
| **Up / upward** | Hero moves toward top of viewport; gap above decreases |
| **Down / downward** | Content moves into view from below; page scroll direction |
| **Into view / out of view** | Linked to viewport intersection |
| **Toward [element]** | Relative to another block | "Work moves up toward hero bottom edge." |
| **Closer / tighter** | Less whitespace between two regions |
| **Apart / split open** | More whitespace; hero re-isolated in viewport |
| **Ahead / behind (z-axis)** | Layering, parallax, not document scroll |
| **Earlier / later in the sequence** | Multi-step intro, not scroll | "Show line 3 after line 2 completes." |

### Triggers & input

| Term | Meaning |
|------|---------|
| **On load / first paint** | Before any user scroll |
| **First wheel / first tick** | Initial scroll intent |
| **Scroll up at top** | `scrollY === 0` and upward delta |
| **Nav click / in-page link** | Programmatic scroll + layout |
| **Hash on load** | `/#work` lands collapsed + scroll |
| **Momentum / trackpad tail** | Ignore deltas after animation starts (~140ms) |

### Problems (name them clearly)

| Symptom | Say this |
|---------|----------|
| Frame drops | "Stutters mid-animation" |
| Wait before start | "Delay / lag on first tick" |
| Pop at end | "Jump or snap when animation finishes" |
| Harsh start/stop | "Abrupt easing" |
| Double motion | "Two-step: layout changes then scroll (should be one)" |
| Wrong layer flashes | "Square gradient flash before rounded pill" |

### Nav-specific

| Phrase | Meaning |
|--------|---------|
| **Collapse then scroll** | Layout transition, then `smoothScrollTo` section |
| **Merged return-to-top** | Scroll home and re-center hero in one eased timeline |
| **Scroll chaining** | Finish A before starting B (or explicitly "parallel") |