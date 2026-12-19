/** Desktop landing: hero fills viewport until the first user wheel/touchpad scroll. */
export const DESKTOP_HERO_LOCK_CLASS = "home-landing--hero-lock";

const DESKTOP_LOCK_MQ = "(hover: hover) and (min-width: 48rem)";

export function isDesktopHeroLockContext(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_LOCK_MQ).matches;
}

export function getHomeLandingMain(): HTMLElement | null {
  return document.querySelector("main.home-landing");
}

/** Sync unlock before programmatic nav scroll so layout matches scrolled (Figma) spacing. */
export function unlockDesktopHeroLockIfNeeded(): boolean {
  const main = getHomeLandingMain();
  if (!main?.classList.contains(DESKTOP_HERO_LOCK_CLASS)) return false;
  main.classList.remove(DESKTOP_HERO_LOCK_CLASS);
  return true;
}

/** Run `fn` after unlock reflow (double rAF when unlock ran). */
export function afterDesktopHeroLockLayout(fn: () => void) {
  if (unlockDesktopHeroLockIfNeeded()) {
    requestAnimationFrame(() => requestAnimationFrame(fn));
    return;
  }
  fn();
}