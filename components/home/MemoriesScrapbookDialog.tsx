"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import type { ScrapbookConfig } from "@/lib/home/landing";
import {
  ScrapbookBackCover,
  ScrapbookContentPage,
  ScrapbookFrontCover,
  ScrapbookInsideBackBoard,
} from "@/components/home/ScrapbookPages";

type MemoriesScrapbookDialogProps = {
  open: boolean;
  onClose: () => void;
  scrapbook: ScrapbookConfig;
};

// Desktop spreads: 0=Front Cover, 1=p1+p2, 2=p3+p4, 3=p5+InsideBackBoard, 4=Back Cover
const DESKTOP_MAX_SPREAD = 4;
// Mobile single pages: 0=Front Cover, 1..5=p1..p5, 6=Back Cover
const MOBILE_MAX_PAGE = 6;
const FLIP_DURATION_MS = 780;
const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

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
  if (spread === 3) return 5;
  return MOBILE_MAX_PAGE;
}

function mobilePageToSpread(page: number): number {
  if (page <= 0) return 0;
  if (page <= 2) return 1;
  if (page <= 4) return 2;
  if (page === 5) return 3;
  return DESKTOP_MAX_SPREAD;
}

function ArrowIcon({
  direction,
  className = "",
}: {
  direction: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {direction === "left" ? (
        <path d="M19 12H5M11 6l-6 6 6 6" />
      ) : (
        <path d="M5 12h14M13 6l6 6-6 6" />
      )}
    </svg>
  );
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
  const touchStartXRef = useRef<number | null>(null);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [turningSheets, setTurningSheets] = useState<number[]>([]);
  const [flipDirection, setFlipDirection] = useState<"forward" | "backward">(
    "forward",
  );
  const isDesktop = useSyncExternalStore(
    subscribeDesktopViewport,
    getDesktopViewportSnapshot,
    getDesktopViewportServerSnapshot,
  );

  const [p1, p2, p3, p4, p5] = scrapbook.pages;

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
    };
  }, []);

  const handleClose = useCallback(() => {
    if (turningTimerRef.current !== null) {
      window.clearTimeout(turningTimerRef.current);
      turningTimerRef.current = null;
    }
    setSpreadIndex(0);
    setMobileIndex(0);
    setTurningSheets([]);
    onClose();
  }, [onClose]);

  const goDesktopTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(DESKTOP_MAX_SPREAD, next));
      if (clamped === spreadIndex) return;

      const low = Math.min(spreadIndex, clamped);
      const high = Math.max(spreadIndex, clamped);
      const affected: number[] = [];
      for (let i = low; i < high; i += 1) {
        affected.push(i);
      }

      setFlipDirection(clamped > spreadIndex ? "forward" : "backward");
      setTurningSheets(affected);
      setSpreadIndex(clamped);
      setMobileIndex(spreadToMobilePage(clamped));

      if (turningTimerRef.current !== null) {
        window.clearTimeout(turningTimerRef.current);
      }
      turningTimerRef.current = window.setTimeout(() => {
        setTurningSheets([]);
      }, FLIP_DURATION_MS);
    },
    [spreadIndex],
  );

  const goMobileTo = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(MOBILE_MAX_PAGE, next));
    setMobileIndex(clamped);
    setSpreadIndex(mobilePageToSpread(clamped));
  }, []);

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

  const bookPosition: "cover" | "open" | "back" =
    spreadIndex === 0
      ? "cover"
      : spreadIndex === DESKTOP_MAX_SPREAD
        ? "back"
        : "open";

  // Chronological 2-page spreads with zero blank opening page:
  // Cover → [Page 1 | Page 2] → [Page 3 | Page 4] → [Page 5 | Inside Back Board] → Back Cover
  const desktopSheets = [
    {
      id: "sheet-0",
      front: (
        <ScrapbookFrontCover
          scrapbook={scrapbook}
          onOpenClick={() => goDesktopTo(1)}
        />
      ),
      back: <ScrapbookContentPage page={p1} side="left" />,
    },
    {
      id: "sheet-1",
      front: <ScrapbookContentPage page={p2} side="right" />,
      back: <ScrapbookContentPage page={p3} side="left" />,
    },
    {
      id: "sheet-2",
      front: <ScrapbookContentPage page={p4} side="right" />,
      back: <ScrapbookContentPage page={p5} side="left" />,
    },
    {
      id: "sheet-3",
      front: <ScrapbookInsideBackBoard />,
      back: (
        <ScrapbookBackCover
          scrapbook={scrapbook}
          onRestart={() => goDesktopTo(0)}
        />
      ),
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
    ...scrapbook.pages.map((page) => ({
      id: `mobile-${page.id}`,
      label: `${page.location} ${page.year}`,
      content: <ScrapbookContentPage page={page} side="right" />,
    })),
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
    `${p5.location} ${p5.year}`,
    `Back Cover — ${scrapbook.backCoverFooter}`,
  ];

  const activeAnnouncement = isDesktop
    ? desktopAnnouncements[spreadIndex]
    : mobilePages[mobileIndex]?.label ?? "";

  const showBottomNavDesktop = spreadIndex > 0;
  const showBottomNavMobile = mobileIndex > 0;

  const navButtonClass =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/90 px-4 py-2 font-secondary text-sm font-medium text-ink shadow-xs transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep disabled:pointer-events-none disabled:opacity-35";

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      onKeyDown={onKeyDown}
      aria-labelledby="scrapbook-dialog-title"
      className="m-auto w-fit max-w-[min(62.5rem,calc(100vw-1.5rem))] overflow-visible rounded-card border-0 bg-oatmeal p-0 text-ink shadow-dialog backdrop:bg-ink/30 backdrop:backdrop-blur-md sm:max-w-[min(62.5rem,calc(100vw-3rem))]"
    >
      {/* Matches HeroSubtextIllustration modal layout: top-right X button row + padded content */}
      <div className="relative box-border flex flex-col gap-3 p-4 sm:gap-4 sm:p-5 md:p-6">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close memory book"
          className="grid size-10 shrink-0 self-end place-items-center rounded-full border border-ink/10 bg-white/80 text-ink backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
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
        <div className="hidden flex-col items-center px-2 pb-1 md:flex md:px-4">
          <div className="scrapbook-stage relative h-[min(560px,calc(100dvh-14rem))] w-[min(860px,calc(100vw-7rem))]">
            <div
              className="scrapbook-book h-full w-full"
              data-position={bookPosition}
            >
              {/* Subtle ribbon bookmark peeking below the center spine when open */}
              <div
                aria-hidden
                className={`pointer-events-none absolute -bottom-5 left-1/2 z-0 h-7 w-3 -translate-x-1/2 bg-careportal-brand/85 transition-opacity duration-500 ${
                  bookPosition === "open" ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)",
                }}
              />

              {desktopSheets.map((sheet, idx) => {
                const flipped = idx < spreadIndex;
                const isTurning = turningSheets.includes(idx);
                const restingZ = flipped
                  ? idx + 1
                  : desktopSheets.length - idx;
                const turningZ =
                  flipDirection === "forward"
                    ? 20 + (desktopSheets.length - idx)
                    : 20 + idx;
                const zIndex = isTurning ? turningZ : restingZ;

                return (
                  <div
                    key={sheet.id}
                    className="scrapbook-sheet"
                    data-flipped={flipped ? "true" : "false"}
                    data-turning={isTurning ? "true" : "false"}
                    style={{ zIndex }}
                  >
                    <div
                      className="scrapbook-face scrapbook-face--front"
                      aria-hidden={flipped}
                    >
                      {sheet.front}
                    </div>
                    <div
                      className="scrapbook-face scrapbook-face--back"
                      aria-hidden={!flipped}
                    >
                      {sheet.back}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Previous / Next CTAs below the book (shown once opened) */}
          <div className="mt-6 flex min-h-11 items-center justify-center gap-3">
            {showBottomNavDesktop ? (
              <>
                <button
                  type="button"
                  onClick={() => goDesktopTo(spreadIndex - 1)}
                  aria-label="Previous page"
                  className={navButtonClass}
                >
                  <ArrowIcon direction="left" className="size-icon-sm shrink-0" />
                  <span>Previous</span>
                </button>
                {spreadIndex < DESKTOP_MAX_SPREAD ? (
                  <button
                    type="button"
                    onClick={() => goDesktopTo(spreadIndex + 1)}
                    aria-label="Next page"
                    className={navButtonClass}
                  >
                    <span>Next</span>
                    <ArrowIcon
                      direction="right"
                      className="size-icon-sm shrink-0"
                    />
                  </button>
                ) : null}
              </>
            ) : null}
          </div>
        </div>

        {/* ================================================================
            MOBILE SINGLE-PAGE 3D BOOK (below md)
            Crisp single-page 3D flip (no horizontal camera slide) + bottom CTAs
            ================================================================ */}
        <div
          className="flex flex-col items-center pb-1 md:hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="scrapbook-mobile-stage relative h-[min(510px,calc(100dvh-14.5rem))] w-[min(350px,calc(100vw-3.5rem))]">
            {mobilePages.map((page, idx) => {
              const state =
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

          {/* Bottom Previous / Next CTAs below the book (shown once opened) */}
          <div className="mt-5 flex min-h-11 items-center justify-center gap-3">
            {showBottomNavMobile ? (
              <>
                <button
                  type="button"
                  onClick={() => goMobileTo(mobileIndex - 1)}
                  aria-label="Previous page"
                  className={navButtonClass}
                >
                  <ArrowIcon direction="left" className="size-icon-sm shrink-0" />
                  <span>Previous</span>
                </button>
                {mobileIndex < MOBILE_MAX_PAGE ? (
                  <button
                    type="button"
                    onClick={() => goMobileTo(mobileIndex + 1)}
                    aria-label="Next page"
                    className={navButtonClass}
                  >
                    <span>Next</span>
                    <ArrowIcon
                      direction="right"
                      className="size-icon-sm shrink-0"
                    />
                  </button>
                ) : null}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </dialog>
  );
}
