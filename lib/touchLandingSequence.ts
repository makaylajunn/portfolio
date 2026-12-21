"use client";

import {
  subscribeHeroTouchIntroComplete,
  usePrefersNoHover,
} from "@/components/home/HeroHeadline";
import { PAGE_RISE_MS } from "@/lib/pageEnterReplay";
import { useEffect, useState } from "react";

/** Keep in sync with `.home-touch-fade--in` transition in globals.css */
export const TOUCH_BLOCK_FADE_MS = 1150;

const TOUCH_LANDING_REVEAL_EVENT = "portfolio:touch-reveal-now";

/** Immediately complete any pending touch intro fade when the user clicks a nav link. */
export function revealTouchLandingImmediately() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(TOUCH_LANDING_REVEAL_EVENT));
}

/** 0 = tagline intro only; 1 = portrait + subtext; 2 = work and below */
export type TouchLandingStep = 0 | 1 | 2;

function touchBlockClass(
  minStep: TouchLandingStep,
  noHover: boolean | null,
  step: number,
): string {
  if (noHover === false) return "";
  if (noHover === null) return "home-touch-fade--wait";
  return step >= minStep ? "home-touch-fade--in" : "home-touch-fade--wait";
}

function skipTouchLandingSequence() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  return window.location.hash.replace(/^#/, "") !== "";
}

/** Touch landing: tagline intro → portrait + subtext fade → the rest of the page. */
export function useTouchLandingSequence() {
  const noHover = usePrefersNoHover();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (noHover === false) setStep(2);
  }, [noHover]);

  useEffect(() => {
    if (noHover !== true) return;

    if (skipTouchLandingSequence()) {
      setStep(2);
      return;
    }

    setStep(0);

    const timers: ReturnType<typeof setTimeout>[] = [];

    const onRevealNow = () => {
      timers.forEach(clearTimeout);
      timers.length = 0;
      setStep(2);
    };

    window.addEventListener(TOUCH_LANDING_REVEAL_EVENT, onRevealNow);

    const unsub = subscribeHeroTouchIntroComplete(() => {
      requestAnimationFrame(() => {
        setStep(1);
        timers.push(
          setTimeout(() => setStep(2), TOUCH_BLOCK_FADE_MS),
        );
      });
    });

    return () => {
      window.removeEventListener(TOUCH_LANDING_REVEAL_EVENT, onRevealNow);
      unsub();
      timers.forEach(clearTimeout);
    };
  }, [noHover]);

  return (minStep: TouchLandingStep) =>
    touchBlockClass(minStep, noHover, step);
}

/**
 * About (and similar pages): after hero `.rise` finishes, fade in the rest like home step 2.
 * Hover / reduced-motion: show everything immediately.
 */
export function useTouchContentReveal(afterHeroMs = PAGE_RISE_MS) {
  const noHover = usePrefersNoHover();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (noHover === false) {
      setStep(2);
      return;
    }
    if (noHover === null) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(2);
      return;
    }

    setStep(0);
    const t = setTimeout(() => setStep(2), afterHeroMs);
    const onRevealNow = () => {
      clearTimeout(t);
      setStep(2);
    };
    window.addEventListener(TOUCH_LANDING_REVEAL_EVENT, onRevealNow);
    return () => {
      window.removeEventListener(TOUCH_LANDING_REVEAL_EVENT, onRevealNow);
      clearTimeout(t);
    };
  }, [noHover, afterHeroMs]);

  return touchBlockClass(2, noHover, step);
}
