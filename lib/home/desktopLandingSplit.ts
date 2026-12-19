/** Desktop landing: hero viewport split on load, FLIP collapse on first intent. */
export const DESKTOP_HERO_LOCK_CLASS = "home-landing--hero-lock";
export const DESKTOP_SPLIT_ANIMATING_CLASS = "home-landing--split-animating";

export const LANDING_SPLIT_DURATION_MS = 600;
export const LANDING_SPLIT_EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

const DESKTOP_SPLIT_MQ = "(hover: hover) and (min-width: 48rem)";
const GESTURE_TAIL_MS = 140;

type Phase = "split" | "animating" | "collapsed";

let phase: Phase = "split";
let animating = false;
let pendingAfterCollapse: Array<() => void> = [];
let gestureBlocking = false;
let activeAnimations: Animation[] = [];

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
  return { hero, body };
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function cancelActiveAnimations() {
  for (const anim of activeAnimations) anim.cancel();
  activeAnimations = [];
}

function clearMotionTransforms(main: HTMLElement) {
  const { hero, body } = getMotionNodes(main);
  for (const el of [hero, body]) {
    if (el) {
      el.style.transform = "";
      el.style.willChange = "";
    }
  }
  main.classList.remove(DESKTOP_SPLIT_ANIMATING_CLASS);
}

function setAnimating(main: HTMLElement, on: boolean) {
  if (on) main.classList.add(DESKTOP_SPLIT_ANIMATING_CLASS);
  else main.classList.remove(DESKTOP_SPLIT_ANIMATING_CLASS);
}

function commitCollapsed(main: HTMLElement) {
  main.classList.remove(DESKTOP_HERO_LOCK_CLASS);
  clearMotionTransforms(main);
  phase = "collapsed";
}

function commitSplit(main: HTMLElement) {
  main.classList.add(DESKTOP_HERO_LOCK_CLASS);
  clearMotionTransforms(main);
  phase = "split";
}

function easedProgress(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  // Match cubic-bezier(0.32, 0.72, 0, 1) closely for scroll+split sync (WAAPI handles element anims).
  return 1 - (1 - x) ** 2.1;
}

/** FLIP: layout already committed; animate transforms from inverted → 0. */
function playFlip(
  main: HTMLElement,
  targets: { body: HTMLElement; hero: HTMLElement },
  invert: { body: number; hero: number },
): Promise<void> {
  const { body, hero } = targets;
  const animOpts: KeyframeAnimationOptions = {
    duration: LANDING_SPLIT_DURATION_MS,
    easing: LANDING_SPLIT_EASE,
    fill: "both",
  };

  body.style.willChange = "transform";
  hero.style.willChange = "transform";

  const bodyAnim = body.animate(
    [
      { transform: `translate3d(0, ${invert.body}px, 0)` },
      { transform: "translate3d(0, 0, 0)" },
    ],
    animOpts,
  );
  const heroAnim = hero.animate(
    [
      { transform: `translate3d(0, ${invert.hero}px, 0)` },
      { transform: "translate3d(0, 0, 0)" },
    ],
    animOpts,
  );

  activeAnimations = [bodyAnim, heroAnim];

  return Promise.all([bodyAnim.finished, heroAnim.finished])
    .then(() => {
      for (const anim of [bodyAnim, heroAnim]) {
        anim.commitStyles();
        anim.cancel();
      }
    })
    .finally(() => {
      activeAnimations = [];
      body.style.transform = "";
      hero.style.transform = "";
      body.style.willChange = "";
      hero.style.willChange = "";
    });
}

function measureFlipInvert(
  main: HTMLElement,
  applyLayout: () => void,
): { body: number; hero: number } | null {
  const { body, hero } = getMotionNodes(main);
  if (!body || !hero) return null;

  const firstBody = body.getBoundingClientRect().top;
  const firstHero = hero.getBoundingClientRect().top;

  applyLayout();
  void main.offsetHeight;

  const bodyDy = firstBody - body.getBoundingClientRect().top;
  const heroDy = firstHero - hero.getBoundingClientRect().top;

  return { body: bodyDy, hero: heroDy };
}

function beginGestureLock() {
  animating = true;
  gestureBlocking = true;
}

function endGestureLock() {
  animating = false;
  window.setTimeout(() => {
    gestureBlocking = false;
  }, GESTURE_TAIL_MS);
}

async function flipCollapse(main: HTMLElement): Promise<void> {
  if (prefersReducedMotion()) {
    commitCollapsed(main);
    return;
  }

  cancelActiveAnimations();
  beginGestureLock();
  setAnimating(main, true);

  const invert = measureFlipInvert(main, () => {
    main.classList.remove(DESKTOP_HERO_LOCK_CLASS);
    phase = "collapsed";
  });

  if (!invert) {
    commitCollapsed(main);
    setAnimating(main, false);
    endGestureLock();
    return;
  }

  const { body, hero } = getMotionNodes(main);
  if (!body || !hero) {
    commitCollapsed(main);
    setAnimating(main, false);
    endGestureLock();
    return;
  }

  try {
    await playFlip(main, { body, hero }, invert);
  } finally {
    setAnimating(main, false);
    endGestureLock();
  }
}

async function flipExpand(main: HTMLElement): Promise<void> {
  if (prefersReducedMotion()) {
    commitSplit(main);
    return;
  }

  cancelActiveAnimations();
  beginGestureLock();
  setAnimating(main, true);

  const invert = measureFlipInvert(main, () => {
    main.classList.add(DESKTOP_HERO_LOCK_CLASS);
    phase = "split";
  });

  if (!invert) {
    commitSplit(main);
    setAnimating(main, false);
    endGestureLock();
    return;
  }

  const { body, hero } = getMotionNodes(main);
  if (!body || !hero) {
    commitSplit(main);
    setAnimating(main, false);
    endGestureLock();
    return;
  }

  try {
    await playFlip(main, { body, hero }, invert);
  } finally {
    setAnimating(main, false);
    endGestureLock();
  }
}

/** Scroll to top and expand split in one eased timeline (logo / return home). */
async function scrollToTopWithExpand(main: HTMLElement): Promise<void> {
  const startY = window.scrollY;
  if (startY <= 2) {
    await flipExpand(main);
    window.scrollTo(0, 0);
    return;
  }

  if (prefersReducedMotion()) {
    window.scrollTo(0, 0);
    commitSplit(main);
    return;
  }

  if (phase === "split") {
    const start = performance.now();
    const beginY = startY;
    await new Promise<void>((resolve) => {
      function frame(now: number) {
        const t = Math.min(1, (now - start) / LANDING_SPLIT_DURATION_MS);
        const p = easedProgress(t);
        window.scrollTo(0, beginY * (1 - p));
        if (t < 1) requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
    return;
  }

  cancelActiveAnimations();
  beginGestureLock();
  setAnimating(main, true);

  const { body, hero } = getMotionNodes(main);
  if (!body || !hero) {
    window.scrollTo(0, 0);
    commitSplit(main);
    setAnimating(main, false);
    endGestureLock();
    return;
  }
  const bodyEl = body;
  const heroEl = hero;

  const firstBody = bodyEl.getBoundingClientRect().top;
  const firstHero = heroEl.getBoundingClientRect().top;
  main.classList.add(DESKTOP_HERO_LOCK_CLASS);
  phase = "split";
  void main.offsetHeight;
  const invertBody = firstBody - bodyEl.getBoundingClientRect().top;
  const invertHero = firstHero - heroEl.getBoundingClientRect().top;

  bodyEl.style.willChange = "transform";
  heroEl.style.willChange = "transform";

  const start = performance.now();

  return new Promise((resolve) => {
    function frame(now: number) {
      const t = Math.min(1, (now - start) / LANDING_SPLIT_DURATION_MS);
      const p = easedProgress(t);
      window.scrollTo(0, startY * (1 - p));
      const yBody = invertBody * (1 - p);
      const yHero = invertHero * (1 - p);
      bodyEl.style.transform = `translate3d(0, ${yBody}px, 0)`;
      heroEl.style.transform = `translate3d(0, ${yHero}px, 0)`;

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        window.scrollTo(0, 0);
        bodyEl.style.transform = "";
        heroEl.style.transform = "";
        bodyEl.style.willChange = "";
        heroEl.style.willChange = "";
        setAnimating(main, false);
        endGestureLock();
        resolve();
      }
    }
    requestAnimationFrame(frame);
  });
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

  void flipCollapse(main).then(() => {
    const queue = pendingAfterCollapse;
    pendingAfterCollapse = [];
    onComplete?.();
    queue.forEach((fn) => fn());
  });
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

  void flipExpand(main).then(() => onComplete?.());
}

export function scrollToTopAndExpandSplit() {
  const main = getHomeLandingMain();
  if (!main || !isDesktopLandingSplitContext()) {
    window.scrollTo(0, 0);
    return;
  }
  if (animating) return;
  void scrollToTopWithExpand(main);
}

/** Nav / hash: collapse before measuring scroll targets. */
export function ensureDesktopLandingCollapsed(fn: () => void) {
  if (!isDesktopLandingSplitContext() || phase === "collapsed") {
    fn();
    return;
  }
  collapseLandingSplit(fn);
}

export function initLandingSplitPhaseFromHash() {
  if (!isDesktopLandingSplitContext()) return;
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return;
  const main = getHomeLandingMain();
  if (!main) return;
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
    event.stopPropagation();
    collapseLandingSplit();
    return;
  }

  if (phase === "collapsed" && event.deltaY < 0) {
    event.preventDefault();
    event.stopPropagation();
    expandLandingSplit();
  }
}

const COLLAPSE_KEYS = new Set(["PageDown", "ArrowDown", " ", "Spacebar"]);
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

let splitListenerRefs = 0;
let detachSplitListeners: (() => void) | null = null;

function bindSplitListeners() {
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

  detachSplitListeners = () => {
    window.removeEventListener("wheel", onWheel, true);
    window.removeEventListener("keydown", onKey);
    detachSplitListeners = null;
  };
}

export function attachDesktopLandingSplitListeners() {
  if (!isDesktopLandingSplitContext()) return () => {};

  if (detachSplitListeners) {
    splitListenerRefs += 1;
    return () => {
      splitListenerRefs -= 1;
      if (splitListenerRefs <= 0 && detachSplitListeners) {
        detachSplitListeners();
        splitListenerRefs = 0;
      }
    };
  }

  bindSplitListeners();
  splitListenerRefs = 1;

  return () => {
    splitListenerRefs -= 1;
    if (splitListenerRefs <= 0 && detachSplitListeners) {
      detachSplitListeners();
      splitListenerRefs = 0;
    }
  };
}

export function afterDesktopHeroLockLayout(fn: () => void) {
  ensureDesktopLandingCollapsed(fn);
}

export function unlockDesktopHeroLockIfNeeded(): boolean {
  const main = getHomeLandingMain();
  if (!main?.classList.contains(DESKTOP_HERO_LOCK_CLASS)) return false;
  commitCollapsed(main);
  return true;
}