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
const FLIP_DURATION_MS = 780;
const MOBILE_CLOSE_DURATION_MS = 650;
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
  const mobileCloseTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [turningSheets, setTurningSheets] = useState<number[]>([]);
  const [mobileClosingFrom, setMobileClosingFrom] = useState<number | null>(
    null,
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
      if (mobileCloseTimerRef.current !== null) {
        window.clearTimeout(mobileCloseTimerRef.current);
      }
    };
  }, []);

  const handleClose = useCallback(() => {
    if (turningTimerRef.current !== null) {
      window.clearTimeout(turningTimerRef.current);
      turningTimerRef.current = null;
    }
    if (mobileCloseTimerRef.current !== null) {
      window.clearTimeout(mobileCloseTimerRef.current);
      mobileCloseTimerRef.current = null;
    }
    setSpreadIndex(0);
    setMobileIndex(0);
    setTurningSheets([]);
    setMobileClosingFrom(null);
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

      setTurningSheets(affected);
      setSpreadIndex(clamped);
      setMobileIndex(spreadToMobilePage(clamped));
      setMobileClosingFrom(null);

      if (turningTimerRef.current !== null) {
        window.clearTimeout(turningTimerRef.current);
      }
      turningTimerRef.current = window.setTimeout(() => {
        setTurningSheets([]);
      }, FLIP_DURATION_MS);
    },
    [spreadIndex],
  );

  const goMobileTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(MOBILE_MAX_PAGE, next));
      if (clamped === mobileIndex) return;

      if (mobileCloseTimerRef.current !== null) {
        window.clearTimeout(mobileCloseTimerRef.current);
        mobileCloseTimerRef.current = null;
      }

      if (clamped === 0 && mobileIndex > 1) {
        // Closing directly back to cover: keep the origin page underneath while
        // the cover swings shut so intermediate interior pages never flash.
        setMobileClosingFrom(mobileIndex);
        mobileCloseTimerRef.current = window.setTimeout(() => {
          setMobileClosingFrom(null);
          mobileCloseTimerRef.current = null;
        }, MOBILE_CLOSE_DURATION_MS);
      } else {
        setMobileClosingFrom(null);
      }

      setMobileIndex(clamped);
      setSpreadIndex(mobilePageToSpread(clamped));
    },
    [mobileIndex],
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
      front: (
        <ScrapbookFrontCover
          scrapbook={scrapbook}
          onOpenClick={() => goDesktopTo(1)}
        />
      ),
      back: (
        <ScrapbookContentPage
          page={p1}
          side="left"
          onPrev={() => goDesktopTo(0)}
        />
      ),
    },
    {
      id: "sheet-1",
      front: (
        <ScrapbookContentPage
          page={p2}
          side="right"
          onNext={() => goDesktopTo(2)}
        />
      ),
      back: (
        <ScrapbookContentPage
          page={p3}
          side="left"
          onPrev={() => goDesktopTo(1)}
        />
      ),
    },
    {
      id: "sheet-2",
      front: (
        <ScrapbookContentPage
          page={p4}
          side="right"
          onNext={() => goDesktopTo(3)}
        />
      ),
      back: (
        <ScrapbookContentPage
          page={p5}
          side="left"
          onPrev={() => goDesktopTo(2)}
        />
      ),
    },
    {
      id: "sheet-3",
      front: (
        <ScrapbookBackCover
          scrapbook={scrapbook}
          onRestart={() => goDesktopTo(0)}
          variant="spread-right"
        />
      ),
      back: null,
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
          <ScrapbookContentPage
            page={page}
            side="right"
            onPrev={() => goMobileTo(pageIdx - 1)}
            onNext={() => goMobileTo(pageIdx + 1)}
          />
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
        <div className="hidden flex-col items-center px-2 pb-2 md:flex md:px-4">
          <div className="scrapbook-stage relative h-[min(600px,calc(100dvh-9rem))] w-[min(860px,calc(100vw-7rem))]">
            <div
              className="scrapbook-book h-full w-full"
              data-position={bookPosition}
            >
              {desktopSheets.map((sheet, idx) => {
                const flipped = idx < spreadIndex;
                const isTurning = turningSheets.includes(idx);
                const isFrontActive = idx === spreadIndex;
                const isBackActive = idx === spreadIndex - 1;
                // Real physical sheet order in 3D space (+3px frontmost → -3px backmost):
                // at 0deg sheet-0 (Front Cover) is closest to the camera; at -180deg
                // rotateY inverts Z so the topmost flipped page is closest automatically,
                // and closing multiple sheets together smoothly transitions from Page 5
                // to the Front Cover at -90deg with zero interior page flash.
                const sheetZ = `${desktopSheets.length - 1 - idx * 2}px`;

                return (
                  <div
                    key={sheet.id}
                    className="scrapbook-sheet"
                    data-flipped={flipped ? "true" : "false"}
                    data-turning={isTurning ? "true" : "false"}
                    style={{ "--sheet-z": sheetZ } as CSSProperties}
                  >
                    <div
                      className="scrapbook-face scrapbook-face--front"
                      aria-hidden={!isFrontActive}
                    >
                      {sheet.front}
                    </div>
                    <div
                      className="scrapbook-face scrapbook-face--back"
                      aria-hidden={!isBackActive}
                    >
                      {sheet.back}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================================================================
            MOBILE SINGLE-PAGE 3D BOOK (below md)
            Crisp single-page 3D flip (no horizontal camera slide) with on-page arrows
            ================================================================ */}
        <div
          className="flex flex-col items-center pb-2 md:hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="scrapbook-mobile-stage relative h-[min(550px,calc(100dvh-9rem))] w-[min(350px,calc(100vw-3.5rem))]">
            {mobilePages.map((page, idx) => {
              let state: "past" | "current" | "future" | "hidden" =
                idx < mobileIndex
                  ? "past"
                  : idx === mobileIndex
                    ? "current"
                    : "future";

              if (mobileClosingFrom !== null && mobileIndex === 0) {
                if (idx === 0) {
                  state = "current";
                } else if (idx === mobileClosingFrom) {
                  state = "future";
                } else {
                  state = "hidden";
                }
              }

              const zIndex =
                mobileClosingFrom !== null &&
                mobileIndex === 0 &&
                idx === mobileClosingFrom
                  ? mobilePages.length - 1
                  : mobilePages.length - idx;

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
      </div>
    </dialog>
  );
}
