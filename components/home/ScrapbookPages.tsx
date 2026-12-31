"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type {
  ScrapbookConfig,
  ScrapbookPageData,
  ScrapbookPhoto,
} from "@/lib/home/landing";
import {
  HeartDoodleIcon,
  ReadIcon,
  SmileyIcon,
  SparklesIcon,
  StarDoodleIcon,
  ThumbtackDoodleIcon,
  TulipDoodleIcon,
} from "@/components/icons/UiIcons";

/* ==========================================================================
   SCRAPBOOK PRIMITIVES
   ========================================================================== */

type WashiVariant = "kraft" | "blush" | "sage" | "grid" | "peach";

function WashiTape({
  variant = "kraft",
  className = "",
}: {
  variant?: WashiVariant;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`scrapbook-washi scrapbook-washi--${variant} pointer-events-none block h-4 w-14 ${className}`.trim()}
    />
  );
}

function StickerBadge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`scrapbook-sticker pointer-events-none inline-flex items-center justify-center rounded-full border-2 border-white p-1.5 ${className}`.trim()}
    >
      {children}
    </span>
  );
}

function CameraPlaceholderIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.2-1.8a1.5 1.5 0 0 1 1.25-.7h2.9a1.5 1.5 0 0 1 1.25.7L15.9 6h1.6A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-8Z" />
      <circle cx="12" cy="12.5" r="3" />
    </svg>
  );
}

function RestartIcon({ className = "" }: { className?: string }) {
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
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

/**
 * Polaroid-style printed photo card. Renders `next/image` once `photo.src` is
 * added in `lib/home/landing.ts`, or a labeled tactile placeholder until then.
 */
function PolaroidPhoto({
  photo,
  aspectClass = "aspect-[4/3]",
  className = "",
  footerNote,
  compact = false,
}: {
  photo: ScrapbookPhoto;
  aspectClass?: string;
  className?: string;
  footerNote?: string;
  compact?: boolean;
}) {
  return (
    <figure
      className={`scrapbook-polaroid relative rounded-[4px] ${
        compact ? "p-1.5 pb-2.5" : "p-2 pb-3"
      } ${className}`.trim()}
    >
      <div
        className={`relative w-full overflow-hidden rounded-[2px] bg-[#e6e3de] ${aspectClass}`}
      >
        {photo.src ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 680px, 95vw"
            quality={92}
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`Placeholder: ${photo.alt}`}
            className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-linear-to-br from-[#ebe6de] to-[#dcd6cc] p-2 text-center"
          >
            <div aria-hidden className="dots absolute inset-0 opacity-80" />
            <CameraPlaceholderIcon className="relative size-5 text-ink-muted-soft" />
            <span className="relative font-mono text-xs leading-tight font-medium text-ink-muted">
              {photo.placeholderLabel}
            </span>
          </div>
        )}
      </div>

      {footerNote ? (
        <figcaption className="mt-1.5 whitespace-pre-line px-0.5 text-center font-primary text-xs leading-snug italic text-ink md:mt-2 md:text-sm">
          {footerNote}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Hand-drawn curved arrow for scrapbook photo annotations.
 */
function CurvedAnnotationArrow({
  direction,
  className = "",
}: {
  direction: "down-right" | "up-left" | "up-right" | "down-left";
  className?: string;
}) {
  if (direction === "down-right") {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={className}
      >
        <path d="M5 4C14 10 21 18 24 31" />
        <path d="M16 25.5L24.5 31.5L29 22.5" />
      </svg>
    );
  }
  if (direction === "up-left") {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={className}
      >
        <path d="M31 32C22 25 15 17 10 5" />
        <path d="M7.5 14.5L9.5 4.5L19 9" />
      </svg>
    );
  }
  if (direction === "up-right") {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={className}
      >
        <path d="M8 32C13 24 18 16 21 5" />
        <path d="M13.5 10.5L21.5 4.5L25.5 14" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M31 4C22 10 15 18 12 31" />
      <path d="M7 22.5L11.5 31.5L20 25.5" />
    </svg>
  );
}

const SPIRAL_RING_INDICES = Array.from({ length: 11 }, (_, i) => i);

/** Punched ring holes along a page or cover's spiral binding edge. */
function SpiralHoles({ edge }: { edge: "left" | "right" }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 z-30 flex flex-col justify-between py-7 sm:py-8 ${
        edge === "left" ? "left-2.5" : "right-2.5"
      }`}
    >
      {SPIRAL_RING_INDICES.map((i) => (
        <span key={i} className="scrapbook-spiral-hole block" />
      ))}
    </div>
  );
}

/** Matte-black twin-wire spiral coil binding spanning the spine (desktop cover/open or mobile). */
export function ScrapbookSpiralSpine({
  mode,
}: {
  mode: "cover" | "open" | "mobile";
}) {
  if (mode === "mobile") {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-4 z-30 flex flex-col justify-between py-7 sm:py-8"
      >
        {SPIRAL_RING_INDICES.map((i) => (
          <span key={i} className="scrapbook-spiral-ring block w-8" />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className="scrapbook-spiral-spine flex flex-col justify-between py-7 sm:py-8"
    >
      {SPIRAL_RING_INDICES.map((i) => (
        <span
          key={i}
          className={`scrapbook-spiral-ring block ${
            mode === "cover"
              ? "w-8 translate-x-[1px]"
              : "w-[2.375rem] translate-x-0"
          }`}
        />
      ))}
    </div>
  );
}

/** Delicate lace doily SVG peeking behind the front cover bookplate. */
function CoverDoilyPeek({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden
      className={className}
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="#faf3e8"
        fillOpacity="0.88"
        stroke="#e6d4b9"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <circle
        cx="60"
        cy="60"
        r="44"
        stroke="#c9ad88"
        strokeWidth="1"
        strokeDasharray="2 4"
      />
      <circle
        cx="60"
        cy="60"
        r="34"
        fill="none"
        stroke="#d8c3a5"
        strokeWidth="1.2"
      />
      <circle
        cx="60"
        cy="60"
        r="22"
        stroke="#c9ad88"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

function ChevronIcon({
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
        <path d="M15 6l-6 6 6 6" />
      ) : (
        <path d="M9 6l6 6-6 6" />
      )}
    </svg>
  );
}

function PageChevronBadge({ direction }: { direction: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className="inline-flex size-10 items-center justify-center rounded-full border border-scrapbook-espresso/28 bg-scrapbook-parchment/90 text-scrapbook-espresso transition-colors duration-200 group-hover/page:border-scrapbook-espresso group-hover/page:bg-sand hover:border-scrapbook-espresso hover:bg-sand"
    >
      <ChevronIcon direction={direction} className="size-icon-md" />
    </span>
  );
}

function PageChevronButton({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={direction === "left" ? "Previous page" : "Next page"}
      className="inline-flex size-11 items-center justify-center rounded-full border border-scrapbook-espresso/28 bg-scrapbook-parchment/90 text-scrapbook-espresso transition-colors duration-200 hover:border-scrapbook-espresso hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scrapbook-espresso"
    >
      <ChevronIcon direction={direction} className="size-icon-md" />
    </button>
  );
}

/** Top page header: location/event left-aligned, year right-aligned (no page numbers). */
function PageHeader({ location, year }: { location: string; year: string }) {
  return (
    <header className="relative z-10 flex items-baseline justify-between gap-3 border-b border-scrapbook-espresso/15 pb-2 md:pb-2.5">
      <h3 className="min-w-0 font-primary text-base leading-tight font-semibold text-scrapbook-espresso sm:text-lg md:text-xl">
        {location}
      </h3>
      <span className="shrink-0 font-primary text-sm italic text-scrapbook-espresso/65 sm:text-base md:text-lg">
        {year}
      </span>
    </header>
  );
}

function PageShell({
  side,
  showLeftChevron,
  showRightChevron,
  onPrev,
  onNext,
  children,
}: {
  side: "left" | "right";
  showLeftChevron?: boolean;
  showRightChevron?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  children: ReactNode;
}) {
  const hasFooter = showLeftChevron || showRightChevron || onPrev || onNext;

  return (
    <div
      className={`relative flex h-full w-full flex-col py-2.5 sm:py-3 ${
        side === "left"
          ? "pl-3.5 pr-0 sm:pl-4 sm:pr-0"
          : "pr-3.5 pl-0 sm:pr-4 sm:pl-0"
      }`}
    >
      <div
        className={`scrapbook-paper relative flex h-full w-full flex-col overflow-hidden py-3 sm:py-3.5 ${
          side === "left"
            ? "scrapbook-paper--left pl-3.5 pr-7 sm:pl-4.5 sm:pr-8"
            : "scrapbook-paper--right pr-3.5 pl-7 sm:pr-4.5 sm:pl-8"
        }`}
      >
        {/* Center spine crease shadow on the binding edge */}
        {side === "left" ? (
          <div
            aria-hidden
            className="scrapbook-gutter-left pointer-events-none absolute inset-y-0 right-0 z-20 w-10"
          />
        ) : (
          <div
            aria-hidden
            className="scrapbook-gutter-right pointer-events-none absolute inset-y-0 left-0 z-20 w-10"
          />
        )}

        {/* Punched spiral holes aligned pixel-for-pixel with the 11 spiral spine rings */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 z-30 flex flex-col justify-between py-[1.125rem] sm:py-5 ${
            side === "left" ? "right-2.5" : "left-2.5"
          }`}
        >
          {SPIRAL_RING_INDICES.map((i) => (
            <span key={i} className="scrapbook-spiral-hole block" />
          ))}
        </div>

        {children}

        {hasFooter ? (
          <div className="relative z-20 mt-2 flex shrink-0 items-center justify-between pt-0.5">
            <div>
              {onPrev ? (
                <PageChevronButton direction="left" onClick={onPrev} />
              ) : showLeftChevron ? (
                <PageChevronBadge direction="left" />
              ) : null}
            </div>
            <div>
              {onNext ? (
                <PageChevronButton direction="right" onClick={onNext} />
              ) : showRightChevron ? (
                <PageChevronBadge direction="right" />
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ==========================================================================
   FRONT COVER (Rustic kraft brown spiral-bound keepsake)
   ========================================================================== */

export function ScrapbookFrontCover({
  scrapbook,
  onOpenClick,
}: {
  scrapbook: ScrapbookConfig;
  onOpenClick: () => void;
}) {
  return (
    <div
      onClick={onOpenClick}
      className="scrapbook-cover-kraft group/cover relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden py-5 pr-5 pl-8 text-scrapbook-espresso sm:py-6 sm:pr-6 sm:pl-9"
    >
      {/* Left-edge punched holes for spiral coil binding */}
      <SpiralHoles edge="left" />

      {/* Delicate scalloped cream lace ribbon trim along the bottom edge */}
      <div
        aria-hidden
        className="scrapbook-lace-trim pointer-events-none absolute inset-x-0 bottom-2 z-10 h-3 opacity-85"
      />

      {/* Hand-stitched espresso inset border */}
      <div className="relative flex h-full w-full flex-col justify-between rounded-[10px] border border-dashed border-scrapbook-espresso/45 p-4 sm:p-6">
        {/* Top-right CarePortal logo stamp */}
        <div className="flex items-center justify-end">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-scrapbook-parchment/95 ring-1 ring-scrapbook-espresso/20 shadow-xs">
            <Image
              src="/images/landing/careportal-logo.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden
              className="size-5 object-contain"
            />
          </span>
        </div>

        {/* Center loved craft bookplate with doily, gingham scrap, and vintage label */}
        <div className="relative my-auto flex flex-col items-center text-center">
          {/* Paper doily peek behind upper-left */}
          <CoverDoilyPeek className="pointer-events-none absolute -top-7 -left-4 size-24 opacity-90 sm:-left-2 sm:size-28" />

          {/* Espresso-cream gingham scrap peeking behind bottom-right */}
          <div
            aria-hidden
            className="scrapbook-gingham pointer-events-none absolute -right-2 -bottom-4 h-16 w-20 rotate-6 rounded-[2px] opacity-90 sm:right-0"
          />

          {/* Striped washi tape holding the aged bookplate */}
          <WashiTape
            variant="blush"
            className="relative z-20 -mb-2.5 -rotate-3 opacity-95"
          />

          <div className="relative z-10 w-full max-w-[17.5rem] -rotate-1 rounded-[4px] border border-scrapbook-espresso/20 bg-scrapbook-parchment px-5 py-6 shadow-[0_10px_22px_-12px_rgba(42,26,14,0.45)]">
            <span className="inline-block rounded-[2px] bg-scrapbook-label-dark px-2.5 py-0.5 font-mono text-label tracking-[0.14em] uppercase text-scrapbook-parchment shadow-xs">
              2022 – 2025
            </span>
            <h2 className="mt-3 font-primary text-3xl leading-[1.15] italic text-scrapbook-espresso text-balance sm:text-[2.15rem]">
              {scrapbook.coverTitle}
            </h2>
            <div className="mt-3.5 flex items-center justify-center gap-2 text-scrapbook-kraft-deep">
              <SparklesIcon className="size-icon-sm" />
              <HeartDoodleIcon className="size-icon-sm text-scrapbook-rose" />
              <TulipDoodleIcon className="size-icon-sm text-scrapbook-olive" />
            </div>
          </div>
        </div>

        {/* Bottom CTA right-aligned, all lowercase, warm espresso label pill */}
        <div className="relative z-20 flex items-center justify-end pb-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenClick();
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-scrapbook-espresso/30 bg-scrapbook-label-dark/92 px-4 py-2.5 font-secondary text-[0.8125rem] font-medium whitespace-nowrap lowercase text-scrapbook-parchment shadow-xs transition-colors group-hover/cover:bg-scrapbook-espresso hover:bg-scrapbook-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scrapbook-espresso sm:px-5 sm:text-sm"
          >
            <ReadIcon className="size-icon-md shrink-0" />
            <span>{scrapbook.coverCtaLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   BACK COVER (Rustic kraft brown)
   ========================================================================== */

export function ScrapbookBackCover({
  scrapbook,
  onRestart,
  variant = "standalone",
}: {
  scrapbook: ScrapbookConfig;
  onRestart: () => void;
  variant?: "spread-right" | "standalone";
}) {
  const isSpreadRight = variant === "spread-right";

  return (
    <div
      className={`scrapbook-cover-kraft relative flex h-full w-full flex-col justify-between py-5 pr-5 pl-8 text-scrapbook-espresso sm:py-6 sm:pr-6 sm:pl-9 ${
        isSpreadRight ? "" : "scrapbook-cover-kraft--back"
      }`.trim()}
    >
      {isSpreadRight ? (
        /* Center spine crease shadow when displayed opposite Page 5 on desktop */
        <div
          aria-hidden
          className="scrapbook-gutter-right pointer-events-none absolute inset-y-0 left-0 z-20 w-10"
        />
      ) : null}

      {/* Left-edge punched holes for spiral coil binding */}
      <SpiralHoles edge="left" />

      <div className="relative flex h-full w-full flex-col items-center justify-between rounded-[10px] border border-dashed border-scrapbook-espresso/45 p-6 text-center">
        {/* Center restart CTA only (all lowercase, no arrows) */}
        <div className="my-auto flex flex-col items-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRestart();
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-scrapbook-espresso/30 bg-scrapbook-label-dark/92 px-5 py-2.5 font-secondary text-sm font-medium lowercase text-scrapbook-parchment shadow-xs transition-colors hover:bg-scrapbook-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scrapbook-espresso"
          >
            <RestartIcon className="size-icon-sm shrink-0" />
            <span>{scrapbook.backCoverCtaLabel}</span>
          </button>
        </div>

        {/* Established date stamp at the bottom */}
        <p className="font-mono text-sm tracking-[0.18em] lowercase text-scrapbook-espresso/85">
          {scrapbook.backCoverFooter}
        </p>
      </div>
    </div>
  );
}

/* ==========================================================================
   5 CONTENT PAGES (BESPOKE SCRAPBOOK LAYOUTS)
   ========================================================================== */

export function ScrapbookContentPage({
  page,
  side,
  showLeftChevron,
  showRightChevron,
  onPrev,
  onNext,
}: {
  page: ScrapbookPageData;
  side: "left" | "right";
  showLeftChevron?: boolean;
  showRightChevron?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  return (
    <PageShell
      side={side}
      showLeftChevron={showLeftChevron}
      showRightChevron={showRightChevron}
      onPrev={onPrev}
      onNext={onNext}
    >
      <PageHeader location={page.location} year={page.year} />

      {page.layout === "conference-2024" ? (
        <PageOneConference2024 page={page} />
      ) : null}
      {page.layout === "conference-2025-left" ? (
        <PageTwoConference2025 page={page} />
      ) : null}
      {page.layout === "conference-2025-right" ? (
        <PageThreeConference2025 page={page} />
      ) : null}
      {page.layout === "uxdx-left" ? <PageFourUxdx page={page} /> : null}
      {page.layout === "uxdx-right" ? <PageFiveUxdx page={page} /> : null}
    </PageShell>
  );
}

function PageOneConference2024({ page }: { page: ScrapbookPageData }) {
  const [photo1, photo2] = page.photos;
  const ctaCallout = photo2.callouts?.find((c) => c.id === "cta");
  const founderCallout = photo2.callouts?.find((c) => c.id === "founder");

  return (
    <div className="relative mt-2 flex min-h-0 flex-1 flex-col justify-between gap-1.5">
      {/* Photo 1 with cute scrapbooking elements around it */}
      <div className="relative mx-auto w-[78%] pt-1">
        <div
          aria-hidden
          className="scrapbook-kraft-scrap pointer-events-none absolute -top-1 -right-4 h-12 w-24 rotate-6"
        />

        <WashiTape
          variant="blush"
          className="absolute -top-1.5 -left-3 z-20 -rotate-12"
        />
        <WashiTape
          variant="sage"
          className="absolute -right-2 bottom-7 z-20 rotate-12"
        />

        <StickerBadge className="absolute -top-2 right-3 z-20 rotate-12 bg-scrapbook-butter text-ink">
          <StarDoodleIcon className="size-3.5" />
        </StickerBadge>
        <StickerBadge className="absolute top-1/2 -left-4 z-20 -translate-y-1/2 -rotate-12 bg-scrapbook-blush text-scrapbook-rose">
          <HeartDoodleIcon className="size-3.5" />
        </StickerBadge>
        <StickerBadge className="absolute -right-3.5 -bottom-2.5 z-20 rotate-6 bg-scrapbook-sage text-scrapbook-olive">
          <TulipDoodleIcon className="size-3.5" />
        </StickerBadge>

        <PolaroidPhoto
          photo={photo1}
          aspectClass="aspect-[16/10]"
          className="-rotate-1.5"
          footerNote={page.groupCaption}
          compact
        />
      </div>

      {/* Photo 2 with two hand-drawn arrow callouts anchored directly to CTA (top) and Founder & President (bottom) */}
      <div className="relative mx-auto flex w-full flex-col items-center pb-0.5">
        {ctaCallout ? (
          <div className="relative z-20 mb-3.5 flex w-full items-end justify-start pl-1 md:mb-2.5 md:pl-14">
            <span className="inline-block rounded-md border border-careportal-brand/35 bg-white px-2.5 py-0.5 font-primary text-xs leading-snug italic text-ink shadow-xs md:text-sm">
              {ctaCallout.label}
            </span>
          </div>
        ) : null}

        <div className="relative w-[78%]">
          <WashiTape
            variant="grid"
            className="absolute -bottom-1.5 -left-2.5 z-20 -rotate-12"
          />
          {ctaCallout ? (
            <CurvedAnnotationArrow
              direction="down-right"
              className="pointer-events-none absolute -top-4.5 left-[64%] z-30 size-7 text-careportal-brand md:-top-5.5 md:size-9"
            />
          ) : null}
          {founderCallout ? (
            <CurvedAnnotationArrow
              direction="up-left"
              className="pointer-events-none absolute -bottom-6 left-[47%] z-30 size-7 text-ink md:-bottom-7 md:size-9"
            />
          ) : null}
          <PolaroidPhoto
            photo={photo2}
            aspectClass="aspect-[16/10]"
            className="rotate-1"
            compact
          />
        </div>

        {founderCallout ? (
          <div className="relative z-20 mt-4 flex w-full items-start justify-end pr-1 md:mt-2 md:pr-16">
            <span className="inline-block rounded-md border border-ink/15 bg-white px-2.5 py-0.5 font-primary text-xs leading-snug italic text-ink shadow-xs md:text-sm">
              {founderCallout.label}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function PageTwoConference2025({ page }: { page: ScrapbookPageData }) {
  const [photo1, photo2] = page.photos;

  return (
    <div className="relative mt-2.5 flex min-h-0 flex-1 flex-col justify-between gap-2 md:mt-3.5">
      <div className="relative w-[80%] self-start">
        <WashiTape
          variant="kraft"
          className="absolute -top-2 left-6 z-20 -rotate-6"
        />
        <StickerBadge className="absolute -top-2 -right-3 z-20 rotate-12 bg-scrapbook-butter text-ink">
          <SparklesIcon className="size-3.5" />
        </StickerBadge>
        <PolaroidPhoto
          photo={photo1}
          aspectClass="aspect-[3/2]"
          className="-rotate-2"
          compact
        />
      </div>

      <div className="relative z-10 -my-2 flex items-center justify-center">
        <div className="scrapbook-lined-note relative inline-flex rotate-1 items-center gap-2 rounded-[4px] border border-ink/12 px-3.5 py-2 md:px-4 md:py-2.5">
          <ThumbtackDoodleIcon className="size-4 shrink-0 text-scrapbook-rose" />
          <p className="font-primary text-sm leading-snug italic text-ink md:text-base">
            {page.groupCaption}
          </p>
        </div>
      </div>

      <div className="relative w-[80%] self-end">
        <div
          aria-hidden
          className="scrapbook-kraft-scrap pointer-events-none absolute -bottom-2 -left-5 h-10 w-24 -rotate-6"
        />
        <WashiTape
          variant="peach"
          className="absolute -top-2 right-5 z-20 rotate-8"
        />
        <StickerBadge className="absolute -bottom-2 -left-3 z-20 -rotate-12 bg-scrapbook-sage text-scrapbook-olive">
          <SmileyIcon className="size-3.5" />
        </StickerBadge>
        <PolaroidPhoto
          photo={photo2}
          aspectClass="aspect-[3/2]"
          className="rotate-1.5"
          compact
        />
      </div>
    </div>
  );
}

function PageThreeConference2025({ page }: { page: ScrapbookPageData }) {
  const [photo3, photo4] = page.photos;
  const tomlinCallout = photo4.callouts?.[0];

  return (
    <div className="relative mt-2 flex min-h-0 flex-1 flex-col justify-between gap-1.5 md:mt-3">
      <div className="relative mx-auto w-[78%]">
        <WashiTape
          variant="grid"
          className="absolute -top-2 left-1/2 z-20 -translate-x-1/2 -rotate-2"
        />
        <StickerBadge className="absolute -top-2 -left-3 z-20 -rotate-12 bg-scrapbook-blush text-scrapbook-rose">
          <HeartDoodleIcon className="size-3.5" />
        </StickerBadge>
        <PolaroidPhoto
          photo={photo3}
          aspectClass="aspect-[16/10]"
          className="rotate-1"
          footerNote={photo3.caption}
          compact
        />
      </div>

      <div className="relative mx-auto flex w-full flex-col items-center">
        <div className="relative w-[76%]">
          <WashiTape
            variant="blush"
            className="absolute -top-2 left-4 z-20 -rotate-12"
          />
          <StickerBadge className="absolute -top-2 -right-2.5 z-20 rotate-12 bg-scrapbook-butter text-ink">
            <StarDoodleIcon className="size-3.5" />
          </StickerBadge>
          {tomlinCallout ? (
            <CurvedAnnotationArrow
              direction="up-right"
              className="pointer-events-none absolute -bottom-6 left-[59%] z-30 size-7 text-ink md:-bottom-7.5 md:size-9"
            />
          ) : null}
          <PolaroidPhoto
            photo={photo4}
            aspectClass="aspect-[3/2]"
            className="-rotate-1.5"
            compact
          />
        </div>

        {tomlinCallout ? (
          <div className="relative z-20 mt-1.5 flex w-full items-start justify-start pl-4 sm:pl-10 md:mt-2 md:pl-28">
            <span className="inline-block w-fit whitespace-pre-line rounded-md border border-ink/15 bg-white px-2.5 py-1 text-center font-primary text-xs leading-snug italic text-ink shadow-xs md:text-sm">
              {tomlinCallout.label}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function PageFourUxdx({ page }: { page: ScrapbookPageData }) {
  const [photo1, photo2, photo3] = page.photos;

  return (
    <div className="relative mt-3 flex min-h-0 flex-1 flex-col justify-between gap-2 md:mt-4">
      <div className="grid grid-cols-2 items-start gap-3 md:gap-4">
        <div className="relative">
          <WashiTape
            variant="sage"
            className="absolute -top-2 left-3 z-20 -rotate-8"
          />
          <PolaroidPhoto
            photo={photo1}
            aspectClass="aspect-[16/10]"
            className="-rotate-2"
            compact
          />
        </div>

        <div className="relative pt-2">
          <WashiTape
            variant="kraft"
            className="absolute top-0 right-2 z-20 rotate-10"
          />
          <PolaroidPhoto
            photo={photo2}
            aspectClass="aspect-[16/10]"
            className="rotate-2"
            compact
          />
        </div>
      </div>

      <div className="relative z-10 -my-1 flex items-center justify-center gap-2">
        <StickerBadge className="-rotate-12 bg-scrapbook-blush text-scrapbook-rose">
          <TulipDoodleIcon className="size-3.5" />
        </StickerBadge>
        <div className="scrapbook-lined-note -rotate-1 rounded-[4px] border border-ink/12 px-4 py-1.5 md:px-5 md:py-2">
          <p className="font-primary text-base leading-snug italic text-ink md:text-lg">
            {page.groupCaption}
          </p>
        </div>
        <StickerBadge className="rotate-12 bg-scrapbook-butter text-ink">
          <StarDoodleIcon className="size-3.5" />
        </StickerBadge>
      </div>

      <div className="relative mx-auto w-[80%]">
        <div
          aria-hidden
          className="scrapbook-kraft-scrap pointer-events-none absolute -right-4 -bottom-1.5 h-10 w-24 rotate-4"
        />
        <WashiTape
          variant="grid"
          className="absolute -top-2 left-1/2 z-20 -translate-x-1/2 rotate-2"
        />
        <PolaroidPhoto
          photo={photo3}
          aspectClass="aspect-[16/10]"
          className="rotate-1"
          compact
        />
      </div>
    </div>
  );
}

function PageFiveUxdx({ page }: { page: ScrapbookPageData }) {
  const [askablePhoto, mercerPhoto1, mercerPhoto2] = page.photos;

  return (
    <div className="relative mt-2.5 flex min-h-0 flex-1 flex-col justify-between gap-2.5 md:mt-3.5">
      {/* Top: Askable booth photo */}
      <div className="relative mx-auto w-[72%]">
        <WashiTape
          variant="peach"
          className="absolute -top-2 left-5 z-20 -rotate-6"
        />
        <StickerBadge className="absolute -top-2 -right-3 z-20 rotate-12 bg-scrapbook-sage text-scrapbook-olive">
          <SmileyIcon className="size-3.5" />
        </StickerBadge>
        <PolaroidPhoto
          photo={askablePhoto}
          aspectClass="aspect-[4/3]"
          className="-rotate-1.5"
          footerNote={askablePhoto.caption}
          compact
        />
      </div>

      {/* Bottom: Two Mercer Labs landscape photos paired with shared caption */}
      <div className="relative flex flex-col gap-2 md:gap-2.5">
        <div
          aria-hidden
          className="scrapbook-kraft-scrap pointer-events-none absolute -top-2 -left-3 h-10 w-20 -rotate-12"
        />
        <div className="grid grid-cols-2 items-start gap-2.5 md:gap-3.5">
          <div className="relative">
            <WashiTape
              variant="blush"
              className="absolute -top-2 left-3 z-20 -rotate-8"
            />
            <PolaroidPhoto
              photo={mercerPhoto1}
              aspectClass="aspect-[4/3]"
              className="-rotate-2"
              compact
            />
          </div>

          {mercerPhoto2 ? (
            <div className="relative pt-1.5">
              <WashiTape
                variant="kraft"
                className="absolute -top-0.5 right-2 z-20 rotate-10"
              />
              <StickerBadge className="absolute -right-2 -bottom-2 z-20 rotate-6 bg-scrapbook-butter text-ink">
                <SparklesIcon className="size-3.5" />
              </StickerBadge>
              <PolaroidPhoto
                photo={mercerPhoto2}
                aspectClass="aspect-[4/3]"
                className="rotate-2"
                compact
              />
            </div>
          ) : null}
        </div>

        {page.groupCaption ? (
          <div className="relative z-10 flex items-center justify-center">
            <div className="scrapbook-lined-note inline-flex -rotate-1 items-center gap-1.5 rounded-[4px] border border-ink/12 px-3 py-1 md:px-4 md:py-1.5">
              <p className="whitespace-pre-line text-center font-primary text-xs leading-snug italic text-ink md:text-sm">
                {page.groupCaption}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
