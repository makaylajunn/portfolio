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

export function cancelSmoothScroll() {
  if (!activeScrollCancel) return;
  const cancel = activeScrollCancel;
  activeScrollCancel = null;
  cancel();
}

function easeOutQuart(t: number) {
  return 1 - (1 - t) ** 4;
}

export function smoothScrollTo(
  top: number,
  durationMs = NAV_SCROLL_DURATION_MS,
  onComplete?: () => void,
  onCancel?: () => void,
) {
  cancelSmoothScroll();
  cancelDesktopTopScroll();

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const target = Math.max(0, Math.min(top, maxScroll));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, target);
    onComplete?.();
    return;
  }

  const startY = window.scrollY;
  const delta = target - startY;
  if (Math.abs(delta) < 1) {
    if (delta !== 0) window.scrollTo(0, target);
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
    window.scrollTo(0, startY + delta * easeOutQuart(t));
    if (t < 1) rafId = requestAnimationFrame(frame);
    else stop(true);
  }

  rafId = requestAnimationFrame(frame);
}

function scrollElementToNavTarget(el: HTMLElement, onComplete?: () => void) {
  const pad =
    Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) ||
    96;
  const top = el.getBoundingClientRect().top + window.scrollY - pad;
  smoothScrollTo(top, NAV_SCROLL_DURATION_MS, onComplete);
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

    const elTop = el.getBoundingClientRect().top + window.scrollY;
    const elHeight = el.offsetHeight;
    const viewport = window.innerHeight;
    let target = elTop - (viewport - elHeight) / 2;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - viewport,
    );
    target = Math.max(0, Math.min(target, maxScroll));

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
      window.scrollTo(0, target);
      done();
      return;
    }

    smoothScrollTo(target, NAV_SCROLL_DURATION_MS, done, unlock);
  });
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
