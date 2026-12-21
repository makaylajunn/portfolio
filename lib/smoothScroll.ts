import {
  cancelDesktopTopScroll,
  ensureDesktopLandingCollapsed,
  isDesktopLandingSplitContext,
  scrollToTopAndExpandSplit,
} from "@/lib/home/desktopLandingSplit";
import { revealTouchLandingImmediately } from "@/lib/touchLandingSequence";

/** In-page nav scroll — ~15% slower and softer than a typical ~1s smooth scroll. */
export const NAV_SCROLL_DURATION_MS = 1150;

/** Keep the clicked pill “active” until the scroll animation finishes. */
export const NAV_SCROLL_LOCK_MS = NAV_SCROLL_DURATION_MS + 280;

const USER_SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
]);

let activeScrollCancel: (() => void) | null = null;
let activeHashAlignCancel: (() => void) | null = null;

export function cancelSmoothScroll() {
  if (activeHashAlignCancel) {
    const cancelAlign = activeHashAlignCancel;
    activeHashAlignCancel = null;
    cancelAlign();
  }
  if (!activeScrollCancel) return;
  const cancel = activeScrollCancel;
  activeScrollCancel = null;
  cancel();
}

function easeOutQuart(t: number) {
  return 1 - (1 - t) ** 4;
}

function clampScrollTarget(rawTop: number): number {
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  return Math.max(0, Math.min(rawTop, maxScroll));
}

function resolveScrollTarget(top: number | (() => number)): number {
  return clampScrollTarget(typeof top === "function" ? top() : top);
}

export function getSectionScrollTop(el: HTMLElement): number {
  const pad =
    Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) ||
    96;
  const margin = Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  return clampScrollTarget(
    el.getBoundingClientRect().top + window.scrollY - pad - margin,
  );
}

export function getContactScrollTop(el: HTMLElement): number {
  const elTop = el.getBoundingClientRect().top + window.scrollY;
  const elHeight = el.offsetHeight;
  const viewport = window.innerHeight;
  return clampScrollTarget(elTop - (viewport - elHeight) / 2);
}

export function smoothScrollTo(
  top: number | (() => number),
  durationMs = NAV_SCROLL_DURATION_MS,
  onComplete?: () => void,
  onCancel?: () => void,
) {
  cancelSmoothScroll();
  cancelDesktopTopScroll();

  const initialTarget = resolveScrollTarget(top);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, initialTarget);
    onComplete?.();
    return;
  }

  const startY = window.scrollY;
  const initialDelta = initialTarget - startY;
  if (Math.abs(initialDelta) < 1) {
    if (initialDelta !== 0) window.scrollTo(0, initialTarget);
    onComplete?.();
    return;
  }

  const start = performance.now();
  let rafId = 0;
  let stopped = false;

  const detachInterrupts = () => {
    window.removeEventListener("wheel", onUserInterrupt, true);
    window.removeEventListener("touchstart", onUserInterrupt, true);
    window.removeEventListener("keydown", onKeyInterrupt, true);
  };

  const stop = (completed: boolean) => {
    if (stopped) return;
    stopped = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    detachInterrupts();
    if (activeScrollCancel === cancelSelf) {
      activeScrollCancel = null;
    }
    if (completed) onComplete?.();
    else onCancel?.();
  };

  const cancelSelf = () => stop(false);

  function onUserInterrupt() {
    stop(false);
  }

  function onKeyInterrupt(event: KeyboardEvent) {
    if (USER_SCROLL_KEYS.has(event.key)) {
      stop(false);
    }
  }

  activeScrollCancel = cancelSelf;
  window.addEventListener("wheel", onUserInterrupt, {
    passive: true,
    capture: true,
  });
  window.addEventListener("touchstart", onUserInterrupt, {
    passive: true,
    capture: true,
  });
  window.addEventListener("keydown", onKeyInterrupt, {
    passive: true,
    capture: true,
  });

  function frame(now: number) {
    if (stopped) return;
    const t = Math.min(1, (now - start) / durationMs);
    const currentTarget = resolveScrollTarget(top);
    window.scrollTo(0, startY + (currentTarget - startY) * easeOutQuart(t));
    if (t < 1) rafId = requestAnimationFrame(frame);
    else stop(true);
  }

  rafId = requestAnimationFrame(frame);
}

function scrollElementToNavTarget(el: HTMLElement, onComplete?: () => void) {
  smoothScrollTo(() => getSectionScrollTop(el), NAV_SCROLL_DURATION_MS, onComplete);
}

export function scrollToSectionId(id: string) {
  revealTouchLandingImmediately();
  ensureDesktopLandingCollapsed(() => {
    const el = document.getElementById(id);
    if (!el) return;
    scrollElementToNavTarget(el);
  });
}

/** Fired when a programmatic scroll to #contact begins (headline read-in runs in sync). */
export const CONTACT_SECTION_ENTER = "portfolio:contact-enter";

/** While set, footer IO should not re-trigger read-in during the contact scroll. */
export const CONTACT_SCROLL_LOCK_CLASS = "contact-scroll-lock";

/** Center #contact in the viewport (panel is sized to fit below the fixed nav). */
export function scrollContactIntoView(onComplete?: () => void) {
  revealTouchLandingImmediately();
  ensureDesktopLandingCollapsed(() => {
    const el = document.getElementById("contact");
    if (!el) return;

    document.documentElement.classList.add(CONTACT_SCROLL_LOCK_CLASS);
    window.dispatchEvent(new Event(CONTACT_SECTION_ENTER));

    const unlock = () => {
      document.documentElement.classList.remove(CONTACT_SCROLL_LOCK_CLASS);
    };
    const done = () => {
      unlock();
      onComplete?.();
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cancelSmoothScroll();
      cancelDesktopTopScroll();
      window.scrollTo(0, getContactScrollTop(el));
      done();
      return;
    }

    smoothScrollTo(
      () => getContactScrollTop(el),
      NAV_SCROLL_DURATION_MS,
      done,
      unlock,
    );
  });
}

/**
 * Align immediately to a hash target when landing on `/` from another route
 * (e.g. About → Work), and keep it locked across initial hydration/font/image
 * layout shifts until settled or the user interacts.
 */
export function alignSectionToHashOnLoad(id: string): () => void {
  cancelSmoothScroll();
  cancelDesktopTopScroll();

  let cancelled = false;
  let rafId = 0;
  let settleTimer = 0;
  let resizeObserver: ResizeObserver | null = null;

  const isContact = id === "contact";

  const alignNow = () => {
    if (cancelled) return false;
    const el = document.getElementById(id);
    if (!el) return false;
    const target = isContact ? getContactScrollTop(el) : getSectionScrollTop(el);
    if (Math.abs(window.scrollY - target) >= 0.5) {
      window.scrollTo(0, target);
    }
    return true;
  };

  const detach = () => {
    if (cancelled) return;
    cancelled = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (settleTimer) {
      window.clearTimeout(settleTimer);
      settleTimer = 0;
    }
    resizeObserver?.disconnect();
    resizeObserver = null;
    window.removeEventListener("load", onLoad);
    window.removeEventListener("wheel", detach, true);
    window.removeEventListener("touchstart", detach, true);
    window.removeEventListener("pointerdown", detach, true);
    window.removeEventListener("keydown", onKeyInterrupt, true);
    if (isContact) {
      document.documentElement.classList.remove(CONTACT_SCROLL_LOCK_CLASS);
    }
    if (activeHashAlignCancel === detach) {
      activeHashAlignCancel = null;
    }
  };

  const onLoad = () => {
    alignNow();
  };

  const onKeyInterrupt = (event: KeyboardEvent) => {
    if (USER_SCROLL_KEYS.has(event.key)) {
      detach();
    }
  };

  activeHashAlignCancel = detach;
  window.addEventListener("wheel", detach, { passive: true, capture: true });
  window.addEventListener("touchstart", detach, { passive: true, capture: true });
  window.addEventListener("pointerdown", detach, { passive: true, capture: true });
  window.addEventListener("keydown", onKeyInterrupt, {
    passive: true,
    capture: true,
  });

  revealTouchLandingImmediately();
  ensureDesktopLandingCollapsed(() => {
    if (cancelled) return;

    if (isContact) {
      document.documentElement.classList.add(CONTACT_SCROLL_LOCK_CLASS);
      window.dispatchEvent(new Event(CONTACT_SECTION_ENTER));
    }

    let attempts = 0;
    const tryAlign = () => {
      if (cancelled) return;
      if (alignNow()) {
        // Re-align one frame later to catch any post-paint font/grid adjustment.
        rafId = requestAnimationFrame(() => {
          alignNow();
        });
        return;
      }
      if (attempts++ < 24) {
        rafId = requestAnimationFrame(tryAlign);
      }
    };

    tryAlign();

    if (typeof ResizeObserver !== "undefined") {
      const heroViewport = document.querySelector(".home-hero-viewport");
      const targetEl = document.getElementById(id);
      if (heroViewport || targetEl) {
        resizeObserver = new ResizeObserver(() => {
          alignNow();
        });
        if (heroViewport) resizeObserver.observe(heroViewport);
        if (targetEl) resizeObserver.observe(targetEl);
      }
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) alignNow();
      });
    }

    if (document.readyState !== "complete") {
      window.addEventListener("load", onLoad, { once: true });
    }

    settleTimer = window.setTimeout(detach, 1200);
  });

  return detach;
}

export function scrollToPageTop(event?: { preventDefault: () => void }) {
  event?.preventDefault();
  cancelSmoothScroll();
  if (
    typeof window !== "undefined" &&
    window.location.pathname === "/" &&
    isDesktopLandingSplitContext()
  ) {
    scrollToTopAndExpandSplit();
    return;
  }
  smoothScrollTo(0);
}
