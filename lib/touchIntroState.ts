"use client";

/** Fired when touch hero tagline sequence finishes (incl. trust-driven close). */
export const HERO_TOUCH_INTRO_COMPLETE = "portfolio:hero-touch-intro-complete";

/** Fired to immediately reveal all touch landing blocks (nav click or early scroll). */
export const TOUCH_LANDING_REVEAL_EVENT = "portfolio:touch-reveal-now";

const TOUCH_INTRO_SEEN_KEY = "portfolio:touch-intro-seen";

let heroTouchIntroComplete = false;
/**
 * Evaluated once per document load (not on client-side SPA transitions) so a
 * browser refresh on `/` replays the touch hero intro, while SPA Back/return
 * navigations within the same document still remember the user already saw it.
 */
let documentLoadChecked = false;
let seenInMemory = false;

function getNavigationEntry(): PerformanceNavigationTiming | undefined {
  if (typeof performance === "undefined") return undefined;
  try {
    return performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
  } catch {
    return undefined;
  }
}

function isDocumentReloadOnHome(): boolean {
  if (typeof window === "undefined") return false;

  const nav = getNavigationEntry();
  const isReload = nav?.type
    ? nav.type === "reload"
    : typeof performance !== "undefined" &&
      "navigation" in performance &&
      (performance as Performance & { navigation?: { type?: number } })
        .navigation?.type === 1;

  if (!isReload) return false;

  // Prefer the initially loaded URL (`nav.name`) so refreshing `/work/[slug]`
  // and later hitting Back to `/` (SPA) is never mistaken for refreshing `/`.
  if (nav?.name) {
    try {
      const loaded = new URL(nav.name, window.location.href);
      return (
        loaded.pathname === "/" && loaded.hash.replace(/^#/, "") === ""
      );
    } catch {
      /* fall through to window.location */
    }
  }

  return (
    window.location.pathname === "/" &&
    window.location.hash.replace(/^#/, "") === ""
  );
}

function readSeenFromStorage(): boolean {
  try {
    return sessionStorage.getItem(TOUCH_INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function writeSeenToStorage() {
  try {
    sessionStorage.setItem(TOUCH_INTRO_SEEN_KEY, "1");
  } catch {
    /* private mode / blocked storage */
  }
}

function clearSeenFromStorage() {
  try {
    sessionStorage.removeItem(TOUCH_INTRO_SEEN_KEY);
  } catch {
    /* ignore */
  }
}

function ensureDocumentReloadHandled() {
  if (documentLoadChecked || typeof window === "undefined") return;
  documentLoadChecked = true;

  if (isDocumentReloadOnHome()) {
    seenInMemory = false;
    heroTouchIntroComplete = false;
    clearSeenFromStorage();
  }
}

export function hasSeenTouchIntro(): boolean {
  if (typeof window === "undefined") return false;
  ensureDocumentReloadHandled();
  if (seenInMemory) return true;
  if (readSeenFromStorage()) {
    seenInMemory = true;
    return true;
  }
  return false;
}

export function markTouchIntroSeen() {
  if (typeof window === "undefined") return;
  ensureDocumentReloadHandled();
  seenInMemory = true;
  writeSeenToStorage();
}

/**
 * True when the mobile landing hero intro should be skipped and the whole page
 * should render immediately in its settled state:
 * - `prefers-reduced-motion: reduce`
 * - URL has a hash target (e.g. `/#work`, `/#play`, `/#contact`)
 * - The user has already seen the intro in this tab (until they refresh `/`)
 */
export function shouldSkipTouchIntro(): boolean {
  if (typeof window === "undefined") return false;
  ensureDocumentReloadHandled();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  if (window.location.hash.replace(/^#/, "") !== "") return true;
  return hasSeenTouchIntro();
}

export function resetHeroTouchIntroComplete() {
  heroTouchIntroComplete = false;
}

export function dispatchHeroTouchIntroComplete() {
  markTouchIntroSeen();
  if (heroTouchIntroComplete) return;
  heroTouchIntroComplete = true;
  window.dispatchEvent(new Event(HERO_TOUCH_INTRO_COMPLETE));
}

/** Runs immediately if the touch hero intro already finished (avoids missed events). */
export function subscribeHeroTouchIntroComplete(listener: () => void) {
  if (heroTouchIntroComplete) {
    requestAnimationFrame(listener);
  }
  window.addEventListener(HERO_TOUCH_INTRO_COMPLETE, listener);
  return () =>
    window.removeEventListener(HERO_TOUCH_INTRO_COMPLETE, listener);
}

/** Immediately complete any pending touch intro fade (nav click or user scroll). */
export function revealTouchLandingImmediately() {
  if (typeof window === "undefined") return;
  markTouchIntroSeen();
  heroTouchIntroComplete = true;
  window.dispatchEvent(new Event(TOUCH_LANDING_REVEAL_EVENT));
}

export function subscribeTouchLandingReveal(listener: () => void) {
  window.addEventListener(TOUCH_LANDING_REVEAL_EVENT, listener);
  return () =>
    window.removeEventListener(TOUCH_LANDING_REVEAL_EVENT, listener);
}
