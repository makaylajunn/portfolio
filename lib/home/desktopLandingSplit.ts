/** Desktop landing: hero viewport split on load, animated collapse on first intent. */
export const DESKTOP_HERO_LOCK_CLASS = "home-landing--hero-lock";
export const DESKTOP_SPLIT_ANIMATING_CLASS = "home-landing--split-animating";

export const LANDING_SPLIT_DURATION_MS = 600;
export const LANDING_SPLIT_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const DESKTOP_SPLIT_MQ = "(hover: hover) and (min-width: 48rem)";

type Phase = "split" | "animating" | "collapsed";

let phase: Phase = "split";
let animating = false;
let pendingAfterCollapse: Array<() => void> = [];
let gestureBlocking = false;

export function isDesktopLandingSplitContext(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_SPLIT_MQ).matches;
}

export function getHomeLandingMain(): HTMLElement | null {
  return document.querySelector("main.home-landing");
}

export function isLandingSplit(): boolean {
  return phase === "split";
}

export function isLandingAnimating(): boolean {
  return animating;
}

function getMotionNodes(main: HTMLElement) {
  const hero = main.querySelector<HTMLElement>(".home-hero-viewport");
  const body = main.querySelector<HTMLElement>(".home-landing-body");
  const heroInner = main.querySelector<HTMLElement>(".home-hero-viewport > .landing-hero");
  return { hero, body, heroInner };
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Distance body moves up when switching split → collapsed layout (sync measure). */
export function measureCollapseDelta(main: HTMLElement): number {
  const { body } = getMotionNodes(main);
  if (!body) return 0;

  const restoreSplit = main.classList.contains(DESKTOP_HERO_LOCK_CLASS);
  if (!restoreSplit) main.classList.add(DESKTOP_HERO_LOCK_CLASS);
  void main.offsetHeight;
  const splitTop = body.getBoundingClientRect().top;

  main.classList.remove(DESKTOP_HERO_LOCK_CLASS);
  void main.offsetHeight;
  const collapsedTop = body.getBoundingClientRect().top;

  if (restoreSplit) main.classList.add(DESKTOP_HERO_LOCK_CLASS);
  else main.classList.remove(DESKTOP_HERO_LOCK_CLASS);

  return Math.max(0, splitTop - collapsedTop);
}

function measureHeroLift(main: HTMLElement, collapseDelta: number): number {
  const { hero, heroInner } = getMotionNodes(main);
  if (!hero || !heroInner) return collapseDelta * 0.35;
  const excess = Math.max(0, hero.offsetHeight - heroInner.offsetHeight);
  return Math.min(excess * 0.5, collapseDelta * 0.45);
}

function clearMotionTransforms(main: HTMLElement) {
  const { hero, body, heroInner } = getMotionNodes(main);
  for (const el of [hero, body, heroInner]) {
    if (el) el.style.transform = "";
  }
  main.classList.remove(DESKTOP_SPLIT_ANIMATING_CLASS);
}

function commitCollapsed(main: HTMLElement) {
  main.classList.remove(DESKTOP_HERO_LOCK_CLASS, DESKTOP_SPLIT_ANIMATING_CLASS);
  clearMotionTransforms(main);
  phase = "collapsed";
}

function commitSplit(main: HTMLElement) {
  main.classList.add(DESKTOP_HERO_LOCK_CLASS);
  clearMotionTransforms(main);
  phase = "split";
}

function easeOut(t: number) {
  return 1 - (1 - t) ** 3;
}

function runTransformAnimation(
  main: HTMLElement,
  from: { body: number; hero: number },
  to: { body: number; hero: number },
  onComplete: () => void,
) {
  const { hero, body, heroInner } = getMotionNodes(main);
  if (!body || !hero) {
    onComplete();
    return;
  }
  const bodyEl = body;
  const heroEl = hero;

  if (prefersReducedMotion()) {
    onComplete();
    return;
  }

  animating = true;
  gestureBlocking = true;
  main.classList.add(DESKTOP_SPLIT_ANIMATING_CLASS);

  const start = performance.now();

  function frame(now: number) {
    const t = Math.min(1, (now - start) / LANDING_SPLIT_DURATION_MS);
    const p = easeOut(t);
    const bodyY = from.body + (to.body - from.body) * p;
    const heroY = from.hero + (to.hero - from.hero) * p;
    bodyEl.style.transform = `translate3d(0, ${bodyY}px, 0)`;
    heroEl.style.transform = `translate3d(0, ${heroY}px, 0)`;
    if (heroInner) heroInner.style.transform = `translate3d(0, ${heroY * 0.15}px, 0)`;

    if (t < 1) {
      requestAnimationFrame(frame);
    } else {
      animating = false;
      onComplete();
      window.setTimeout(() => {
        gestureBlocking = false;
      }, 160);
    }
  }

  requestAnimationFrame(frame);
}

export function collapseLandingSplit(onComplete?: () => void) {
  const main = getHomeLandingMain();
  if (!main || !isDesktopLandingSplitContext()) {
    onComplete?.();
    return;
  }
  if (phase === "collapsed") {
    onComplete?.();
    return;
  }
  if (animating) {
    if (onComplete) pendingAfterCollapse.push(onComplete);
    return;
  }

  const delta = measureCollapseDelta(main);
  const heroLift = measureHeroLift(main, delta);

  runTransformAnimation(
    main,
    { body: 0, hero: 0 },
    { body: -delta, hero: -heroLift },
    () => {
      commitCollapsed(main);
      const queue = pendingAfterCollapse;
      pendingAfterCollapse = [];
      onComplete?.();
      queue.forEach((fn) => fn());
    },
  );
}

export function expandLandingSplit(onComplete?: () => void) {
  const main = getHomeLandingMain();
  if (!main || !isDesktopLandingSplitContext()) {
    onComplete?.();
    return;
  }
  if (phase === "split") {
    onComplete?.();
    return;
  }
  if (animating) return;

  const delta = measureCollapseDelta(main);
  const heroLift = measureHeroLift(main, delta);

  runTransformAnimation(
    main,
    { body: 0, hero: 0 },
    { body: delta, hero: heroLift },
    () => {
      commitSplit(main);
      onComplete?.();
    },
  );
}

/** Nav / hash: collapse with animation (or instant) before measuring scroll targets. */
export function ensureDesktopLandingCollapsed(fn: () => void) {
  if (!isDesktopLandingSplitContext() || phase === "collapsed") {
    fn();
    return;
  }
  collapseLandingSplit(() => {
    requestAnimationFrame(() => requestAnimationFrame(fn));
  });
}

export function initLandingSplitPhaseFromHash() {
  if (!isDesktopLandingSplitContext()) return;
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return;
  const main = getHomeLandingMain();
  if (!main) return;
  if (prefersReducedMotion()) {
    commitCollapsed(main);
    return;
  }
  commitCollapsed(main);
}

export function handleLandingWheel(event: WheelEvent) {
  if (!isDesktopLandingSplitContext()) return;

  if (gestureBlocking || animating) {
    event.preventDefault();
    return;
  }

  if (window.scrollY > 2) return;

  if (phase === "split" && event.deltaY > 0) {
    event.preventDefault();
    collapseLandingSplit();
    return;
  }

  if (phase === "collapsed" && event.deltaY < 0) {
    event.preventDefault();
    expandLandingSplit();
  }
}

const COLLAPSE_KEYS = new Set([
  "PageDown",
  "ArrowDown",
  " ",
  "Spacebar",
]);

const EXPAND_KEYS = new Set(["PageUp", "ArrowUp"]);

export function handleLandingKeydown(event: KeyboardEvent) {
  if (!isDesktopLandingSplitContext() || animating) return;
  if (window.scrollY > 2) return;
  const target = event.target;
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.closest("input, textarea, select, dialog"))
  ) {
    return;
  }

  if (phase === "split" && COLLAPSE_KEYS.has(event.key)) {
    if (event.key === " " && event.shiftKey) return;
    event.preventDefault();
    collapseLandingSplit();
    return;
  }

  if (phase === "collapsed" && EXPAND_KEYS.has(event.key)) {
    event.preventDefault();
    expandLandingSplit();
  }
}

export function attachDesktopLandingSplitListeners() {
  if (!isDesktopLandingSplitContext()) return () => {};

  phase = getHomeLandingMain()?.classList.contains(DESKTOP_HERO_LOCK_CLASS)
    ? "split"
    : "collapsed";

  initLandingSplitPhaseFromHash();

  const onWheel = (event: WheelEvent) => {
    handleLandingWheel(event);
  };

  const onKey = (event: KeyboardEvent) => handleLandingKeydown(event);

  window.addEventListener("wheel", onWheel, { passive: false, capture: true });
  window.addEventListener("keydown", onKey);

  return () => {
    window.removeEventListener("wheel", onWheel, true);
    window.removeEventListener("keydown", onKey);
  };
}

/** @deprecated name — use ensureDesktopLandingCollapsed */
export function afterDesktopHeroLockLayout(fn: () => void) {
  ensureDesktopLandingCollapsed(fn);
}

export function unlockDesktopHeroLockIfNeeded(): boolean {
  const main = getHomeLandingMain();
  if (!main?.classList.contains(DESKTOP_HERO_LOCK_CLASS)) return false;
  commitCollapsed(main);
  return true;
}