"use client";

import Image from "next/image";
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
import { ABOUT_STORYBOOK, type StorybookPage } from "@/lib/about";
import { CONTAINER, ImageSlot } from "@/components/case-study/shared";
import { SectionLabel } from "@/components/SectionLabel";
import { ReadIcon, RestartIcon } from "@/components/icons/UiIcons";

const PAGES = ABOUT_STORYBOOK.pages;
const SHEET_COUNT = PAGES.length / 2 + 1; // 5 physical sheets for 8 pages + front/back covers
const MAX_DESKTOP_SPREAD = SHEET_COUNT; // 0 = front cover, 1..4 = open spreads, 5 = back cover
const MAX_MOBILE_INDEX = PAGES.length + 1; // 0 = front cover, 1..8 = pages, 9 = back cover
const DESKTOP_FLIP_MS = 680;
const DESKTOP_STAGGER_MS = 55;
const MOBILE_FLIP_MS = 500;

interface NetworkInformationLike extends EventTarget {
  saveData?: boolean;
  effectiveType?: string;
}

function getLiteMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return true;
  }
  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
  };
  const conn = nav.connection;
  if (conn?.saveData) return true;
  if (conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g") {
    return true;
  }
  if (
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency > 0 &&
    navigator.hardwareConcurrency <= 2
  ) {
    return true;
  }
  return false;
}

function subscribeLiteMotion(onStoreChange: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
  };
  const conn = nav.connection;
  mq.addEventListener("change", onStoreChange);
  conn?.addEventListener?.("change", onStoreChange);
  return () => {
    mq.removeEventListener("change", onStoreChange);
    conn?.removeEventListener?.("change", onStoreChange);
  };
}

function getLiteMotionServerSnapshot(): boolean {
  return false;
}

function ChevronLeftIcon({ className = "" }: { className?: string }) {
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
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

function ChevronRightIcon({ className = "" }: { className?: string }) {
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
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

/** Die-cut vinyl Figma logo sticker with concentric rounded contour outline */
function FigmaSticker({ className = "" }: { className?: string }) {
  const shapes = (
    <>
      <path d="M50 0H100V100H50A50 50 0 0 1 50 0Z" />
      <path d="M100 0H150A50 50 0 0 1 150 100H100V0Z" />
      <path d="M50 100H100V200H50A50 50 0 0 1 50 100Z" />
      <circle cx="150" cy="150" r="50" />
      <path d="M50 200H100V250A50 50 0 1 1 50 200Z" />
    </>
  );

  return (
    <div aria-hidden className={className}>
      <svg viewBox="-23 -23 246 346" className="block h-auto w-full" fill="none">
        {/* Exact concentric rounded white die-cut vinyl backing */}
        <g
          fill="#FCFBF9"
          stroke="#FCFBF9"
          strokeWidth="46"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {shapes}
        </g>
        {/* Official 5-shape Figma mark */}
        <path d="M50 0H100V100H50A50 50 0 0 1 50 0Z" fill="#F24E1E" />
        <path d="M100 0H150A50 50 0 0 1 150 100H100V0Z" fill="#FF7262" />
        <path d="M50 100H100V200H50A50 50 0 0 1 50 100Z" fill="#A259FF" />
        <circle cx="150" cy="150" r="50" fill="#1ABCFE" />
        <path d="M50 200H100V250A50 50 0 1 1 50 200Z" fill="#0ACF83" />
      </svg>
    </div>
  );
}

/** Simple mid-fidelity AI model chat interface die-cut sticker */
function AiChatSticker({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`storybook-cover-sticker rounded-[0.95rem] bg-[#fcfbf9] p-[4px] md:rounded-[1rem] md:p-[5px] ${className}`}
    >
      <svg viewBox="0 0 132 94" className="block h-auto w-full" fill="none">
        {/* Outer mid-fi chat window */}
        <rect
          x="1"
          y="1"
          width="130"
          height="92"
          rx="10"
          fill="#FAF9F7"
          stroke="#403A3A"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
        {/* Header bar */}
        <path
          d="M1 11C1 5.477 5.477 1 11 1H121C126.523 1 131 5.477 131 11V21H1V11Z"
          fill="#F1ECE4"
        />
        <line
          x1="1"
          y1="21"
          x2="131"
          y2="21"
          stroke="#403A3A"
          strokeOpacity="0.1"
          strokeWidth="1"
        />
        {/* Subtle window dots */}
        <circle cx="11" cy="11" r="2.2" fill="#403A3A" fillOpacity="0.22" />
        <circle cx="19" cy="11" r="2.2" fill="#403A3A" fillOpacity="0.22" />
        <circle cx="27" cy="11" r="2.2" fill="#403A3A" fillOpacity="0.22" />
        {/* Tiny AI sparkle badge */}
        <path
          d="M101 6.5L102.2 9.8L105.5 11L102.2 12.2L101 15.5L99.8 12.2L96.5 11L99.8 9.8L101 6.5Z"
          fill="#1F2A33"
        />
        <text
          x="109"
          y="14"
          fill="#403A3A"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
        >
          AI
        </text>

        {/* User prompt bubble (right aligned, mid-fi wireframe) */}
        <rect
          x="58"
          y="28"
          width="63"
          height="13"
          rx="6.5"
          fill="#1F2A33"
          fillOpacity="0.9"
        />
        <rect
          x="65"
          y="33"
          width="36"
          height="3"
          rx="1.5"
          fill="#FAF9F7"
          fillOpacity="0.88"
        />
        <rect
          x="104"
          y="33"
          width="10"
          height="3"
          rx="1.5"
          fill="#FAF9F7"
          fillOpacity="0.45"
        />

        {/* AI model reply block (left aligned with sparkle dot) */}
        <circle cx="16" cy="54" r="6" fill="#E6E1D9" />
        <path
          d="M16 50.5L16.9 53.1L19.5 54L16.9 54.9L16 57.5L15.1 54.9L12.5 54L15.1 53.1L16 50.5Z"
          fill="#1F2A33"
        />
        <rect
          x="26"
          y="47"
          width="74"
          height="18"
          rx="6"
          fill="#FFFFFF"
          stroke="#403A3A"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <rect
          x="32"
          y="52"
          width="54"
          height="3"
          rx="1.5"
          fill="#403A3A"
          fillOpacity="0.45"
        />
        <rect
          x="32"
          y="58"
          width="38"
          height="3"
          rx="1.5"
          fill="#403A3A"
          fillOpacity="0.24"
        />

        {/* Bottom simple prompt input bar */}
        <rect
          x="10"
          y="72"
          width="112"
          height="14"
          rx="7"
          fill="#FFFFFF"
          stroke="#403A3A"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <rect
          x="17"
          y="77.5"
          width="42"
          height="3"
          rx="1.5"
          fill="#403A3A"
          fillOpacity="0.22"
        />
        <circle cx="114.5" cy="79" r="4.8" fill="#1F2A33" />
        <path
          d="M114.5 81.4V76.8M112.6 78.6L114.5 76.7L116.4 78.6"
          stroke="#FAF9F7"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** Hand-drawn loop-de-loop arrow pointing down-right from Microbiologist -> Product Designer */
function CoverTransitionArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 96"
      fill="none"
      aria-hidden
      className={className}
    >
      {/* Delicate tapered hand-drawn tail start */}
      <path
        d="M8 50C17 34 32 24 50 25"
        stroke="#403A3A"
        strokeOpacity="0.88"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Main organic hand-inked curve with center downward swirl loop */}
      <path
        d="M36 28C54 23 72 28 82 40C91 51 87 68 74 71C61 73 54 61 60 48C66 35 84 22 108 22C131 22 149 38 162 66"
        stroke="#403A3A"
        strokeOpacity="0.88"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Expressive hand-drawn arrowhead pointing down-right */}
      <path
        d="M140 60C148 63 156 66 164 69C162 59 160 50 158 41"
        stroke="#403A3A"
        strokeOpacity="0.88"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Editorial book-cover sticker story collage: Microbiologist -> Product Designer + AI */
function BookCoverCollage() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[376px] select-none">
      {/* Harmonious soft pastel gradient ONLY behind the portrait/sticker area */}
      <div aria-hidden className="storybook-cover-aura" />

      {/* LAYER 1 (z-10, underneath portraits, no shadow): Pipette & Figma */}
      <div className="absolute left-[-4%] top-[0%] z-10 w-[19.5%] -rotate-12">
        <Image
          src="/images/about/cover/pipette-v2-sticker.png"
          alt=""
          aria-hidden
          width={631}
          height={684}
          sizes="(min-width: 768px) 110px, 84px"
          quality={92}
          priority
          className="h-auto w-full"
        />
      </div>

      <FigmaSticker className="absolute right-[-1%] top-[-2%] z-10 w-[14.5%] rotate-[10deg]" />

      {/* LAYER 2 (z-20, middle layer): Microbiologist & Designer Portraits */}
      <div className="storybook-cover-sticker absolute left-[1%] top-[7%] z-20 w-[30.5%] -rotate-3">
        <Image
          src="/images/about/cover/microbiologist-v3-sticker.png"
          alt="Sticker of Makayla in a white lab coat as a microbiologist"
          width={535}
          height={933}
          sizes="(min-width: 768px) 160px, 120px"
          quality={92}
          priority
          className="h-auto w-full"
        />
      </div>

      <div className="storybook-cover-sticker absolute right-[1%] top-[8%] z-20 w-[34.5%] rotate-[2.5deg]">
        <Image
          src="/images/about/cover/designer-v2-sticker.png"
          alt="Sticker of Makayla today as a product designer"
          width={616}
          height={924}
          sizes="(min-width: 768px) 190px, 140px"
          quality={92}
          priority
          className="h-auto w-full"
        />
      </div>

      {/* LAYER 3 (z-30, top layer): Petri Dish, AI Chat & Center Loop Arrow */}
      <div className="storybook-cover-sticker absolute bottom-[-1%] left-[-2%] z-30 w-[24.5%] rotate-6">
        <Image
          src="/images/about/cover/petri-dish-sticker.png"
          alt=""
          aria-hidden
          width={640}
          height={640}
          sizes="(min-width: 768px) 130px, 96px"
          quality={92}
          priority
          className="h-auto w-full"
        />
      </div>

      <CoverTransitionArrow className="pointer-events-none absolute left-[34.5%] top-[32%] z-30 w-[27%]" />

      <AiChatSticker className="absolute bottom-[0%] right-[-2%] z-30 w-[29.5%] -rotate-[5deg]" />
    </div>
  );
}

function FrontCoverFace({
  onOpen,
  interactive,
}: {
  onOpen: () => void;
  interactive: boolean;
}) {
  return (
    <div className="storybook-cover storybook-cover--front flex flex-col justify-between px-5 py-6 pl-7 md:px-6 md:py-7 md:pl-9">
      {/* Top paperback book-cover typography: decorative cursive title + lowercase 2-line subtitle */}
      <div className="relative z-10 flex flex-col items-center gap-2 pt-1 text-center md:pt-2">
        <h3 className="max-w-[14ch] pt-1 font-cover-script text-[2.75rem] leading-[0.94] font-bold tracking-[0.005em] text-ink text-balance md:text-[3.35rem] md:leading-[0.92]">
          {ABOUT_STORYBOOK.coverTitle}
        </h3>
        <p className="font-secondary text-xs leading-[1.55] tracking-[0.01em] text-ink-muted md:text-[0.8125rem]">
          {ABOUT_STORYBOOK.coverSubtitleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>

      {/* Center visual story diorama: Microbiologist -> Product Designer + AI */}
      <div className="relative z-10 my-auto py-3 md:py-4">
        <BookCoverCollage />
      </div>

      {/* Bottom-right read CTA */}
      <div className="relative z-10 flex items-center justify-end pb-0.5">
        {interactive ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-ink/25 bg-white/55 px-4 py-2 font-secondary text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span>{ABOUT_STORYBOOK.coverCta}</span>
            <ReadIcon className="size-icon-md shrink-0" />
          </button>
        ) : (
          <span
            aria-hidden
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-secondary text-sm font-medium text-ink-muted"
          >
            <span>{ABOUT_STORYBOOK.coverCta}</span>
            <ReadIcon className="size-icon-md shrink-0" />
          </span>
        )}
      </div>
    </div>
  );
}

function BackCoverFace({
  onRestart,
  interactive,
}: {
  onRestart: () => void;
  interactive: boolean;
}) {
  return (
    <div className="storybook-cover storybook-cover--back flex flex-col items-center justify-center px-5 py-6 pr-8 md:px-7 md:py-7 md:pr-10">
      <div className="relative z-10">
        {interactive ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRestart();
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/25 bg-white/55 px-5 py-2.5 font-secondary text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <RestartIcon className="size-icon-sm shrink-0" />
            <span>{ABOUT_STORYBOOK.backCoverCta}</span>
          </button>
        ) : (
          <span
            aria-hidden
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/25 bg-white/55 px-5 py-2.5 font-secondary text-sm font-medium text-ink"
          >
            <RestartIcon className="size-icon-sm shrink-0" />
            <span>{ABOUT_STORYBOOK.backCoverCta}</span>
          </span>
        )}
      </div>
    </div>
  );
}

function StoryPageContent({
  page,
  side,
  mobileGutter,
  onPrev,
  onNext,
  sizer = false,
}: {
  page: StorybookPage;
  side: "left" | "right" | "single";
  mobileGutter?: "left" | "right";
  onPrev?: () => void;
  onNext?: () => void;
  /** When true, renders an inert, non-focusable copy used strictly to size the book to its tallest page. */
  sizer?: boolean;
}) {
  const imageBlock = sizer ? (
    <div className="aspect-[16/9] w-full shrink-0 rounded-control" />
  ) : (
    <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-control bg-[#e6e3de] ring-1 ring-ink/10">
      <ImageSlot
        image={page.image}
        tone={page.imageTone}
        sizes={
          side === "single"
            ? "(max-width: 767px) calc(100vw - 88px), 400px"
            : "(min-width: 1024px) 400px, 42vw"
        }
      />
    </div>
  );

  const textBlock = (
    <p className="font-secondary text-base leading-[1.56] text-ink text-pretty md:leading-[1.6]">
      {page.body}
    </p>
  );

  const pageAlign =
    side === "left" || mobileGutter === "right"
      ? "storybook-paper--left"
      : side === "right" || mobileGutter === "left"
        ? "storybook-paper--right"
        : "rounded-image";

  return (
    <div
      className={`storybook-paper flex flex-col justify-between gap-3 px-4 py-4 md:gap-4 md:p-6 lg:p-7 ${
        sizer ? "h-auto" : "h-full overflow-y-auto"
      } ${pageAlign}`}
    >
      {/* Classic book running header: centered title */}
      <div className="shrink-0 text-center">
        <span className="font-primary text-xs tracking-[0.02em] text-ink-muted md:tracking-[0.04em]">
          {ABOUT_STORYBOOK.runningHeader}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 md:gap-4">
        {page.layout === "image-first" ? (
          <>
            {imageBlock}
            <div className="my-auto">{textBlock}</div>
          </>
        ) : (
          <>
            <div className="my-auto">{textBlock}</div>
            {imageBlock}
          </>
        )}
      </div>

      {/* Bottom margin: prominent circular outlined arrows + centered page number */}
      <div className="grid shrink-0 grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center pt-1">
        {side === "left" ? (
          <>
            <span
              aria-hidden
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/25 bg-white/80 text-ink transition-colors duration-200 hover:border-ink hover:bg-sand"
            >
              <ChevronLeftIcon className="size-icon-md" />
            </span>
            <span className="text-center font-primary text-sm tabular-nums text-ink-muted">
              {page.pageNumber}
            </span>
            <span aria-hidden />
          </>
        ) : side === "right" ? (
          <>
            <span aria-hidden />
            <span className="text-center font-primary text-sm tabular-nums text-ink-muted">
              {page.pageNumber}
            </span>
            <span
              aria-hidden
              className="ml-auto inline-flex size-10 items-center justify-center rounded-full border border-ink/25 bg-white/80 text-ink transition-colors duration-200 hover:border-ink hover:bg-sand"
            >
              <ChevronRightIcon className="size-icon-md" />
            </span>
          </>
        ) : sizer ? (
          <>
            <span className="inline-flex size-11" />
            <span className="text-center font-primary text-sm tabular-nums text-ink-muted">
              {page.pageNumber}
            </span>
            <span className="ml-auto inline-flex size-11" />
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onPrev}
              aria-label={
                page.pageNumber === 1
                  ? "Back to front cover"
                  : `Previous page, page ${page.pageNumber - 1}`
              }
              className="inline-flex size-11 items-center justify-center rounded-full border border-ink/25 bg-white/80 text-ink transition-colors duration-200 hover:border-ink hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
            >
              <ChevronLeftIcon className="size-icon-md" />
            </button>
            <span className="text-center font-primary text-sm tabular-nums text-ink-muted">
              {page.pageNumber}
            </span>
            <button
              type="button"
              onClick={onNext}
              aria-label={
                page.pageNumber === PAGES.length
                  ? "Close to back cover"
                  : `Next page, page ${page.pageNumber + 1}`
              }
              className="ml-auto inline-flex size-11 items-center justify-center rounded-full border border-ink/25 bg-white/80 text-ink transition-colors duration-200 hover:border-ink hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
            >
              <ChevronRightIcon className="size-icon-md" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function getDesktopLabel(spread: number) {
  if (spread === 0) return "Front cover";
  if (spread === MAX_DESKTOP_SPREAD) return "Back cover";
  const leftPage = spread * 2 - 1;
  const rightPage = spread * 2;
  return `Pages ${leftPage}–${rightPage} of ${PAGES.length}`;
}

function getMobileLabel(index: number) {
  if (index === 0) return "Front cover";
  if (index === MAX_MOBILE_INDEX) return "Back cover";
  return `Page ${index} of ${PAGES.length}`;
}

export function AboutStorybook() {
  const liteMotion = useSyncExternalStore(
    subscribeLiteMotion,
    getLiteMotionSnapshot,
    getLiteMotionServerSnapshot,
  );

  const [desktopSpread, setDesktopSpread] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [mobileTurn, setMobileTurn] = useState<{
    fromIndex: number;
    direction: "next" | "prev";
    id: number;
  } | null>(null);
  const [activeFlips, setActiveFlips] = useState<number[]>([]);
  const [flipDelays, setFlipDelays] = useState<Record<number, number>>({});

  const desktopSpreadRef = useRef(0);
  const mobileIndexRef = useRef(0);
  const mobileTurnIdRef = useRef(0);
  const mobileTurnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flipTimersRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(
    new Map(),
  );
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const timers = flipTimersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
      if (mobileTurnTimerRef.current) {
        clearTimeout(mobileTurnTimerRef.current);
      }
    };
  }, []);

  const clearFlip = useCallback((sheetIndex: number) => {
    const existing = flipTimersRef.current.get(sheetIndex);
    if (existing) {
      clearTimeout(existing);
      flipTimersRef.current.delete(sheetIndex);
    }
    setActiveFlips((prev) => prev.filter((idx) => idx !== sheetIndex));
    setFlipDelays((prev) => {
      if (!(sheetIndex in prev)) return prev;
      const next = { ...prev };
      delete next[sheetIndex];
      return next;
    });
  }, []);

  const goToDesktopSpread = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(MAX_DESKTOP_SPREAD, target));
      const current = desktopSpreadRef.current;
      if (clamped === current) return;

      const turning: number[] = [];
      if (clamped > current) {
        for (let i = current; i < clamped; i++) turning.push(i);
      } else {
        for (let i = current - 1; i >= clamped; i--) turning.push(i);
      }

      desktopSpreadRef.current = clamped;
      setDesktopSpread(clamped);

      if (turning.length > 0) {
        const nextDelays: Record<number, number> = {};
        const duration = liteMotion ? 260 : DESKTOP_FLIP_MS;
        const stagger = liteMotion ? 0 : DESKTOP_STAGGER_MS;

        turning.forEach((idx, order) => {
          const delay = turning.length > 1 ? order * stagger : 0;
          nextDelays[idx] = delay;
          const existing = flipTimersRef.current.get(idx);
          if (existing) clearTimeout(existing);
          const timer = setTimeout(
            () => clearFlip(idx),
            duration + delay + 100,
          );
          flipTimersRef.current.set(idx, timer);
        });

        setFlipDelays((prev) => ({ ...prev, ...nextDelays }));
        setActiveFlips((prev) => [
          ...prev.filter((idx) => !turning.includes(idx)),
          ...turning,
        ]);
      }

      const syncedMobile =
        clamped === 0
          ? 0
          : clamped === MAX_DESKTOP_SPREAD
            ? MAX_MOBILE_INDEX
            : clamped * 2 - 1;
      mobileIndexRef.current = syncedMobile;
      setMobileIndex(syncedMobile);
      setMobileTurn(null);
    },
    [clearFlip, liteMotion],
  );

  const goToMobileIndex = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(MAX_MOBILE_INDEX, target));
      const current = mobileIndexRef.current;
      if (clamped === current) return;

      const direction = clamped > current ? "next" : "prev";
      mobileIndexRef.current = clamped;
      setMobileIndex(clamped);

      if (mobileTurnTimerRef.current) {
        clearTimeout(mobileTurnTimerRef.current);
      }

      if (!liteMotion) {
        const id = ++mobileTurnIdRef.current;
        setMobileTurn({ fromIndex: current, direction, id });
        mobileTurnTimerRef.current = setTimeout(() => {
          setMobileTurn((active) => (active?.id === id ? null : active));
          mobileTurnTimerRef.current = null;
        }, MOBILE_FLIP_MS + 30);
      } else {
        setMobileTurn(null);
      }

      const syncedSpread =
        clamped === 0
          ? 0
          : clamped === MAX_MOBILE_INDEX
            ? MAX_DESKTOP_SPREAD
            : Math.ceil(clamped / 2);
      desktopSpreadRef.current = syncedSpread;
      setDesktopSpread(syncedSpread);
    },
    [liteMotion],
  );

  const handleDesktopKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToDesktopSpread(desktopSpread + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToDesktopSpread(desktopSpread - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToDesktopSpread(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToDesktopSpread(MAX_DESKTOP_SPREAD);
    }
  };

  const handleMobileKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToMobileIndex(mobileIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToMobileIndex(mobileIndex - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToMobileIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToMobileIndex(MAX_MOBILE_INDEX);
    }
  };

  const handleMobileTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleMobileTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 45 || Math.abs(dy) > Math.abs(dx)) return;
    if (dx < 0) {
      goToMobileIndex(mobileIndex + 1);
    } else {
      goToMobileIndex(mobileIndex - 1);
    }
  };

  const renderMobileView = (index: number, interactive: boolean) => {
    if (index === 0) {
      return (
        <div
          className="relative h-full w-full pr-1.5"
          onClick={interactive ? () => goToMobileIndex(1) : undefined}
        >
          <div
            aria-hidden
            className="storybook-closed-pages storybook-closed-pages--right storybook-closed-pages--mobile-right"
          />
          <FrontCoverFace
            onOpen={() => goToMobileIndex(1)}
            interactive={interactive}
          />
        </div>
      );
    }

    if (index === MAX_MOBILE_INDEX) {
      return (
        <div
          className="relative h-full w-full pl-1.5"
          onClick={
            interactive
              ? () => goToMobileIndex(MAX_MOBILE_INDEX - 1)
              : undefined
          }
        >
          <div
            aria-hidden
            className="storybook-closed-pages storybook-closed-pages--left storybook-closed-pages--mobile-left"
          />
          <BackCoverFace
            onRestart={() => goToMobileIndex(0)}
            interactive={interactive}
          />
        </div>
      );
    }

    const page = PAGES[index - 1];
    // Odd pages sit on the left side of an open spread (binding peeks on right);
    // Even pages sit on the right side (binding peeks on left).
    const isLeftSpreadPage = page.pageNumber % 2 === 1;

    return (
      <div
        className={`storybook-mobile-spread h-full w-full ${
          isLeftSpreadPage
            ? "storybook-mobile-spread--left-page"
            : "storybook-mobile-spread--right-page"
        }`}
      >
        {!isLeftSpreadPage ? (
          <div
            aria-hidden
            className="storybook-mobile-binding storybook-mobile-binding--left"
          />
        ) : null}

        <div className="h-full min-w-0 flex-1">
          <StoryPageContent
            page={page}
            side="single"
            mobileGutter={isLeftSpreadPage ? "right" : "left"}
            onPrev={interactive ? () => goToMobileIndex(index - 1) : undefined}
            onNext={interactive ? () => goToMobileIndex(index + 1) : undefined}
          />
        </div>

        {isLeftSpreadPage ? (
          <div
            aria-hidden
            className="storybook-mobile-binding storybook-mobile-binding--right"
          />
        ) : null}

        {/* Center spine fold line + soft fade over the binding peek */}
        <div
          aria-hidden
          className={`storybook-mobile-fade ${
            isLeftSpreadPage
              ? "storybook-mobile-fade--right"
              : "storybook-mobile-fade--left"
          }`}
        />
      </div>
    );
  };

  const bookState =
    desktopSpread === 0
      ? "front"
      : desktopSpread === MAX_DESKTOP_SPREAD
        ? "back"
        : "open";

  const sheets = Array.from({ length: SHEET_COUNT }, (_, sheetIndex) => {
    const frontIsCover = sheetIndex === 0;
    const backIsCover = sheetIndex === SHEET_COUNT - 1;
    const frontPage = !frontIsCover ? PAGES[sheetIndex * 2 - 1] : null;
    const backPage = !backIsCover ? PAGES[sheetIndex * 2] : null;
    return { sheetIndex, frontIsCover, backIsCover, frontPage, backPage };
  });

  const mobileBaseIndex =
    mobileTurn?.direction === "prev" ? mobileTurn.fromIndex : mobileIndex;
  const mobileLeafIndex =
    mobileTurn?.direction === "next"
      ? mobileTurn.fromIndex
      : mobileTurn?.direction === "prev"
        ? mobileIndex
        : null;

  return (
    <section
      id="story"
      aria-labelledby="storybook-heading"
      data-motion={liteMotion ? "lite" : "full"}
      className={`storybook-root ${CONTAINER} border-t border-ink/10 pt-14 pb-24 md:pt-20 md:pb-32`}
    >
      {/* Left-aligned section header matching "ABOUT ME" */}
      <div>
        <SectionLabel icon={<ReadIcon />}>
          {ABOUT_STORYBOOK.sectionTitle}
        </SectionLabel>
        <h2 id="storybook-heading" className="sr-only">
          {ABOUT_STORYBOOK.sectionTitle}
        </h2>
      </div>

      {/* ================= DESKTOP: TWO-PAGE PHYSICAL BOOK ================= */}
      <div
        className="mt-10 hidden md:block md:mt-12"
        onKeyDown={handleDesktopKeyDown}
        role="region"
        aria-roledescription="storybook"
        aria-label={ABOUT_STORYBOOK.coverTitle}
      >
        <p className="sr-only" aria-live="polite">
          {getDesktopLabel(desktopSpread)}
        </p>

        <div className="storybook-stage mx-auto w-full max-w-[920px] py-2">
          <div className="storybook-book" data-state={bookState}>
            {/* Invisible height sizer: stacks every interior page in one cell at half-spread width
                so the entire book hugs the exact tallest page uniformly across covers and spreads. */}
            <div
              aria-hidden
              className="pointer-events-none invisible grid w-1/2 py-[0.1875rem] pr-[0.1875rem]"
            >
              {PAGES.map((page) => (
                <div key={page.id} className="col-start-1 row-start-1">
                  <StoryPageContent page={page} side="right" sizer />
                </div>
              ))}
            </div>

            {/* Left paperback cover backing, closed-book page block & open stacked paper edges */}
            <div
              aria-hidden
              className="storybook-closed-pages storybook-closed-pages--left"
              style={{ opacity: desktopSpread === MAX_DESKTOP_SPREAD ? 1 : 0 }}
            />
            <div
              aria-hidden
              className="storybook-board storybook-board--left"
              style={{ opacity: desktopSpread > 0 ? 1 : 0 }}
            />
            <div
              aria-hidden
              className="storybook-edge-stack storybook-edge-stack--left"
              style={{
                opacity:
                  desktopSpread > 1 && desktopSpread < MAX_DESKTOP_SPREAD
                    ? 1
                    : 0,
              }}
            />

            {/* Right paperback cover backing, closed-book page block & open stacked paper edges */}
            <div
              aria-hidden
              className="storybook-closed-pages storybook-closed-pages--right"
              style={{ opacity: desktopSpread === 0 ? 1 : 0 }}
            />
            <div
              aria-hidden
              className="storybook-board storybook-board--right"
              style={{
                opacity: desktopSpread < MAX_DESKTOP_SPREAD ? 1 : 0,
              }}
            />
            <div
              aria-hidden
              className="storybook-edge-stack storybook-edge-stack--right"
              style={{
                opacity:
                  desktopSpread > 0 && desktopSpread < MAX_DESKTOP_SPREAD - 1
                    ? 1
                    : 0,
              }}
            />

            {/* Physical turning sheets */}
            {sheets.map(
              ({
                sheetIndex,
                frontIsCover,
                backIsCover,
                frontPage,
                backPage,
              }) => {
                const isFlipped = sheetIndex < desktopSpread;
                const isTopRight = sheetIndex === desktopSpread;
                const isTopLeft = sheetIndex === desktopSpread - 1;
                const activeIdx = activeFlips.indexOf(sheetIndex);
                const isTurning = activeIdx !== -1;
                const zIndex = isTurning
                  ? SHEET_COUNT + 2 + activeIdx
                  : isFlipped
                    ? sheetIndex + 1
                    : SHEET_COUNT - sheetIndex;

                const sheetClasses = [
                  "storybook-sheet",
                  isFlipped ? "storybook-sheet--flipped" : "",
                  isTurning ? "storybook-sheet--turning" : "",
                  isTopRight ? "storybook-sheet--peek-right" : "",
                  isTopLeft ? "storybook-sheet--peek-left" : "",
                ]
                  .filter(Boolean)
                  .join(" ");

                const sheetStyle = {
                  zIndex,
                  "--flip-delay": `${flipDelays[sheetIndex] ?? 0}ms`,
                } as CSSProperties;

                return (
                  <div
                    key={sheetIndex}
                    className={sheetClasses}
                    style={sheetStyle}
                    onTransitionEnd={(e) => {
                      if (
                        e.target === e.currentTarget &&
                        e.propertyName === "transform"
                      ) {
                        clearFlip(sheetIndex);
                      }
                    }}
                  >
                    {/* FRONT FACE (visible on the right side before flip) */}
                    <div
                      className={`storybook-face storybook-face--front ${
                        isTopRight ? "pointer-events-auto" : "pointer-events-none"
                      }`}
                      aria-hidden={!isTopRight}
                      onClick={
                        isTopRight
                          ? () => goToDesktopSpread(desktopSpread + 1)
                          : undefined
                      }
                    >
                      {frontIsCover ? (
                        <FrontCoverFace
                          onOpen={() => goToDesktopSpread(1)}
                          interactive={isTopRight}
                        />
                      ) : frontPage ? (
                        <div
                          className={`relative h-full w-full ${
                            backIsCover
                              ? "rounded-[1px_2px_2px_1px] bg-[#e4d8c7]"
                              : ""
                          }`}
                        >
                          <div className="storybook-paper-wrap">
                            <div
                              role={isTopRight ? "button" : undefined}
                              tabIndex={isTopRight ? 0 : -1}
                              aria-label={
                                isTopRight
                                  ? frontPage.pageNumber === PAGES.length
                                    ? "Close book to back cover"
                                    : `Turn to pages ${frontPage.pageNumber + 1} and ${frontPage.pageNumber + 2}`
                                  : undefined
                              }
                              onKeyDown={
                                isTopRight
                                  ? (e) => {
                                      if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        goToDesktopSpread(desktopSpread + 1);
                                      }
                                    }
                                  : undefined
                              }
                              className="h-full w-full rounded-[0_2px_2px_0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
                            >
                              <StoryPageContent page={frontPage} side="right" />
                            </div>
                          </div>
                        </div>
                      ) : null}
                      {isTurning && !liteMotion ? (
                        <div
                          aria-hidden
                          className="storybook-turn-shade storybook-turn-shade--front"
                        />
                      ) : null}
                    </div>

                    {/* BACK FACE (visible on the left side after flip) */}
                    <div
                      className={`storybook-face storybook-face--back ${
                        isTopLeft ? "pointer-events-auto" : "pointer-events-none"
                      }`}
                      aria-hidden={!isTopLeft}
                      onClick={
                        isTopLeft
                          ? () => goToDesktopSpread(desktopSpread - 1)
                          : undefined
                      }
                    >
                      {backIsCover ? (
                        <BackCoverFace
                          onRestart={() => goToDesktopSpread(0)}
                          interactive={isTopLeft}
                        />
                      ) : backPage ? (
                        <div
                          className={`relative h-full w-full ${
                            frontIsCover
                              ? "rounded-[2px_1px_1px_2px] bg-[#e4d8c7]"
                              : ""
                          }`}
                        >
                          <div className="storybook-paper-wrap storybook-paper-wrap--left">
                            <div
                              role={isTopLeft ? "button" : undefined}
                              tabIndex={isTopLeft ? 0 : -1}
                              aria-label={
                                isTopLeft
                                  ? backPage.pageNumber === 1
                                    ? "Close book to front cover"
                                    : `Turn back to pages ${backPage.pageNumber - 2} and ${backPage.pageNumber - 1}`
                                  : undefined
                              }
                              onKeyDown={
                                isTopLeft
                                  ? (e) => {
                                      if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        goToDesktopSpread(desktopSpread - 1);
                                      }
                                    }
                                  : undefined
                              }
                              className="h-full w-full rounded-[2px_0_0_2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
                            >
                              <StoryPageContent page={backPage} side="left" />
                            </div>
                          </div>
                        </div>
                      ) : null}
                      {isTurning && !liteMotion ? (
                        <div
                          aria-hidden
                          className="storybook-turn-shade storybook-turn-shade--back"
                        />
                      ) : null}
                    </div>
                  </div>
                );
              },
            )}

            {/* Spine shadow overlay when book is open */}
            <div
              aria-hidden
              className="storybook-spine-crease"
              style={{
                zIndex: SHEET_COUNT + 20,
                opacity: bookState === "open" ? 1 : 0,
              }}
            />
          </div>
        </div>
      </div>

      {/* ================= MOBILE: SINGLE-PAGE FOCUSED BOOK ================= */}
      <div
        className="mt-10 md:hidden"
        onKeyDown={handleMobileKeyDown}
        onTouchStart={handleMobileTouchStart}
        onTouchEnd={handleMobileTouchEnd}
        role="region"
        aria-roledescription="storybook"
        aria-label={ABOUT_STORYBOOK.coverTitle}
      >
        <p className="sr-only" aria-live="polite">
          {getMobileLabel(mobileIndex)}
        </p>

        <div className="storybook-mobile-stage mx-auto grid w-full max-w-[400px]">
          {/* Invisible height sizer: matches the exact mobile spread binding & padding so
              cover, every interior page, and back cover uniformly hug the tallest page. */}
          <div
            aria-hidden
            className="pointer-events-none invisible col-start-1 row-start-1 grid w-full"
          >
            {PAGES.map((page) => (
              <div
                key={page.id}
                className="storybook-mobile-spread storybook-mobile-spread--left-page col-start-1 row-start-1 w-full"
              >
                <div className="min-w-0 flex-1">
                  <StoryPageContent
                    page={page}
                    side="single"
                    mobileGutter="right"
                    sizer
                  />
                </div>
                <div className="storybook-mobile-binding storybook-mobile-binding--right" />
              </div>
            ))}
          </div>

          {/* Base page layer (sits calmly beneath the turning leaf, or cross-fades in lite mode) */}
          <div
            key={liteMotion ? `lite-${mobileIndex}` : `base-${mobileBaseIndex}`}
            className={`col-start-1 row-start-1 h-full w-full ${
              liteMotion
                ? "storybook-mobile-page--lite"
                : mobileTurn?.direction === "next"
                  ? "storybook-mobile-under--reveal"
                  : ""
            }`}
          >
            {renderMobileView(mobileBaseIndex, !mobileTurn)}
          </div>

          {/* Turning leaf layer (mounted only during active 500ms flip on full-motion devices) */}
          {!liteMotion && mobileTurn && mobileLeafIndex !== null ? (
            <div
              key={`leaf-${mobileTurn.id}`}
              aria-hidden
              className={`storybook-mobile-leaf pointer-events-none col-start-1 row-start-1 z-20 h-full w-full ${
                mobileTurn.direction === "next"
                  ? "storybook-mobile-leaf--next"
                  : "storybook-mobile-leaf--prev"
              }`}
            >
              {renderMobileView(mobileLeafIndex, false)}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
