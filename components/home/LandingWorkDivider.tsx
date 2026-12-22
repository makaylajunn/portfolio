"use client";

import {
  LANDING_DIVIDER_DRAW_EVENT,
  LANDING_DIVIDER_RESET_EVENT,
} from "@/lib/home/desktopLandingSplit";
import { useEffect, useLayoutEffect, useRef } from "react";

/** Mostly-straight, gently organic hand-drawn line spanning the 1000px landing rail. */
const DIVIDER_LINE_PATH =
  "M 2 26.6 C 85 27.6, 170 28.0, 265 26.4 C 365 25.0, 470 25.4, 575 26.8 C 660 27.8, 735 25.4, 825 25.9 C 890 26.3, 938 26.9, 972 26.4";

const LINE_END_X = 972;
const LINE_END_Y = 26.4;

/** Smooth, readable hand-sketch duration that continues to completion even while scrolling. */
const DRAW_DURATION_MS = 1350;

function drawEase(t: number): number {
  return 1 - (1 - t) ** 2.1;
}

/**
 * Hand-drawn divider below the desktop landing hero.
 * Draws left-to-right with the pen tip whenever the user scrolls down from the
 * centered `intro` hero, and quietly resets while hidden in `intro` so returning
 * to the top and scrolling down again replays the sketch cleanly.
 */
export function LandingWorkDivider() {
  const pathRef = useRef<SVGPathElement>(null);
  const penRef = useRef<SVGGElement>(null);
  const rafRef = useRef(0);

  useLayoutEffect(() => {
    const pathEl = pathRef.current;
    const penEl = penRef.current;
    if (!pathEl || !penEl) return;

    const totalLength = pathEl.getTotalLength();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const main = document.querySelector<HTMLElement>("main.home-landing");
    const startsInIntro = main?.dataset.scene === "intro";

    if (reduced || !startsInIntro) {
      pathEl.style.strokeDasharray = "";
      pathEl.style.strokeDashoffset = "";
      const endPt = pathEl.getPointAtLength(totalLength);
      penEl.setAttribute("transform", `translate(${endPt.x}, ${endPt.y})`);
      return;
    }

    // Prime at 0% while hidden in `intro` so frame 0 of scrolling down starts cleanly.
    pathEl.style.strokeDasharray = `${totalLength}`;
    pathEl.style.strokeDashoffset = `${totalLength}`;
    const startPt = pathEl.getPointAtLength(0);
    penEl.setAttribute("transform", `translate(${startPt.x}, ${startPt.y})`);
  }, []);

  useEffect(() => {
    const onReset = () => {
      const pathEl = pathRef.current;
      const penEl = penRef.current;
      if (!pathEl || !penEl) return;

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }

      const totalLength = pathEl.getTotalLength();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        pathEl.style.strokeDasharray = "";
        pathEl.style.strokeDashoffset = "";
        const endPt = pathEl.getPointAtLength(totalLength);
        penEl.setAttribute("transform", `translate(${endPt.x}, ${endPt.y})`);
        return;
      }

      // Reset silently while `.home-landing-body` is hidden in `intro`.
      pathEl.style.strokeDasharray = `${totalLength}`;
      pathEl.style.strokeDashoffset = `${totalLength}`;
      const startPt = pathEl.getPointAtLength(0);
      penEl.setAttribute("transform", `translate(${startPt.x}, ${startPt.y})`);
    };

    const onDraw = () => {
      const pathEl = pathRef.current;
      const penEl = penRef.current;
      if (!pathEl || !penEl) return;

      const totalLength = pathEl.getTotalLength();
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const finish = () => {
        rafRef.current = 0;
        pathEl.style.strokeDasharray = "";
        pathEl.style.strokeDashoffset = "";
        const endPt = pathEl.getPointAtLength(totalLength);
        penEl.setAttribute("transform", `translate(${endPt.x}, ${endPt.y})`);
      };

      if (reduced) {
        finish();
        return;
      }

      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      pathEl.style.strokeDasharray = `${totalLength}`;
      pathEl.style.strokeDashoffset = `${totalLength}`;
      const start = performance.now();

      const frame = (now: number) => {
        const t = Math.min(1, (now - start) / DRAW_DURATION_MS);
        const eased = drawEase(t);
        const dist = eased * totalLength;
        pathEl.style.strokeDashoffset = `${totalLength - dist}`;

        const pt = pathEl.getPointAtLength(dist);
        const wobbleDeg = Math.sin(t * Math.PI * 7) * 2.2 * (1 - t);
        penEl.setAttribute(
          "transform",
          `translate(${pt.x}, ${pt.y}) rotate(${wobbleDeg.toFixed(2)})`,
        );

        if (t < 1) {
          rafRef.current = requestAnimationFrame(frame);
        } else {
          finish();
        }
      };

      rafRef.current = requestAnimationFrame(frame);
    };

    window.addEventListener(LANDING_DIVIDER_RESET_EVENT, onReset);
    window.addEventListener(LANDING_DIVIDER_DRAW_EVENT, onDraw);
    return () => {
      window.removeEventListener(LANDING_DIVIDER_RESET_EVENT, onReset);
      window.removeEventListener(LANDING_DIVIDER_DRAW_EVENT, onDraw);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, []);

  return (
    <div
      className="home-landing-work-divider"
      role="presentation"
      aria-hidden
    >
      <svg
        viewBox="0 0 1000 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full -mt-5 overflow-visible text-divider"
      >
        <path
          ref={pathRef}
          d={DIVIDER_LINE_PATH}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Pen nib anchored at local (0, 0) so translate/rotate keeps tip locked to the line */}
        <g
          ref={penRef}
          transform={`translate(${LINE_END_X}, ${LINE_END_Y})`}
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path d="M 0 0 C 0.35 -3.4 1.45 -6.9 3.4 -9.2 L 16.4 -22.2 A 4.1 4.1 0 0 1 22.2 -16.4 L 9.2 -3.4 C 6.9 -1.45 3.4 -0.35 0 0 Z" />
          <path d="M 3.4 -9.2 L 9.2 -3.4" />
        </g>
      </svg>
    </div>
  );
}
