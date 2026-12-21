"use client";

import { usePrefersNoHover } from "@/components/home/HeroHeadline";
import { PAGE_RISE_MS } from "@/lib/pageEnterReplay";
import {
  markTouchIntroSeen,
  revealTouchLandingImmediately,
  shouldSkipTouchIntro,
  subscribeHeroTouchIntroComplete,
  subscribeTouchLandingReveal,
} from "@/lib/touchIntroState";
import { useEffect, useLayoutEffect, useState } from "react";

export { revealTouchLandingImmediately };

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Keep in sync with `.home-touch-fade--in` transition in globals.css */
export const TOUCH_BLOCK_FADE_MS = 1150;

/** Minimum scroll offset (px) that signals the user is scrolling past the hero during the intro. */
const EARLY_SCROLL_REVEAL_PX = 48;

/** 0 = tagline intro only; 1 = portrait + subtext; 2 = work and below */
export type TouchLandingStep = 0 | 1 | 2;

function touchBlockClass(
  minStep: TouchLandingStep,
  noHover: boolean | null,
  step: number,
  ready = false,
): string {
  if (noHover === false) return "";
  if (noHover === null) return "home-touch-fade--wait";
  if (ready) return "home-touch-fade--ready";
  return step >= minStep ? "home-touch-fade--in" : "home-touch-fade--wait";
}

/** Touch landing: tagline intro → portrait + subtext fade → the rest of the page. */
export function useTouchLandingSequence() {
  const noHover = usePrefersNoHover();
  const [state, setState] = useState<{ step: number; ready: boolean }>({
    step: 0,
    ready: false,
  });

  useIsomorphicLayoutEffect(() => {
    if (noHover === false) {
      setState({ step: 2, ready: true });
      return;
    }
    if (noHover !== true) return;

    if (shouldSkipTouchIntro() || window.scrollY > EARLY_SCROLL_REVEAL_PX) {
      markTouchIntroSeen();
      setState({ step: 2, ready: true });
      return;
    }

    setState({ step: 0, ready: false });

    const mountedAt = Date.now();
    const timers: ReturnType<typeof setTimeout>[] = [];

    const onRevealNow = () => {
      timers.forEach(clearTimeout);
      timers.length = 0;
      setState({ step: 2, ready: true });
    };

    const unsubReveal = subscribeTouchLandingReveal(onRevealNow);

    const unsubIntro = subscribeHeroTouchIntroComplete(() => {
      requestAnimationFrame(() => {
        setState({ step: 1, ready: false });
        timers.push(
          setTimeout(
            () => setState({ step: 2, ready: false }),
            TOUCH_BLOCK_FADE_MS,
          ),
        );
      });
    });

    const onScroll = () => {
      if (window.scrollY > EARLY_SCROLL_REVEAL_PX) {
        revealTouchLandingImmediately();
      }
    };

    const onPageHide = () => {
      markTouchIntroSeen();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", onPageHide);

    return () => {
      unsubReveal();
      unsubIntro();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", onPageHide);
      timers.forEach(clearTimeout);
      // Mark seen when navigating away mid-intro, while staying immune to dev StrictMode's <10ms remount.
      if (Date.now() - mountedAt > 300 || window.location.pathname !== "/") {
        markTouchIntroSeen();
      }
    };
  }, [noHover]);

  return (minStep: TouchLandingStep) =>
    touchBlockClass(minStep, noHover, state.step, state.ready);
}

/**
 * About (and similar pages): after hero `.rise` finishes, fade in the rest like home step 2.
 * Hover / reduced-motion: show everything immediately.
 */
export function useTouchContentReveal(afterHeroMs = PAGE_RISE_MS) {
  const noHover = usePrefersNoHover();
  const [state, setState] = useState<{ step: number; ready: boolean }>({
    step: 0,
    ready: false,
  });

  useIsomorphicLayoutEffect(() => {
    if (noHover === false) {
      setState({ step: 2, ready: true });
      return;
    }
    if (noHover === null) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState({ step: 2, ready: true });
      return;
    }

    setState({ step: 0, ready: false });
    const t = setTimeout(() => setState({ step: 2, ready: false }), afterHeroMs);
    const unsubReveal = subscribeTouchLandingReveal(() => {
      clearTimeout(t);
      setState({ step: 2, ready: true });
    });
    return () => {
      unsubReveal();
      clearTimeout(t);
    };
  }, [noHover, afterHeroMs]);

  return touchBlockClass(2, noHover, state.step, state.ready);
}
