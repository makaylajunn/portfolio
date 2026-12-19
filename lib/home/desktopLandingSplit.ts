/**
 * Desktop landing: Florian-style scene (intro ↔ active) via data-scene + CSS layout.
 * Native document scroll; wheel/keys hijacked only at scrollY ≤ 2.
 */
export const DESKTOP_HERO_LOCK_CLASS = "home-landing--hero-lock";
export const DESKTOP_SPLIT_ANIMATING_CLASS = "home-landing--split-animating";

export const LANDING_SCENE_ENTER_MS = 600;
export const LANDING_SCENE_EXIT_MS = 550;

/** @deprecated FLIP era alias */
export const LANDING_SPLIT_DURATION_MS = LANDING_SCENE_ENTER_MS;
export const LANDING_SPLIT_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export type LandingScenePhase = "intro" | "entering" | "exiting" | "active";

const DESKTOP_SPLIT_MQ = "(hover: hover) and (min-width: 48rem)";
const SCENE_STORAGE_PREFIX = "mj-landing-scene:";
const SCENE_GUARD_TAIL_MS = 120;

type LegacyPhase = "split" | "collapsed";

let scene: LandingScenePhase = "intro";
let transitionTimer = 0;
let guardUntil = 0;
let pendingAfterActivate: Array<() => void> = [];
let wheelAccum = 0;
let lastWheelEventAt = -Infinity;
let lastMomentumWheelAt = -Infinity;
let lastWheelMag = 0;
let lastExpandBlockAt = -Infinity;
let scrolledFromTop = false;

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
}

function guardActive(): boolean {
  return performance.now() < guardUntil;
}

function beginTransition(kind: "enter" | "exit") {
  guardUntil =
    performance.now() +
    (kind === "enter" ? LANDING_SCENE_ENTER_MS : LANDING_SCENE_EXIT_MS) +
    SCENE_GUARD_TAIL_MS;
}

function flushPendingActivate() {
  const queue = pendingAfterActivate;
  pendingAfterActivate = [];
  queue.forEach((fn) => fn());
}

function runActivate(main: HTMLElement) {
  if (scene === "active" || scene === "entering") return;
  if (prefersReducedMotion()) {
    applyScene(main, "active");
    flushPendingActivate();
    return;
  }
  applyScene(main, "entering");
  beginTransition("enter");
  clearTimeout(transitionTimer);
  transitionTimer = window.setTimeout(() => {
    applyScene(main, "active");
    flushPendingActivate();
  }, LANDING_SCENE_ENTER_MS);
}

function runIntro(main: HTMLElement) {
  if (scene === "intro" || scene === "exiting") return;
  if (prefersReducedMotion()) {
    applyScene(main, "intro");
    return;
  }
  applyScene(main, "exiting");
  beginTransition("exit");
  clearTimeout(transitionTimer);
  transitionTimer = window.setTimeout(() => {
    applyScene(main, "intro");
  }, LANDING_SCENE_EXIT_MS);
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
  if (isTransitioning()) {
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

export function scrollToTopAndExpandSplit() {
  const main = getHomeLandingMain();
  if (!main || !isDesktopLandingSplitContext()) {
    window.scrollTo(0, 0);
    return;
  }
  const startY = window.scrollY;
  if (startY <= 2) {
    runIntro(main);
    window.scrollTo(0, 0);
    return;
  }

  const finish = () => {
    window.scrollTo(0, 0);
    runIntro(main);
  };

  if (prefersReducedMotion()) {
    finish();
    return;
  }

  const start = performance.now();
  const duration = LANDING_SCENE_ENTER_MS;
  const beginY = startY;

  function frame(now: number) {
    const t = Math.min(1, (now - start) / duration);
    const p = 1 - (1 - t) ** 2.1;
    window.scrollTo(0, beginY * (1 - p));
    if (t < 1) requestAnimationFrame(frame);
    else finish();
  }
  requestAnimationFrame(frame);
}

export function ensureDesktopLandingCollapsed(fn: () => void) {
  if (!isDesktopLandingSplitContext() || scene === "active") {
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
      '[role="dialog"][data-state="open"], [aria-modal="true"]',
    ) ||
    !!el?.closest(
      "input, textarea, select, [contenteditable='true'], [role='dialog']",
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

  if (guardActive() || isTransitioning()) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (
    event.ctrlKey ||
    interactionBlocked(event.target) ||
    Math.abs(event.deltaX) > Math.abs(event.deltaY)
  ) {
    return;
  }

  const now = performance.now();
  const prev = lastWheelEventAt;
  const delta = wheelPixels(event);
  const mag = Math.abs(delta);

  const momentumBlock =
    now - lastMomentumWheelAt < 250 &&
    mag <= lastWheelMag * 1.5 + 2 &&
    now - guardUntil < 3000;

  if (guardActive() || momentumBlock) {
    event.preventDefault();
    event.stopPropagation();
    lastMomentumWheelAt = now;
    lastWheelMag = mag;
    return;
  }

  lastWheelEventAt = now;
  lastMomentumWheelAt = -Infinity;

  if (window.scrollY > 2) {
    wheelAccum = 0;
    return;
  }

  const sign = Math.sign(delta);
  const wantActivate = scene === "intro" && sign > 0;
  const blockReverseBurst =
    now - lastExpandBlockAt < 220 && now - prev < 50;
  const canIntro = scene === "active" && sign < 0 && !blockReverseBurst;

  if (!wantActivate && !canIntro) {
    wheelAccum = 0;
    return;
  }

  event.preventDefault();
  event.stopPropagation();

  wheelAccum = now - prev > 120 || Math.sign(wheelAccum) !== sign ? delta : wheelAccum + delta;
  if (Math.abs(wheelAccum) < 4) return;

  lastWheelMag = mag;
  wheelAccum = 0;
  triggerScene(wantActivate);
}

const COLLAPSE_KEYS = new Set(["PageDown", "ArrowDown", " ", "Spacebar"]);
const EXPAND_KEYS = new Set(["PageUp", "ArrowUp"]);

export function handleLandingKeydown(event: KeyboardEvent) {
  if (!isDesktopLandingSplitContext() || isTransitioning()) return;
  if (guardActive()) {
    event.preventDefault();
    return;
  }
  if (window.scrollY > 2) return;
  if (interactionBlocked(event.target)) return;

  const down =
    event.key === "ArrowDown" ||
    event.key === "PageDown" ||
    (event.code === "Space" && !event.shiftKey);
  const up =
    event.key === "ArrowUp" ||
    event.key === "PageUp" ||
    (event.code === "Space" && event.shiftKey);

  if (!down && !up) return;

  if (scene === "intro" && down && !event.repeat) {
    event.preventDefault();
    triggerScene(true);
    return;
  }

  if (scene === "active" && up && !event.repeat) {
    event.preventDefault();
    triggerScene(false);
  }
}

function promoteActiveIfScrolled() {
  const main = getHomeLandingMain();
  if (!main) return;
  const scrolled = window.scrollY > 2;
  if (scrolled && !scrolledFromTop) lastExpandBlockAt = performance.now();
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
  const onClick = (event: MouseEvent) => {
    const t = event.target;
    if (t instanceof Element && t.closest('a[href^="#"]')) {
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
      clearTimeout(transitionTimer);
      applyScene(main, scene === "entering" ? "active" : "intro", true);
    }
  };

  const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  reducedMq.addEventListener("change", onReducedMotion);

  window.addEventListener("wheel", onWheel, { passive: false, capture: true });
  window.addEventListener("keydown", onKey);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", onHash);
  window.addEventListener("popstate", onHash);
  window.addEventListener("pageshow", () => {
    if (shouldStartActive()) applyScene(main, "active", true);
  });
  main.addEventListener("click", onClick);
  main.addEventListener("focusin", onFocusIn);

  detachSplitListeners = () => {
    clearTimeout(transitionTimer);
    window.removeEventListener("wheel", onWheel, true);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("hashchange", onHash);
    window.removeEventListener("popstate", onHash);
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