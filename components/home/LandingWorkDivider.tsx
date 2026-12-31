"use client";

import { SparklesIcon } from "@/components/icons/UiIcons";
import {
  LANDING_DIVIDER_DRAW_EVENT,
  LANDING_DIVIDER_RESET_EVENT,
} from "@/lib/home/desktopLandingSplit";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";

const emptySubscribe = () => () => {};

function useLandingMain(): HTMLElement | null {
  return useSyncExternalStore(
    emptySubscribe,
    () => document.querySelector<HTMLElement>("main.home-landing"),
    () => null,
  );
}

/** Mostly-straight, gently organic hand-drawn line spanning the 1000px landing rail. */
const DIVIDER_LINE_PATH =
  "M 2 26.6 C 85 27.6, 170 28.0, 265 26.4 C 365 25.0, 470 25.4, 575 26.8 C 660 27.8, 735 25.4, 825 25.9 C 890 26.3, 938 26.9, 972 26.4";

const LINE_VIEWBOX_WIDTH = 1000;
const LINE_END_X = 972;
const LINE_END_Y = 26.4;
const LINE_STROKE_WIDTH = 1.5;
/** Percentage inset from the divider's right edge to the drawn line's visual right tip (including round cap). */
const LINE_RIGHT_INSET = `${((LINE_VIEWBOX_WIDTH - (LINE_END_X + LINE_STROKE_WIDTH / 2)) / LINE_VIEWBOX_WIDTH) * 100}%`;
/** Offsets each CTA button right by its pr-2 (0.5rem) hit-area buffer so the visible label stays flush with LINE_RIGHT_INSET. */
const CTA_RIGHT_OFFSET = `calc(${LINE_RIGHT_INSET} - 0.5rem)`;

/** Smooth, readable hand-sketch duration that continues to completion even while scrolling. */
const DRAW_DURATION_MS = 1350;

/** Interactive selectors that keep normal click/cursor behavior even while holding the pen. */
const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, header, dialog, [role="dialog"], [role="button"]';

const DOODLE_ACTIVE_CLASS = "landing-doodle-active";

type Point = { x: number; y: number };
type DoodleStroke = { id: number; d: string };

function drawEase(t: number): number {
  return 1 - (1 - t) ** 2.1;
}

/** Convert pointer samples into a smooth quadratic-Bezier SVG path. */
function pointsToSmoothPath(pts: Point[]): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) {
    const p = pts[0];
    return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${(p.x + 0.1).toFixed(1)} ${(p.y + 0.1).toFixed(1)}`;
  }
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    const my = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

/** Shared pen outline with nib anchored at local (0, 0). */
function PenOutlinePaths() {
  return (
    <>
      <path d="M 0 0 C 0.35 -3.4 1.45 -6.9 3.4 -9.2 L 16.4 -22.2 A 4.1 4.1 0 0 1 22.2 -16.4 L 9.2 -3.4 C 6.9 -1.45 3.4 -0.35 0 0 Z" />
      <path d="M 3.4 -9.2 L 9.2 -3.4" />
    </>
  );
}

/**
 * Hand-drawn divider below the desktop landing hero.
 *
 * Currently shelved (not rendered in `LandingWorkSection.tsx`) and preserved intact for future
 * reuse. Re-importing and rendering `<LandingWorkDivider />` above `.home-work-label` in
 * `components/home/LandingWorkSection.tsx` restores the full drawing animation, pen doodling,
 * CTAs, and divider spacing automatically.
 *
 * - Draws left-to-right with the pen tip whenever the user scrolls down from centered `intro`,
 *   and quietly resets while hidden in `intro` so returning to the top replays cleanly.
 * - Once drawn, hovering the resting pen shows a "draw with me!" cursor pill; grabbing/clicking
 *   the pen lets the user doodle freely on the landing page and clear doodles with "clear canvas".
 */
export function LandingWorkDivider() {
  const pathRef = useRef<SVGPathElement>(null);
  const penRef = useRef<SVGGElement>(null);
  const rafRef = useRef(0);

  const hoverPillRef = useRef<HTMLDivElement>(null);
  const heldPenRef = useRef<HTMLDivElement>(null);
  const heldPenSvgRef = useRef<SVGSVGElement>(null);
  const livePathRef = useRef<SVGPathElement>(null);

  const livePointsRef = useRef<Point[]>([]);
  const isPressingRef = useRef(false);
  const pointerPosRef = useRef<Point>({ x: -200, y: -200 });
  const grabPendingRef = useRef<Point | null>(null);
  const justPickedUpRef = useRef(false);
  const strokeIdRef = useRef(0);
  const sparkleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const landingMain = useLandingMain();
  const [isIntroDrawing, setIsIntroDrawing] = useState(false);
  const [penHovered, setPenHovered] = useState(false);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [strokes, setStrokes] = useState<DoodleStroke[]>([]);
  const [sparklePop, setSparklePop] = useState(false);

  const positionFixedNode = useCallback(
    (node: HTMLDivElement | null, x: number, y: number) => {
      if (!node) return;
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    },
    [],
  );

  const clearLiveStroke = useCallback(() => {
    isPressingRef.current = false;
    livePointsRef.current = [];
    if (livePathRef.current) {
      livePathRef.current.setAttribute("d", "");
    }
    if (heldPenSvgRef.current) {
      heldPenSvgRef.current.style.transform = "";
    }
  }, []);

  const exitDrawingMode = useCallback(() => {
    clearLiveStroke();
    setStrokes([]);
    grabPendingRef.current = null;
    justPickedUpRef.current = false;
    setIsDrawingMode(false);
    document.documentElement.classList.remove(DOODLE_ACTIVE_CLASS);
  }, [clearLiveStroke]);

  useLayoutEffect(() => {
    const main = document.querySelector<HTMLElement>("main.home-landing");
    const pathEl = pathRef.current;
    const penEl = penRef.current;
    if (!pathEl || !penEl) return;

    const totalLength = pathEl.getTotalLength();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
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

  // Intro draw + reset lifecycle listeners.
  useEffect(() => {
    const onReset = () => {
      const pathEl = pathRef.current;
      const penEl = penRef.current;
      if (!pathEl || !penEl) return;

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }

      setIsIntroDrawing(false);
      setPenHovered(false);
      exitDrawingMode();
      setStrokes([]);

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
        setIsIntroDrawing(false);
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

      setIsIntroDrawing(true);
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
      if (sparkleTimerRef.current) {
        clearTimeout(sparkleTimerRef.current);
      }
      document.documentElement.classList.remove(DOODLE_ACTIVE_CLASS);
    };
  }, [exitDrawingMode]);

  // Active pen-doodling window listeners.
  useEffect(() => {
    if (!isDrawingMode) {
      document.documentElement.classList.remove(DOODLE_ACTIVE_CLASS);
      return;
    }

    document.documentElement.classList.add(DOODLE_ACTIVE_CLASS);
    positionFixedNode(
      heldPenRef.current,
      pointerPosRef.current.x,
      pointerPosRef.current.y,
    );
    if (heldPenRef.current) {
      const underPointer = document.elementFromPoint(
        pointerPosRef.current.x,
        pointerPosRef.current.y,
      );
      heldPenRef.current.style.opacity = underPointer?.closest(
        INTERACTIVE_SELECTOR,
      )
        ? "0"
        : "1";
    }

    const toMainCoords = (clientX: number, clientY: number): Point | null => {
      const main =
        landingMain ?? document.querySelector<HTMLElement>("main.home-landing");
      if (!main) return null;
      const rect = main.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const startStrokeAt = (clientX: number, clientY: number) => {
      const pt = toMainCoords(clientX, clientY);
      if (!pt) return;
      isPressingRef.current = true;
      livePointsRef.current = [pt];
      if (livePathRef.current) {
        livePathRef.current.setAttribute("d", pointsToSmoothPath([pt]));
      }
      if (heldPenSvgRef.current) {
        heldPenSvgRef.current.style.transform = "rotate(-8deg)";
      }
    };

    const commitLiveStroke = () => {
      if (!isPressingRef.current) return;
      const pts = livePointsRef.current;
      const d = pointsToSmoothPath(pts);
      clearLiveStroke();
      if (d) {
        const id = ++strokeIdRef.current;
        setStrokes((prev) => [...prev, { id, d }]);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      pointerPosRef.current = { x: e.clientX, y: e.clientY };
      positionFixedNode(heldPenRef.current, e.clientX, e.clientY);

      const overInteractive =
        !isPressingRef.current &&
        e.target instanceof Element &&
        !!e.target.closest(INTERACTIVE_SELECTOR);

      if (heldPenRef.current) {
        heldPenRef.current.style.opacity = overInteractive ? "0" : "1";
      }

      // If the user pressed on the pen and dragged straight off it, start doodling seamlessly.
      if (grabPendingRef.current && (e.buttons & 1) === 1 && !isPressingRef.current) {
        const dx = e.clientX - grabPendingRef.current.x;
        const dy = e.clientY - grabPendingRef.current.y;
        if (Math.hypot(dx, dy) >= 6) {
          grabPendingRef.current = null;
          startStrokeAt(e.clientX, e.clientY);
          return;
        }
      }

      if (!isPressingRef.current) return;

      const pt = toMainCoords(e.clientX, e.clientY);
      if (!pt) return;
      const pts = livePointsRef.current;
      const prev = pts[pts.length - 1];
      if (prev && Math.hypot(pt.x - prev.x, pt.y - prev.y) < 2.2) return;

      pts.push(pt);
      if (livePathRef.current) {
        livePathRef.current.setAttribute("d", pointsToSmoothPath(pts));
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (
        e.target instanceof Element &&
        e.target.closest(INTERACTIVE_SELECTOR)
      ) {
        return;
      }

      e.preventDefault();
      pointerPosRef.current = { x: e.clientX, y: e.clientY };
      positionFixedNode(heldPenRef.current, e.clientX, e.clientY);
      if (heldPenRef.current) {
        heldPenRef.current.style.opacity = "1";
      }
      startStrokeAt(e.clientX, e.clientY);
    };

    const onPointerUp = () => {
      grabPendingRef.current = null;
      commitLiveStroke();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        exitDrawingMode();
      }
    };

    const onPointerLeaveWindow = () => {
      if (heldPenRef.current && !isPressingRef.current) {
        heldPenRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerleave", onPointerLeaveWindow);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerleave", onPointerLeaveWindow);
      document.documentElement.classList.remove(DOODLE_ACTIVE_CLASS);
    };
  }, [
    isDrawingMode,
    landingMain,
    positionFixedNode,
    clearLiveStroke,
    exitDrawingMode,
  ]);

  // Position the "draw with me!" pill immediately on hover mount.
  useLayoutEffect(() => {
    if (penHovered && !isDrawingMode) {
      positionFixedNode(
        hoverPillRef.current,
        pointerPosRef.current.x,
        pointerPosRef.current.y,
      );
    }
  }, [penHovered, isDrawingMode, positionFixedNode]);

  function handlePenPointerEnter(e: ReactPointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    if (isDrawingMode || isIntroDrawing) return;
    pointerPosRef.current = { x: e.clientX, y: e.clientY };
    setPenHovered(true);
    positionFixedNode(hoverPillRef.current, e.clientX, e.clientY);
  }

  function handlePenPointerMove(e: ReactPointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    if (isDrawingMode || isIntroDrawing) return;
    pointerPosRef.current = { x: e.clientX, y: e.clientY };
    positionFixedNode(hoverPillRef.current, e.clientX, e.clientY);
  }

  function handlePenPointerLeave() {
    setPenHovered(false);
  }

  function handlePenPointerDown(e: ReactPointerEvent<HTMLButtonElement>) {
    if (e.button !== 0 || isIntroDrawing) return;
    if (isDrawingMode) return;
    e.preventDefault();
    pointerPosRef.current = { x: e.clientX, y: e.clientY };
    grabPendingRef.current = { x: e.clientX, y: e.clientY };
    justPickedUpRef.current = true;
    setPenHovered(false);
    setIsDrawingMode(true);
  }

  function handlePenClick(e: React.MouseEvent<HTMLButtonElement>) {
    if (isIntroDrawing) return;
    // Ignore the click fired immediately after pointerdown already picked up the pen.
    if (justPickedUpRef.current) {
      justPickedUpRef.current = false;
      return;
    }
    if (isDrawingMode) {
      exitDrawingMode();
      return;
    }
    // Keyboard activation (Enter / Space)
    const rect = e.currentTarget.getBoundingClientRect();
    pointerPosRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    setPenHovered(false);
    setIsDrawingMode(true);
  }

  function handleClearCanvas() {
    clearLiveStroke();
    setStrokes([]);
    setSparklePop(false);
    requestAnimationFrame(() => setSparklePop(true));
    if (sparkleTimerRef.current) clearTimeout(sparkleTimerRef.current);
    sparkleTimerRef.current = setTimeout(() => setSparklePop(false), 450);
  }

  const showClearCta = isDrawingMode || strokes.length > 0;
  const showHoverCursor = penHovered && !isDrawingMode && !isIntroDrawing;

  return (
    <div className="home-landing-work-divider">
      {/* Right-aligned "clear canvas" CTA 8px above the divider line, with expanded non-overlapping hit area */}
      <button
        type="button"
        onClick={handleClearCanvas}
        tabIndex={showClearCta ? 0 : -1}
        aria-hidden={!showClearCta}
        style={{ right: CTA_RIGHT_OFFSET }}
        className={`group/clear absolute bottom-2.5 z-40 inline-flex pt-4 pr-2 pb-1.5 pl-5 font-mono text-sm font-normal leading-none lowercase text-ink-muted transition-[opacity,transform] duration-100 ease-out hover:text-ink focus-visible:outline-none ${
          showClearCta
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-1 opacity-0"
        }`}
      >
        <span className="inline-flex h-6 items-center gap-1.5 rounded-xs group-focus-visible/clear:outline-2 group-focus-visible/clear:outline-offset-2 group-focus-visible/clear:outline-slate-deep">
          <span>clear canvas</span>
          <SparklesIcon
            className={`size-icon-md shrink-0 ${sparklePop ? "landing-clear-sparkle--pop" : ""}`}
          />
        </span>
      </button>

      {/* Hand-drawn divider SVG + resting/drawing pen */}
      <svg
        viewBox={`0 0 ${LINE_VIEWBOX_WIDTH} 36`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className="block h-auto w-full overflow-visible text-divider"
      >
        <path
          ref={pathRef}
          d={DIVIDER_LINE_PATH}
          stroke="currentColor"
          strokeWidth={LINE_STROKE_WIDTH}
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
          className={`transition-[opacity,color] duration-100 ease-out ${
            isDrawingMode
              ? "opacity-0"
              : penHovered
                ? "text-ink-muted opacity-100"
                : "opacity-100"
          }`}
        >
          <PenOutlinePaths />
        </g>
      </svg>

      {/* Generous 80×64 proximity hit target centered over the resting pen */}
      <button
        type="button"
        disabled={isIntroDrawing || isDrawingMode}
        aria-label="Draw with me — pick up pen"
        aria-pressed={isDrawingMode}
        onPointerEnter={handlePenPointerEnter}
        onPointerMove={handlePenPointerMove}
        onPointerLeave={handlePenPointerLeave}
        onPointerDown={handlePenPointerDown}
        onClick={handlePenClick}
        className={`landing-pen-trigger group/pen absolute -top-3.5 -right-5 z-40 h-16 w-20 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${
          isIntroDrawing || isDrawingMode ? "pointer-events-none" : ""
        }`}
      >
        {/* Keyboard focus tooltip equivalent (WCAG 1.4.13) */}
        {!isDrawingMode ? (
          <span
            aria-hidden
            className="pointer-events-none absolute right-0 bottom-full mb-2 hidden whitespace-nowrap rounded-full border border-white/80 bg-white/90 px-3 py-1 font-mono text-xs lowercase text-ink shadow-glass backdrop-blur-xl group-focus-visible/pen:inline-flex"
          >
            draw with me!
          </span>
        ) : null}
      </button>

      {/* Bottom-right "i'm done!" CTA below the divider line, with expanded non-overlapping hit area */}
      <button
        type="button"
        onClick={exitDrawingMode}
        tabIndex={isDrawingMode ? 0 : -1}
        aria-hidden={!isDrawingMode}
        style={{ right: CTA_RIGHT_OFFSET }}
        className={`group/done absolute top-7 z-40 inline-flex pt-1 pr-2 pb-4 pl-5 font-mono text-sm font-normal leading-none lowercase text-ink-muted transition-[opacity,transform] duration-100 ease-out hover:text-ink focus-visible:outline-none ${
          isDrawingMode
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <span className="inline-flex h-6 items-center rounded-xs group-focus-visible/done:outline-2 group-focus-visible/done:outline-offset-2 group-focus-visible/done:outline-slate-deep">
          i&apos;m done!
        </span>
      </button>

      {/* Full-page crisp SVG doodle layer portaled into main.home-landing */}
      {landingMain
        ? createPortal(
            <svg
              aria-hidden
              className="landing-doodle-canvas pointer-events-none absolute inset-0 z-30 size-full overflow-visible text-ink-muted"
              fill="none"
            >
              {strokes.map((stroke) => (
                <path
                  key={stroke.id}
                  d={stroke.d}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.85"
                />
              ))}
              <path
                ref={livePathRef}
                d=""
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
              />
            </svg>,
            landingMain,
          )
        : null}

      {/* Custom "draw with me!" cursor pill while hovering the resting pen */}
      {showHoverCursor && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={hoverPillRef}
              aria-hidden
              className="landing-pen-hover-cursor pointer-events-none fixed top-0 left-0 z-100 will-change-transform"
            >
              <span className="-translate-x-1/2 -translate-y-1/2 inline-flex items-center rounded-full border border-white/80 bg-white/90 px-3 py-1.5 font-mono text-xs font-normal leading-none lowercase tracking-wide text-ink shadow-glass backdrop-blur-xl whitespace-nowrap">
                draw with me!
              </span>
            </div>,
            document.body,
          )
        : null}

      {/* Floating held pen cursor with nib locked pixel-exact to (clientX, clientY) */}
      {isDrawingMode && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={heldPenRef}
              aria-hidden
              className="landing-held-pen-cursor pointer-events-none fixed top-0 left-0 z-100 will-change-transform"
            >
              <div className="-translate-x-1 -translate-y-7">
                <svg
                  ref={heldPenSvgRef}
                  viewBox="-4 -28 32 32"
                  width="32"
                  height="32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="overflow-visible text-ink-muted transition-transform duration-150 ease-out"
                  style={{ transformOrigin: "4px 28px" }}
                >
                  <g
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  >
                    <PenOutlinePaths />
                  </g>
                </svg>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
