"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import type { ScrapbookConfig } from "@/lib/home/landing";
import {
  ScrapbookBackCover,
  ScrapbookContentPage,
  ScrapbookFrontCover,
  ScrapbookSpiralSpine,
} from "@/components/home/ScrapbookPages";

type MemoriesScrapbookDialogProps = {
  open: boolean;
  onClose: () => void;
  scrapbook: ScrapbookConfig;
};

// Desktop spreads: 0=Front Cover, 1=p1+p2, 2=p3+p4, 3=p5+Back Cover
const DESKTOP_MAX_SPREAD = 3;
// Mobile single pages: 0=Front Cover, 1..5=p1..p5, 6=Back Cover
const MOBILE_MAX_PAGE = 6;
const FLIP_DURATION_MS = 700;
const DESKTOP_STAGGER_MS = 95;
const MOBILE_STAGGER_MS = 85;
const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeDesktopViewport(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getDesktopViewportSnapshot() {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getDesktopViewportServerSnapshot() {
  return true;
}

function spreadToMobilePage(spread: number): number {
  if (spread <= 0) return 0;
  if (spread === 1) return 1;
  if (spread === 2) return 3;
  return 5;
}

function mobilePageToSpread(page: number): number {
  if (page <= 0) return 0;
  if (page <= 2) return 1;
  if (page <= 4) return 2;
  return DESKTOP_MAX_SPREAD;
}

function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function MemoriesScrapbookDialog({
  open,
  onClose,
  scrapbook,
}: MemoriesScrapbookDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const turningTimerRef = useRef<number | null>(null);
  const mobileRiffleTimersRef = useRef<number[]>([]);
  const touchStartXRef = useRef<number | null>(null);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [turningSheets, setTurningSheets] = useState<number[]>([]);
  const [flipDelays, setFlipDelays] = useState<Record<number, number>>({});
  const [bookDelay, setBookDelay] = useState(0);
  const isDesktop = useSyncExternalStore(
    subscribeDesktopViewport,
    getDesktopViewportSnapshot,
    getDesktopViewportServerSnapshot,
  );

  const [p1, p2, p3, p4, p5] = scrapbook.pages;

  const clearMobileRiffle = useCallback(() => {
    mobileRiffleTimersRef.current.forEach((id) => window.clearTimeout(id));
    mobileRiffleTimersRef.current = [];
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    }
    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    return () => {
      if (turningTimerRef.current !== null) {
        window.clearTimeout(turningTimerRef.current);
      }
      clearMobileRiffle();
    };
  }, [clearMobileRiffle]);

  const handleClose = useCallback(() => {
    if (turningTimerRef.current !== null) {
      window.clearTimeout(turningTimerRef.current);
      turningTimerRef.current = null;
    }
    clearMobileRiffle();
    setSpreadIndex(0);
    setMobileIndex(0);
    setTurningSheets([]);
    setFlipDelays({});
    setBookDelay(0);
    onClose();
  }, [clearMobileRiffle, onClose]);

  const goDesktopTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(DESKTOP_MAX_SPREAD, next));
      if (clamped === spreadIndex) return;

      clearMobileRiffle();

      // Build turning sheets in physical flip order (matches AboutStorybook):
      // forward: bottom-to-top right stack; backward (e.g. revisit 3 → 0): [2, 1, 0]
      const turning: number[] = [];
      if (clamped > spreadIndex) {
        for (let i = spreadIndex; i < clamped; i += 1) turning.push(i);
      } else {
        for (let i = spreadIndex - 1; i >= clamped; i -= 1) turning.push(i);
      }

      const stagger =
        turning.length > 1 && !prefersReducedMotion() ? DESKTOP_STAGGER_MS : 0;
      const nextDelays: Record<number, number> = {};
      turning.forEach((sheetIdx, order) => {
        nextDelays[sheetIdx] = order * stagger;
      });
      const maxDelay = turning.length > 1 ? (turning.length - 1) * stagger : 0;

      setFlipDelays(nextDelays);
      setBookDelay(clamped === 0 ? maxDelay : 0);
      setTurningSheets(turning);
      setSpreadIndex(clamped);
      setMobileIndex(spreadToMobilePage(clamped));

      if (turningTimerRef.current !== null) {
        window.clearTimeout(turningTimerRef.current);
      }
      turningTimerRef.current = window.setTimeout(() => {
        setTurningSheets([]);
        setFlipDelays({});
        setBookDelay(0);
        turningTimerRef.current = null;
      }, FLIP_DURATION_MS + maxDelay + 40);
    },
    [clearMobileRiffle, spreadIndex],
  );

  const goMobileTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(MOBILE_MAX_PAGE, next));
      if (clamped === mobileIndex) return;

      clearMobileRiffle();

      if (clamped === 0 && mobileIndex > 1 && !prefersReducedMotion()) {
        // Riffle back through each page (Page 5 → 4 → 3 → 2 → 1 → Front Cover)
        const steps: number[] = [];
        for (let p = mobileIndex - 1; p >= 0; p -= 1) {
          steps.push(p);
        }
        steps.forEach((pageTarget, order) => {
          const timerId = window.setTimeout(() => {
            setMobileIndex(pageTarget);
            setSpreadIndex(mobilePageToSpread(pageTarget));
          }, order * MOBILE_STAGGER_MS);
          mobileRiffleTimersRef.current.push(timerId);
        });
        return;
      }

      setMobileIndex(clamped);
      setSpreadIndex(mobilePageToSpread(clamped));
    },
    [clearMobileRiffle, mobileIndex],
  );

  const stepForward = useCallback(() => {
    if (isDesktop) {
      goDesktopTo(spreadIndex + 1);
    } else {
      goMobileTo(mobileIndex + 1);
    }
  }, [goDesktopTo, goMobileTo, isDesktop, mobileIndex, spreadIndex]);

  const stepBackward = useCallback(() => {
    if (isDesktop) {
      goDesktopTo(spreadIndex - 1);
    } else {
      goMobileTo(mobileIndex - 1);
    }
  }, [goDesktopTo, goMobileTo, isDesktop, mobileIndex, spreadIndex]);

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepForward();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBackward();
    }
  };

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const endX = e.changedTouches[0]?.clientX;
    touchStartXRef.current = null;
    if (startX === null || endX === undefined) return;
    const delta = startX - endX;
    if (delta > 45) goMobileTo(mobileIndex + 1);
    if (delta < -45) goMobileTo(mobileIndex - 1);
  };

  const bookPosition: "cover" | "open" = spreadIndex === 0 ? "cover" : "open";

  // Chronological 2-page spreads with zero blank pages:
  // Cover → [Page 1 | Page 2] → [Page 3 | Page 4] → [Page 5 | Back Cover]
  const desktopSheets = [
    {
      id: "sheet-0",
      peekRight: true,
      peekLeft: true,
      front: (
        <ScrapbookFrontCover
          scrapbook={scrapbook}
          onOpenClick={() => goDesktopTo(1)}
        />
      ),
      frontTarget: 1 as number | undefined,
      frontLabel: `Open memory book — ${scrapbook.coverTitle}`,
      back: <ScrapbookContentPage page={p1} side="left" showLeftChevron />,
      backTarget: 0 as number | undefined,
      backLabel: "Close memory book to front cover",
    },
    {
      id: "sheet-1",
      peekRight: true,
      peekLeft: true,
      front: <ScrapbookContentPage page={p2} side="right" showRightChevron />,
      frontTarget: 2 as number | undefined,
      frontLabel: `Next page — ${p3.location} ${p3.year}`,
      back: <ScrapbookContentPage page={p3} side="left" showLeftChevron />,
      backTarget: 1 as number | undefined,
      backLabel: `Previous page — ${p1.location} ${p1.year}`,
    },
    {
      id: "sheet-2",
      peekRight: true,
      peekLeft: true,
      front: <ScrapbookContentPage page={p4} side="right" showRightChevron />,
      frontTarget: 3 as number | undefined,
      frontLabel: `Next page — ${p5.location} ${p5.year}`,
      back: <ScrapbookContentPage page={p5} side="left" showLeftChevron />,
      backTarget: 2 as number | undefined,
      backLabel: `Previous page — ${p3.location} ${p3.year}`,
    },
    {
      id: "sheet-3",
      peekRight: false,
      peekLeft: false,
      front: (
        <ScrapbookBackCover
          scrapbook={scrapbook}
          onRestart={() => goDesktopTo(0)}
          variant="spread-right"
        />
      ),
      frontTarget: undefined,
      frontLabel: undefined,
      back: null,
      backTarget: undefined,
      backLabel: undefined,
    },
  ];

  const mobilePages = [
    {
      id: "mobile-cover",
      label: `Front Cover — ${scrapbook.coverTitle}`,
      content: (
        <ScrapbookFrontCover
          scrapbook={scrapbook}
          onOpenClick={() => goMobileTo(1)}
        />
      ),
    },
    ...scrapbook.pages.map((page, i) => {
      const pageIdx = i + 1;
      return {
        id: `mobile-${page.id}`,
        label: `${page.location} ${page.year}`,
        content: (
          <div
            onClick={() => goMobileTo(pageIdx + 1)}
            className="h-full w-full cursor-pointer"
          >
            <ScrapbookContentPage
              page={page}
              side="right"
              onPrev={() => goMobileTo(pageIdx - 1)}
              onNext={() => goMobileTo(pageIdx + 1)}
            />
          </div>
        ),
      };
    }),
    {
      id: "mobile-back",
      label: `Back Cover — ${scrapbook.backCoverFooter}`,
      content: (
        <ScrapbookBackCover
          scrapbook={scrapbook}
          onRestart={() => goMobileTo(0)}
        />
      ),
    },
  ];

  const desktopAnnouncements = [
    `Front Cover — ${scrapbook.coverTitle}`,
    `${p1.location} ${p1.year} and ${p2.location} ${p2.year}`,
    `${p3.location} ${p3.year} and ${p4.location} ${p4.year}`,
    `${p5.location} ${p5.year} and Back Cover — ${scrapbook.backCoverFooter}`,
  ];

  const activeAnnouncement = isDesktop
    ? desktopAnnouncements[spreadIndex]
    : mobilePages[mobileIndex]?.label ?? "";

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onKeyDown={onKeyDown}
      aria-labelledby="scrapbook-dialog-title"
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-visible border-0 bg-transparent p-0 text-ink shadow-none backdrop:bg-ink/30 backdrop:backdrop-blur-md"
    >
      {/* Frameless full-viewport backdrop: clicking anywhere outside the book closes it */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
        className="relative flex h-full w-full items-center justify-center p-4 sm:p-6 md:p-8"
      >
        {/* Floating X close button directly over the blurred background at top-right */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close memory book"
          className="fixed top-4 right-4 z-50 grid size-10 place-items-center rounded-full border border-ink/12 bg-white/85 text-ink shadow-pill backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep sm:top-6 sm:right-6 touch:size-11"
        >
          <CloseIcon className="size-4" />
        </button>

        <h2 id="scrapbook-dialog-title" className="sr-only">
          {scrapbook.coverTitle} — interactive memory scrapbook
        </h2>
        <p aria-live="polite" className="sr-only">
          {activeAnnouncement}
        </p>

        {/* ================================================================
            DESKTOP TWO-PAGE 3D BOOK (md and above)
            ================================================================ */}
        <div className="scrapbook-stage relative hidden overflow-visible md:block">
          <div
            className="scrapbook-book h-full w-full"
            data-position={bookPosition}
            data-turning={turningSheets.length > 0 ? "true" : "false"}
            style={{ "--book-delay": `${bookDelay}ms` } as CSSProperties}
          >
            {/* Stationary rustic brown kraft boards framing the open pages from underneath */}
            <div
              aria-hidden
              className="scrapbook-board scrapbook-board--left scrapbook-cover-kraft"
              style={{ opacity: spreadIndex > 0 ? 1 : 0 }}
            />
            <div
              aria-hidden
              className="scrapbook-edge-stack scrapbook-edge-stack--left"
              style={{ opacity: spreadIndex > 1 ? 1 : 0 }}
            />
            <div
              aria-hidden
              className="scrapbook-board scrapbook-board--right scrapbook-cover-kraft"
              style={{ opacity: spreadIndex > 0 ? 1 : 0 }}
            />
            <div
              aria-hidden
              className="scrapbook-edge-stack scrapbook-edge-stack--right"
              style={{
                opacity:
                  spreadIndex > 0 && spreadIndex < DESKTOP_MAX_SPREAD ? 1 : 0,
              }}
            />

            {/* Matte-black twin-wire spiral coil binding along the spine */}
            <ScrapbookSpiralSpine mode={bookPosition} />

            {desktopSheets.map((sheet, idx) => {
              const flipped = idx < spreadIndex;
              const isTurning = turningSheets.includes(idx);
              const isFrontActive = idx === spreadIndex;
              const isBackActive = idx === spreadIndex - 1;
              const frontTarget = sheet.frontTarget;
              const backTarget = sheet.backTarget;
              const peekDirection =
                isFrontActive && sheet.peekRight
                  ? "right"
                  : isBackActive && sheet.peekLeft
                    ? "left"
                    : undefined;
              // Real physical sheet order in 3D space (+3px frontmost → -3px backmost)
              // while turning, and crisp z-index stacking on Z=0 while resting.
              const sheetZ = `${desktopSheets.length - 1 - idx * 2}px`;
              const restingZIndex = isTurning
                ? desktopSheets.length + 10 - idx
                : flipped
                  ? idx + 1
                  : desktopSheets.length - idx;
              const flipDelay = `${flipDelays[idx] ?? 0}ms`;

              return (
                <div
                  key={sheet.id}
                  className="scrapbook-sheet"
                  data-flipped={flipped ? "true" : "false"}
                  data-turning={isTurning ? "true" : "false"}
                  data-peek={peekDirection}
                  style={
                    {
                      "--sheet-z": sheetZ,
                      "--flip-delay": flipDelay,
                      zIndex: restingZIndex,
                    } as CSSProperties
                  }
                >
                  <div
                    className={`scrapbook-face scrapbook-face--front ${
                      isFrontActive && frontTarget !== undefined
                        ? "group/page cursor-pointer"
                        : ""
                    }`.trim()}
                    aria-hidden={!isFrontActive}
                    role={
                      isFrontActive && frontTarget !== undefined && idx > 0
                        ? "button"
                        : undefined
                    }
                    tabIndex={
                      isFrontActive && frontTarget !== undefined && idx > 0
                        ? 0
                        : undefined
                    }
                    aria-label={
                      isFrontActive && idx > 0 ? sheet.frontLabel : undefined
                    }
                    onClick={
                      isFrontActive && frontTarget !== undefined && idx > 0
                        ? () => goDesktopTo(frontTarget)
                        : undefined
                    }
                    onKeyDown={
                      isFrontActive && frontTarget !== undefined && idx > 0
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              goDesktopTo(frontTarget);
                            }
                          }
                        : undefined
                    }
                  >
                    {sheet.front}
                  </div>
                  <div
                    className={`scrapbook-face scrapbook-face--back ${
                      isBackActive && backTarget !== undefined
                        ? "group/page cursor-pointer"
                        : ""
                    }`.trim()}
                    aria-hidden={!isBackActive}
                    role={
                      isBackActive && backTarget !== undefined
                        ? "button"
                        : undefined
                    }
                    tabIndex={
                      isBackActive && backTarget !== undefined ? 0 : undefined
                    }
                    aria-label={isBackActive ? sheet.backLabel : undefined}
                    onClick={
                      isBackActive && backTarget !== undefined
                        ? () => goDesktopTo(backTarget)
                        : undefined
                    }
                    onKeyDown={
                      isBackActive && backTarget !== undefined
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              goDesktopTo(backTarget);
                            }
                          }
                        : undefined
                    }
                  >
                    {sheet.back}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            MOBILE SINGLE-PAGE 3D BOOK (below md)
            Crisp single-page 3D flip with tap-page, chevron buttons, and swipe
            ================================================================ */}
        <div
          className="scrapbook-mobile-stage relative ml-2 h-[min(560px,calc(100dvh-7rem))] w-[min(334px,calc(100vw-3rem))] overflow-visible md:hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Stationary kraft cover board behind mobile interior pages */}
          <div
            aria-hidden
            className="scrapbook-cover-kraft pointer-events-none absolute inset-0 rounded-[6px_18px_18px_6px]"
          />

          {/* Matte-black spiral wire coil along left edge of mobile book */}
          <ScrapbookSpiralSpine mode="mobile" />

          {mobilePages.map((page, idx) => {
            const state: "past" | "current" | "future" =
              idx < mobileIndex
                ? "past"
                : idx === mobileIndex
                  ? "current"
                  : "future";
            const zIndex = mobilePages.length - idx;

            return (
              <div
                key={page.id}
                className="scrapbook-mobile-leaf"
                data-state={state}
                aria-hidden={state !== "current"}
                style={{ zIndex }}
              >
                {page.content}
              </div>
            );
          })}
        </div>
      </div>
    </dialog>
  );
}
