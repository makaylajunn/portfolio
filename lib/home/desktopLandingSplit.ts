/**
 * Desktop landing: smooth GPU-composited scene transitions (intro ↔ active).
 * Native document scroll; wheel/keys intercepted only at scrollY ≤ 2 so the first
 * tick smoothly glides the hero + body into the active layout, and scrolling up
 * at the top smoothly glides the hero back to the center of the viewport.
 */
export const DESKTOP_HERO_LOCK_CLASS = "home-landing--hero-lock";
export const DESKTOP_SPLIT_ANIMATING_CLASS = "home-landing--split-animating";
/** Dispatched on frame 0 when transitioning from centered `intro` into main content. */
export const LANDING_DIVIDER_DRAW_EVENT = "portfolio:landing-divider-draw";
/** Dispatched once settled back into centered `intro` (while body is hidden) to reset the divider. */
export const LANDING_DIVIDER_RESET_EVENT = "portfolio:landing-divider-reset";

export const LANDING_SCENE_ENTER_MS = 700;
export const LANDING_SCENE_EXIT_MS = 650;

/** @deprecated FLIP era alias */
export const LANDING_SPLIT_DURATION_MS = LANDING_SCENE_ENTER_MS;
export const LANDING_SPLIT_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export type LandingScenePhase = "intro" | "entering" | "exiting" | "active";

const DESKTOP_SPLIT_MQ = "(hover: hover) and (min-width: 48rem)";
const SCENE_STORAGE_PREFIX = "mj-landing-scene:";
const ENTER_RELEASE_EXTRA_DELTA = 75;
const ENTER_RELEASE_FRESH_GAP_MS = 110;
const ENTER_RELEASE_MAX_HOLD_MS = 160;
const ENTER_FAST_PLAYBACK_RATE = 2.4;

type LegacyPhase = "split" | "collapsed";

let scene: LandingScenePhase = "intro";
let transitionTimer = 0;
let pendingAfterActivate: Array<() => void> = [];
let activeAnimations: Animation[] = [];
let topScrollRaf = 0;
let topScrollCleanup: (() => void) | null = null;
let wheelAccum = 0;
let lastWheelEventAt = -Infinity;
let lastReturnedToTopAt = -Infinity;
let scrolledFromTop = false;
let enterStartedAt = -Infinity;
let lastEnterWheelAt = -Infinity;
let enterExtraDelta = 0;
let enterReleased = false;
let exitStartedAt = -Infinity;

export function isDesktopLandingSplitContext(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_SPLIT_MQ).matches;
}

export function getHomeLandingMain(): HTMLElement | null {
  return document.querySelector("main.home-landing");
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isTransitioning(): boolean {
  return scene === "entering" || scene === "exiting";
}

function legacyPhase(): LegacyPhase {
  return scene === "intro" || scene === "exiting" ? "split" : "collapsed";
}

export function isLandingSplit(): boolean {
  return legacyPhase() === "split";
}

export function isLandingAnimating(): boolean {
  return isTransitioning();
}

function sceneStorageKey(): string {
  return `${SCENE_STORAGE_PREFIX}${location.pathname}${location.search}`;
}

function cancelActiveAnimations() {
  for (const anim of activeAnimations) {
    try {
      anim.cancel();
    } catch {
      /* ignore */
    }
  }
  activeAnimations = [];
}

export function cancelDesktopTopScroll() {
  if (topScrollRaf) {
    cancelAnimationFrame(topScrollRaf);
    topScrollRaf = 0;
  }
  if (topScrollCleanup) {
    const cleanup = topScrollCleanup;
    topScrollCleanup = null;
    cleanup();
  }
}

function cancelTopScroll() {
  cancelDesktopTopScroll();
}

function shouldStartActive(): boolean {
  if (location.hash) return true;
  if (window.scrollY > 2) return true;
  if (document.documentElement.dataset.portfolioEntry === "active") return true;
  try {
    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (
      (nav?.type === "reload" || nav?.type === "back_forward") &&
      sessionStorage.getItem(sceneStorageKey()) === "active"
    ) {
      return true;
    }
  } catch {
    /* ignore */
  }
  return false;
}

function applyScene(main: HTMLElement, next: LandingScenePhase, instant = false) {
  if (instant) {
    clearTimeout(transitionTimer);
    cancelActiveAnimations();
    main.classList.remove(DESKTOP_SPLIT_ANIMATING_CLASS);
  }
  scene = next;
  main.dataset.scene = next;
  main.classList.toggle(
    DESKTOP_HERO_LOCK_CLASS,
    next === "intro" || next === "exiting",
  );
  const work = main.querySelector<HTMLElement>(".home-work-viewport");
  if (work) work.inert = next === "intro" || next === "exiting";

  try {
    sessionStorage.setItem(
      sceneStorageKey(),
      next === "intro" || next === "exiting" ? "intro" : "active",
    );
  } catch {
    /* ignore */
  }

  if (instant) {
    main.dataset.sceneInstant = "true";
    requestAnimationFrame(() => {
      delete main.dataset.sceneInstant;
    });
  }

  if (next === "intro") {
    window.dispatchEvent(new Event(LANDING_DIVIDER_RESET_EVENT));
  }
}

function releaseEnterToNativeScroll() {
  if (enterReleased) return;
  enterReleased = true;
  for (const anim of activeAnimations) {
    try {
      anim.playbackRate = ENTER_FAST_PLAYBACK_RATE;
    } catch {
      /* ignore */
    }
  }
}

function flushPendingActivate() {
  const queue = pendingAfterActivate;
  pendingAfterActivate = [];
  queue.forEach((fn) => fn());
}

function runActivate(main: HTMLElement) {
  if (scene === "active" || scene === "entering") return;

  const hero = main.querySelector<HTMLElement>(
    ".home-hero-viewport > .landing-hero",
  );
  const body = main.querySelector<HTMLElement>(".home-landing-body");

  // FIRST: measure hero & body visual state BEFORE canceling animations (handles intro & mid-exit).
  const wasIntro = scene === "intro";
  const wasExiting = scene === "exiting";
  const heroBefore = hero ? hero.getBoundingClientRect().top : 0;
  const bodyVisualBefore =
    wasExiting && body ? body.getBoundingClientRect().top : null;
  const bodyStartOpacity =
    wasExiting && body
      ? Number.parseFloat(getComputedStyle(body).opacity) || 0
      : 0;

  cancelTopScroll();
  cancelActiveAnimations();
  clearTimeout(transitionTimer);

  if (prefersReducedMotion()) {
    applyScene(main, "active", true);
    flushPendingActivate();
    return;
  }

  if (!hero || !body) {
    applyScene(main, "active", true);
    flushPendingActivate();
    return;
  }

  const vh = document.documentElement.clientHeight;

  // LAST: commit active layout synchronously before the browser paints
  applyScene(main, "entering");
  main.classList.add(DESKTOP_SPLIT_ANIMATING_CLASS);
  if (wasIntro) {
    window.dispatchEvent(new Event(LANDING_DIVIDER_DRAW_EVENT));
  }

  const heroAfter = hero.getBoundingClientRect().top;
  const bodyAfter = body.getBoundingClientRect().top;
  const divider = body.querySelector<HTMLElement>(".home-landing-work-divider");
  const dividerAfter = divider
    ? divider.getBoundingClientRect().top
    : bodyAfter;

  // INVERT: hero starts from its exact prior position; body starts smoothly below
  // so both rise together in one unified GPU-composited motion.
  const heroDeltaY = heroBefore - heroAfter;
  const bodyDeltaY =
    bodyVisualBefore !== null
      ? bodyVisualBefore - bodyAfter
      : Math.max(
          Math.max(0, heroDeltaY) + 64,
          Math.min(Math.max(0, vh - dividerAfter) + 32, 260),
        );

  const animations: Animation[] = [];

  if (Math.abs(heroDeltaY) > 0.5) {
    animations.push(
      hero.animate(
        [
          { transform: `translate3d(0, ${heroDeltaY}px, 0)` },
          { transform: "translate3d(0, 0, 0)" },
        ],
        {
          duration: LANDING_SCENE_ENTER_MS,
          easing: LANDING_SPLIT_EASE,
          fill: "both",
        },
      ),
    );
  }

  if (Math.abs(bodyDeltaY) > 0.5) {
    animations.push(
      body.animate(
        [
          { transform: `translate3d(0, ${bodyDeltaY}px, 0)` },
          { transform: "translate3d(0, 0, 0)" },
        ],
        {
          duration: LANDING_SCENE_ENTER_MS,
          easing: LANDING_SPLIT_EASE,
          fill: "both",
        },
      ),
    );
  }

  if (bodyStartOpacity < 0.99) {
    animations.push(
      body.animate([{ opacity: bodyStartOpacity }, { opacity: 1 }], {
        duration: Math.round(LANDING_SCENE_ENTER_MS * 0.8),
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      }),
    );
  }

  activeAnimations = animations;

  let finished = false;
  const complete = () => {
    if (finished) return;
    finished = true;
    clearTimeout(transitionTimer);
    cancelActiveAnimations();
    main.classList.remove(DESKTOP_SPLIT_ANIMATING_CLASS);
    if (scene === "entering") {
      applyScene(main, "active");
    }
    flushPendingActivate();
  };

  Promise.all(animations.map((a) => a.finished))
    .then(complete)
    .catch(() => {
      /* canceled */
    });

  transitionTimer = window.setTimeout(complete, LANDING_SCENE_ENTER_MS + 120);
}

function runIntro(main: HTMLElement) {
  if (scene === "intro" || scene === "exiting") return;

  const hero = main.querySelector<HTMLElement>(
    ".home-hero-viewport > .landing-hero",
  );
  const body = main.querySelector<HTMLElement>(".home-landing-body");

  // Capture mid-flight visual state (e.g. if reversing during `entering`) before canceling.
  const wasEntering = scene === "entering";
  const heroVisualBefore =
    wasEntering && hero ? hero.getBoundingClientRect().top : null;
  const bodyVisualBefore =
    wasEntering && body ? body.getBoundingClientRect().top : null;
  const bodyStartOpacity =
    wasEntering && body
      ? Number.parseFloat(getComputedStyle(body).opacity) || 1
      : 1;

  cancelTopScroll();
  cancelActiveAnimations();
  clearTimeout(transitionTimer);

  if (window.scrollY > 0) {
    window.scrollTo(0, 0);
  }

  if (prefersReducedMotion()) {
    applyScene(main, "intro", true);
    return;
  }

  if (!hero || !body) {
    applyScene(main, "intro", true);
    return;
  }

  // 1. Measure active positions at scrollY === 0
  const heroBefore = hero.getBoundingClientRect().top;
  const bodyBefore = body.getBoundingClientRect().top;
  const divider = body.querySelector<HTMLElement>(".home-landing-work-divider");
  const dividerBefore = divider
    ? divider.getBoundingClientRect().top
    : bodyBefore;
  const vh = document.documentElement.clientHeight;

  // 2. Synchronously measure the exact centered top of the hero in `intro`
  //    (single JS turn — browser never paints this intermediate state)
  main.dataset.scene = "intro";
  const heroIntroTop = hero.getBoundingClientRect().top;

  // 3. Switch to `exiting`: active layout remains in place (clipped to 100svh)
  //    while hero glides down to exact center and body glides down & fades out.
  applyScene(main, "exiting");
  main.classList.add(DESKTOP_SPLIT_ANIMATING_CLASS);
  exitStartedAt = performance.now();

  const heroStartY =
    heroVisualBefore !== null ? heroVisualBefore - heroBefore : 0;
  const bodyStartY =
    bodyVisualBefore !== null ? bodyVisualBefore - bodyBefore : 0;
  const heroDeltaY = heroIntroTop - heroBefore;
  const bodyExitY = Math.max(
    Math.max(0, heroDeltaY) + 64,
    Math.min(Math.max(0, vh - dividerBefore) + 48, 260),
  );

  const animations: Animation[] = [];

  if (Math.abs(heroDeltaY - heroStartY) > 0.5 || Math.abs(heroDeltaY) > 0.5) {
    animations.push(
      hero.animate(
        [
          { transform: `translate3d(0, ${heroStartY}px, 0)` },
          { transform: `translate3d(0, ${heroDeltaY}px, 0)` },
        ],
        {
          duration: LANDING_SCENE_EXIT_MS,
          easing: LANDING_SPLIT_EASE,
          fill: "forwards",
        },
      ),
    );
  }

  animations.push(
    body.animate(
      [
        { transform: `translate3d(0, ${bodyStartY}px, 0)` },
        { transform: `translate3d(0, ${bodyExitY}px, 0)` },
      ],
      {
        duration: LANDING_SCENE_EXIT_MS,
        easing: LANDING_SPLIT_EASE,
        fill: "forwards",
      },
    ),
    body.animate([{ opacity: bodyStartOpacity }, { opacity: 0 }], {
      duration: Math.round(LANDING_SCENE_EXIT_MS * 0.72),
      easing: "cubic-bezier(0.4, 0, 1, 1)",
      fill: "forwards",
    }),
  );

  activeAnimations = animations;

  let finished = false;
  const complete = () => {
    if (finished) return;
    finished = true;
    clearTimeout(transitionTimer);
    // Commit `intro` and clear WAAPI transforms in the same tick:
    // hero already sits at exact `heroIntroTop` (0px jump) and body is opacity 0.
    if (scene === "exiting") {
      applyScene(main, "intro");
    }
    cancelActiveAnimations();
    main.classList.remove(DESKTOP_SPLIT_ANIMATING_CLASS);
  };

  Promise.all(animations.map((a) => a.finished))
    .then(complete)
    .catch(() => {
      /* canceled */
    });

  transitionTimer = window.setTimeout(complete, LANDING_SCENE_EXIT_MS + 120);
}

export function collapseLandingSplit(onComplete?: () => void) {
  const main = getHomeLandingMain();
  if (!main || !isDesktopLandingSplitContext()) {
    onComplete?.();
    return;
  }
  if (scene === "active") {
    onComplete?.();
    return;
  }
  if (scene === "entering") {
    if (onComplete) pendingAfterActivate.push(onComplete);
    return;
  }
  if (onComplete) pendingAfterActivate.push(onComplete);
  runActivate(main);
}

export function expandLandingSplit(onComplete?: () => void) {
  const main = getHomeLandingMain();
  if (!main || !isDesktopLandingSplitContext()) {
    onComplete?.();
    return;
  }
  if (scene === "intro") {
    onComplete?.();
    return;
  }
  if (isTransitioning()) return;
  runIntro(main);
  onComplete?.();
}

function computeIntroHeroTop(hero: HTMLElement): number {
  const rem =
    Number.parseFloat(getComputedStyle(document.documentElement).fontSize) ||
    16;
  // Matches `main.home-landing[data-scene="intro"] .home-hero-viewport` in globals.css:
  // min-height: 100svh; justify-content: center; padding-top: 4.5rem; padding-bottom: 1.5rem;
  const paddingTop = 4.5 * rem;
  const paddingBottom = 1.5 * rem;
  const vh = document.documentElement.clientHeight;
  const heroHeight = hero.getBoundingClientRect().height;
  const innerHeight = Math.max(heroHeight, vh - paddingTop - paddingBottom);
  return paddingTop + (innerHeight - heroHeight) / 2;
}

export function scrollToTopAndExpandSplit() {
  const main = getHomeLandingMain();
  if (!main || !isDesktopLandingSplitContext()) {
    window.scrollTo(0, 0);
    return;
  }
  // Already smoothly gliding back to centered intro — let it finish uninterrupted.
  if (topScrollRaf) return;

  const startY = window.scrollY;
  if (startY <= 2) {
    pendingAfterActivate = [];
    window.scrollTo(0, 0);
    runIntro(main);
    return;
  }

  cancelActiveAnimations();
  clearTimeout(transitionTimer);
  pendingAfterActivate = [];

  if (prefersReducedMotion()) {
    window.scrollTo(0, 0);
    applyScene(main, "intro", true);
    return;
  }

  const hero = main.querySelector<HTMLElement>(
    ".home-hero-viewport > .landing-hero",
  );
  const body = main.querySelector<HTMLElement>(".home-landing-body");
  if (!hero || !body) {
    window.scrollTo(0, 0);
    applyScene(main, "intro", true);
    return;
  }

  const heroEl = hero;
  const bodyEl = body;

  if (scene !== "active") {
    applyScene(main, "active", true);
  }

  const vh = document.documentElement.clientHeight;
  const heroActiveDocTop = heroEl.getBoundingClientRect().top + startY;
  const heroIntroTop = computeIntroHeroTop(heroEl);
  const heroDeltaY = heroIntroTop - heroActiveDocTop;
  const bodyDriftTotal = Math.max(0, heroDeltaY) + 56;

  // Match smoothScrollTo's unhurried ease-out cadence in one continuous motion.
  const duration = Math.min(1150, Math.max(680, 560 + startY * 0.24));
  const fadeStart = startY > vh * 0.9 ? 0.14 : 0;
  const fadeEnd = 0.78;

  heroEl.style.willChange = "transform";
  bodyEl.style.willChange = "transform, opacity";

  const onTouchInterrupt = () => cancelTopScroll();
  window.addEventListener("touchstart", onTouchInterrupt, {
    passive: true,
    capture: true,
  });

  const clearStyles = () => {
    window.removeEventListener("touchstart", onTouchInterrupt, true);
    heroEl.style.transform = "";
    heroEl.style.willChange = "";
    bodyEl.style.transform = "";
    bodyEl.style.opacity = "";
    bodyEl.style.willChange = "";
  };

  topScrollCleanup = () => {
    const currentBodyOpacity = Number.parseFloat(bodyEl.style.opacity);
    clearStyles();
    if (!Number.isNaN(currentBodyOpacity) && currentBodyOpacity < 0.99) {
      const restore = bodyEl.animate(
        [{ opacity: currentBodyOpacity }, { opacity: 1 }],
        {
          duration: Math.max(120, Math.round(240 * (1 - currentBodyOpacity))),
          easing: LANDING_SPLIT_EASE,
        },
      );
      activeAnimations = [restore];
      restore.finished
        .then(() => {
          if (activeAnimations[0] === restore) activeAnimations = [];
        })
        .catch(() => {
          /* canceled */
        });
    }
  };

  const start = performance.now();

  const finish = () => {
    topScrollRaf = 0;
    topScrollCleanup = null;
    window.scrollTo(0, 0);
    // Commit `intro` and clear inline transforms in the same tick:
    // hero already sits at exact `heroIntroTop` (0px jump) and body is opacity 0.
    applyScene(main, "intro", true);
    clearStyles();
  };

  function frame(now: number) {
    const t = Math.min(1, (now - start) / duration);
    const p = 1 - (1 - t) ** 4;

    window.scrollTo(0, startY * (1 - p));

    if (Math.abs(heroDeltaY) > 0.5) {
      heroEl.style.transform = `translate3d(0, ${heroDeltaY * p}px, 0)`;
    }

    let bodyOpacity = 1;
    if (t >= fadeEnd) {
      bodyOpacity = 0;
    } else if (t > fadeStart) {
      const ft = (t - fadeStart) / (fadeEnd - fadeStart);
      const fadeEase =
        ft < 0.5 ? 2 * ft * ft : 1 - (-2 * ft + 2) ** 2 / 2;
      bodyOpacity = 1 - fadeEase;
    }

    bodyEl.style.opacity = String(bodyOpacity);
    bodyEl.style.transform = `translate3d(0, ${bodyDriftTotal * p}px, 0)`;

    if (t < 1) {
      topScrollRaf = requestAnimationFrame(frame);
    } else {
      finish();
    }
  }

  topScrollRaf = requestAnimationFrame(frame);
}

export function ensureDesktopLandingCollapsed(fn: () => void) {
  const main = getHomeLandingMain();
  const activeBody =
    main && scene === "active"
      ? main.querySelector<HTMLElement>(".home-landing-body")
      : null;
  const activeBodyStartOpacity = activeBody
    ? Number.parseFloat(getComputedStyle(activeBody).opacity)
    : 1;

  cancelTopScroll();
  pendingAfterActivate = [];

  if (!main || !isDesktopLandingSplitContext()) {
    fn();
    return;
  }

  if (scene === "active") {
    cancelActiveAnimations();
    main.classList.remove(DESKTOP_SPLIT_ANIMATING_CLASS);
    fn();
    if (
      !prefersReducedMotion() &&
      activeBody &&
      !Number.isNaN(activeBodyStartOpacity) &&
      activeBodyStartOpacity < 0.99
    ) {
      const restore = activeBody.animate(
        [{ opacity: activeBodyStartOpacity }, { opacity: 1 }],
        {
          duration: Math.max(
            120,
            Math.round(240 * (1 - activeBodyStartOpacity)),
          ),
          easing: LANDING_SPLIT_EASE,
        },
      );
      activeAnimations = [restore];
      restore.finished
        .then(() => {
          if (activeAnimations[0] === restore) activeAnimations = [];
        })
        .catch(() => {
          /* canceled */
        });
    }
    return;
  }

  const wasIntro = scene === "intro";
  const hero = main.querySelector<HTMLElement>(
    ".home-hero-viewport > .landing-hero",
  );
  const body = main.querySelector<HTMLElement>(".home-landing-body");

  // Capture current visual positions BEFORE canceling animations and committing active layout.
  const heroBefore = hero ? hero.getBoundingClientRect().top : 0;
  const bodyBefore = body ? body.getBoundingClientRect().top : 0;
  const bodyStartOpacity = wasIntro
    ? 0
    : body
      ? Number.parseFloat(getComputedStyle(body).opacity) || 0
      : 1;

  // Commit `active` layout synchronously so full document height and target coordinates
  // are exact immediately with zero transforms applied.
  applyScene(main, "active", true);
  if (wasIntro && !prefersReducedMotion()) {
    window.dispatchEvent(new Event(LANDING_DIVIDER_DRAW_EVENT));
  }

  const heroAfter = hero ? hero.getBoundingClientRect().top : 0;
  const bodyAfter = body ? body.getBoundingClientRect().top : 0;

  // Start the caller's scroll immediately (0ms delay) while layout is untransformed.
  fn();

  if (prefersReducedMotion() || !hero || !body) return;

  const heroDeltaY = heroBefore - heroAfter;
  const bodyDeltaY = bodyBefore - bodyAfter;
  const animations: Animation[] = [];

  // Bridge hero's offset concurrently in the same upward scroll direction (0px jump).
  if (Math.abs(heroDeltaY) > 0.5) {
    animations.push(
      hero.animate(
        [
          { transform: `translate3d(0, ${heroDeltaY}px, 0)` },
          { transform: "translate3d(0, 0, 0)" },
        ],
        {
          duration: 420,
          easing: LANDING_SPLIT_EASE,
        },
      ),
    );
  }

  // Fade body in quickly as the scroll begins (and bridge transform if mid-scene transition).
  if (bodyStartOpacity < 0.99) {
    const fadeMs = Math.max(140, Math.round(320 * (1 - bodyStartOpacity)));
    animations.push(
      body.animate([{ opacity: bodyStartOpacity }, { opacity: 1 }], {
        duration: fadeMs,
        easing: LANDING_SPLIT_EASE,
      }),
    );
  }

  if (!wasIntro && bodyStartOpacity > 0.02 && Math.abs(bodyDeltaY) > 0.5) {
    animations.push(
      body.animate(
        [
          { transform: `translate3d(0, ${bodyDeltaY}px, 0)` },
          { transform: "translate3d(0, 0, 0)" },
        ],
        {
          duration: 320,
          easing: LANDING_SPLIT_EASE,
        },
      ),
    );
  }

  if (animations.length === 0) return;

  activeAnimations = animations;
  Promise.all(animations.map((a) => a.finished))
    .then(() => {
      if (activeAnimations === animations) {
        activeAnimations = [];
      }
    })
    .catch(() => {
      /* canceled */
    });
}

export function initLandingSplitPhaseFromHash() {
  if (!isDesktopLandingSplitContext()) return;
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return;
  const main = getHomeLandingMain();
  if (!main) return;
  applyScene(main, "active", true);
}

function wheelPixels(event: WheelEvent): number {
  return (
    event.deltaY *
    (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1)
  );
}

function interactionBlocked(target: EventTarget | null): boolean {
  const el = target instanceof Element ? target : null;
  return (
    document.body.style.overflow === "hidden" ||
    document.documentElement.style.overflow === "hidden" ||
    !!document.querySelector(
      'dialog[open], [role="dialog"][data-state="open"], [aria-modal="true"]',
    ) ||
    !!el?.closest(
      "input, textarea, select, [contenteditable='true'], dialog, [role='dialog']",
    )
  );
}

function triggerScene(expand: boolean) {
  const main = getHomeLandingMain();
  if (!main) return;
  if (expand) runActivate(main);
  else runIntro(main);
}

export function handleLandingWheel(event: WheelEvent) {
  if (!isDesktopLandingSplitContext()) return;

  if (topScrollRaf) {
    cancelTopScroll();
  }

  if (
    event.ctrlKey ||
    interactionBlocked(event.target) ||
    Math.abs(event.deltaX) > Math.abs(event.deltaY)
  ) {
    return;
  }

  const now = performance.now();
  const delta = wheelPixels(event);
  const mag = Math.abs(delta);
  const sign = Math.sign(delta);
  const prev = lastWheelEventAt;
  lastWheelEventAt = now;

  // During `entering` (centered intro -> active):
  // - One gentle tick or light nudge stays at scrollY = 0 so the full reveal plays cleanly.
  // - Any fast swipe, continued downward scrolling, or fresh downward gesture immediately
  //   hands off to native document scroll (0 delay) while briskly finishing the GPU reveal.
  if (scene === "entering") {
    if (sign > 0) {
      if (enterReleased || window.scrollY > 2) {
        releaseEnterToNativeScroll();
        return;
      }
      const isFreshGesture =
        now - lastEnterWheelAt > ENTER_RELEASE_FRESH_GAP_MS;
      enterExtraDelta += mag;
      lastEnterWheelAt = now;
      if (
        isFreshGesture ||
        enterExtraDelta > ENTER_RELEASE_EXTRA_DELTA ||
        now - enterStartedAt > ENTER_RELEASE_MAX_HOLD_MS
      ) {
        releaseEnterToNativeScroll();
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (sign < 0) {
      if (window.scrollY > 2) {
        releaseEnterToNativeScroll();
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (now - enterStartedAt > 180) {
        exitStartedAt = now;
        triggerScene(false);
      }
      return;
    }

    return;
  }

  // During `exiting` (active -> centered intro):
  // Keep upward inertia absorbed while hero settles into center,
  // but allow a deliberate downward scroll to smoothly reverse back into active.
  if (scene === "exiting") {
    event.preventDefault();
    event.stopPropagation();
    if (sign > 0 && now - exitStartedAt > 140 && mag >= 6) {
      enterStartedAt = now;
      lastEnterWheelAt = now;
      enterExtraDelta = Math.max(0, mag - 60);
      enterReleased = false;
      triggerScene(true);
    }
    return;
  }

  // Never block native scrolling once scrolled down the page.
  if (window.scrollY > 2) {
    wheelAccum = 0;
    return;
  }

  const wantActivate = scene === "intro" && sign > 0;
  // Avoid accidental bounce into intro from continuous trackpad momentum arriving at y=0,
  // while allowing any discrete upward wheel tick or fresh swipe to smoothly re-center.
  const blockReverseBurst =
    now - lastReturnedToTopAt < 220 && now - prev < 45;
  const canIntro = scene === "active" && sign < 0 && !blockReverseBurst;

  if (!wantActivate && !canIntro) {
    wheelAccum = 0;
    return;
  }

  event.preventDefault();
  event.stopPropagation();

  wheelAccum =
    now - prev > 120 || Math.sign(wheelAccum) !== sign
      ? delta
      : wheelAccum + delta;
  if (Math.abs(wheelAccum) < 4) return;

  wheelAccum = 0;
  if (wantActivate) {
    enterStartedAt = now;
    lastEnterWheelAt = now;
    enterExtraDelta = Math.max(0, mag - 60);
    enterReleased = false;
  } else {
    exitStartedAt = now;
  }
  triggerScene(wantActivate);
}

export function handleLandingKeydown(event: KeyboardEvent) {
  if (!isDesktopLandingSplitContext()) return;

  const down =
    event.key === "ArrowDown" ||
    event.key === "PageDown" ||
    (event.code === "Space" && !event.shiftKey);
  const up =
    event.key === "ArrowUp" ||
    event.key === "PageUp" ||
    (event.code === "Space" && event.shiftKey);

  if (!down && !up) return;

  if (topScrollRaf) {
    cancelTopScroll();
  }

  if (interactionBlocked(event.target)) return;

  // Release immediately to native scroll if the user keeps scrolling down with keys.
  if (scene === "entering") {
    if (down) {
      releaseEnterToNativeScroll();
      return;
    }
    if (up && window.scrollY <= 2) {
      event.preventDefault();
      if (!event.repeat) {
        exitStartedAt = performance.now();
        triggerScene(false);
      }
    }
    return;
  }

  if (scene === "exiting") {
    event.preventDefault();
    if (down && !event.repeat) {
      const now = performance.now();
      enterStartedAt = now;
      lastEnterWheelAt = now;
      enterExtraDelta = 0;
      enterReleased = false;
      triggerScene(true);
    }
    return;
  }

  if (window.scrollY > 2) return;

  if (scene === "intro" && down && !event.repeat) {
    event.preventDefault();
    const now = performance.now();
    enterStartedAt = now;
    lastEnterWheelAt = now;
    enterExtraDelta = 0;
    enterReleased = false;
    triggerScene(true);
    return;
  }

  if (scene === "active" && up && !event.repeat) {
    event.preventDefault();
    exitStartedAt = performance.now();
    triggerScene(false);
  }
}

function promoteActiveIfScrolled() {
  const main = getHomeLandingMain();
  if (!main) return;
  const scrolled = window.scrollY > 2;
  if (!scrolled && scrolledFromTop) {
    lastReturnedToTopAt = performance.now();
  }
  scrolledFromTop = scrolled;
  if (scrolled && scene !== "active" && scene !== "entering") {
    applyScene(main, "active", true);
  }
}

function initSceneState(main: HTMLElement) {
  applyScene(main, shouldStartActive() ? "active" : "intro", true);
  initLandingSplitPhaseFromHash();
}

let splitListenerRefs = 0;
let detachSplitListeners: (() => void) | null = null;

function bindSplitListeners(main: HTMLElement) {
  initSceneState(main);

  const onWheel = (event: WheelEvent) => handleLandingWheel(event);
  const onKey = (event: KeyboardEvent) => handleLandingKeydown(event);
  const onScroll = () => promoteActiveIfScrolled();
  const onHash = () => {
    if (location.hash) applyScene(main, "active", true);
  };
  const onPageshow = () => {
    if (shouldStartActive()) applyScene(main, "active", true);
  };
  const onClick = (event: MouseEvent) => {
    const t = event.target;
    if (
      t instanceof Element &&
      t.closest('a[href^="#"]:not([href="#top"])')
    ) {
      applyScene(main, "active", true);
    }
  };
  const onFocusIn = (event: FocusEvent) => {
    if (scene === "active") return;
    const t = event.target;
    if (
      t instanceof Node &&
      main.contains(t) &&
      !main.querySelector(".home-hero-viewport")?.contains(t)
    ) {
      applyScene(main, "active", true);
    }
  };
  const onReducedMotion = () => {
    if (prefersReducedMotion() && isTransitioning()) {
      applyScene(main, scene === "entering" ? "active" : "intro", true);
      if (scene === "active") flushPendingActivate();
    }
  };

  const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  reducedMq.addEventListener("change", onReducedMotion);

  window.addEventListener("wheel", onWheel, { passive: false, capture: true });
  window.addEventListener("keydown", onKey);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", onHash);
  window.addEventListener("popstate", onHash);
  window.addEventListener("pageshow", onPageshow);
  main.addEventListener("click", onClick);
  main.addEventListener("focusin", onFocusIn);

  detachSplitListeners = () => {
    clearTimeout(transitionTimer);
    cancelTopScroll();
    cancelActiveAnimations();
    window.removeEventListener("wheel", onWheel, true);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("hashchange", onHash);
    window.removeEventListener("popstate", onHash);
    window.removeEventListener("pageshow", onPageshow);
    main.removeEventListener("click", onClick);
    main.removeEventListener("focusin", onFocusIn);
    reducedMq.removeEventListener("change", onReducedMotion);
    detachSplitListeners = null;
  };
}

export function attachDesktopLandingSplitListeners() {
  if (!isDesktopLandingSplitContext()) return () => {};

  const main = getHomeLandingMain();
  if (!main) return () => {};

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

  bindSplitListeners(main);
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
  if (!main || scene !== "intro") return false;
  applyScene(main, "active", true);
  return true;
}