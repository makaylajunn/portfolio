"use client";

import { DESKTOP_HERO_LOCK_CLASS } from "@/lib/home/desktopHeroLock";
import { useEffect } from "react";

const DESKTOP_LOCK_MQ = "(hover: hover) and (min-width: 48rem)";

/**
 * Desktop `/` only: hero-lock until the first user wheel/touchpad scroll.
 * Nav programmatic scroll unlocks via smoothScroll (not this listener).
 */
export function DesktopHeroLock() {
  useEffect(() => {
    if (!window.matchMedia(DESKTOP_LOCK_MQ).matches) return;

    const main = document.querySelector("main.home-landing");
    if (!main) return;

    const onWheel = (event: WheelEvent) => {
      if (!main.classList.contains(DESKTOP_HERO_LOCK_CLASS)) return;
      if (Math.abs(event.deltaY) < 0.5 && Math.abs(event.deltaX) < 0.5) return;
      main.classList.remove(DESKTOP_HERO_LOCK_CLASS);
      window.removeEventListener("wheel", onWheel, true);
    };

    window.addEventListener("wheel", onWheel, { passive: true, capture: true });

    return () => {
      window.removeEventListener("wheel", onWheel, true);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia(DESKTOP_LOCK_MQ).matches) return;
    document.querySelector("main.home-landing")?.classList.remove(DESKTOP_HERO_LOCK_CLASS);
  }, []);

  return null;
}