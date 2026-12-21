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
            sizes="(min-width: 768px) 360px, 85vw"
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
        <figcaption className="mt-1.5 px-0.5 text-center font-primary text-xs leading-snug italic text-ink text-pretty">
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
  direction: "down-right" | "up-left" | "down-left";
  className?: string;
}) {
  if (direction === "down-right") {
    return (
      <svg
        viewBox="0 0 42 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={className}
      >
        <path d="M4 5C14 5 26 11 35 25" />
        <path d="M26 23.5L35.5 26L36 16" />
      </svg>
    );
  }
  if (direction === "up-left") {
    return (
      <svg
        viewBox="0 0 42 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={className}
      >
        <path d="M38 27C28 27 16 21 7 7" />
        <path d="M16 8.5L6.5 6L6 16" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 42 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M38 5C28 6 16 12 7 26" />
      <path d="M6.5 16.5L6.5 26.5L16.5 24" />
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
      className="inline-flex size-10 items-center justify-center rounded-full border border-ink/25 bg-white/80 text-ink transition-colors duration-200 group-hover/page:border-ink group-hover/page:bg-sand hover:border-ink hover:bg-sand"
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
      className="inline-flex size-11 items-center justify-center rounded-full border border-ink/25 bg-white/80 text-ink transition-colors duration-200 hover:border-ink hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
    >
      <ChevronIcon direction={direction} className="size-icon-md" />
    </button>
  );
}

/** Top page header: location/event left-aligned, year right-aligned (no page numbers). */
function PageHeader({ location, year }: { location: string; year: string }) {
  return (
    <header className="relative z-10 flex items-baseline justify-between gap-3 border-b border-ink/12 pb-2">
      <h3 className="min-w-0 font-primary text-base leading-tight font-semibold text-ink sm:text-lg">
        {location}
      </h3>
      <span className="shrink-0 font-primary text-sm italic text-ink-muted sm:text-base">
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
  const stackClass =
    side === "left"
      ? "scrapbook-page-stack-left"
      : "scrapbook-page-stack-right";

  const hasFooter = showLeftChevron || showRightChevron || onPrev || onNext;

  return (
    <div
      className={`scrapbook-paper relative flex h-full w-full flex-col p-3 sm:p-4 ${stackClass}`.trim()}
    >
      {/* Center spine crease shadow on the binding edge */}
      {side === "left" ? (
        <div
          aria-hidden
          className="scrapbook-gutter-left pointer-events-none absolute inset-y-0 right-0 z-20 w-9"
        />
      ) : (
        <div
          aria-hidden
          className="scrapbook-gutter-right pointer-events-none absolute inset-y-0 left-0 z-20 w-9"
        />
      )}

      <div className="scrapbook-paper--inner relative flex h-full w-full flex-col overflow-hidden rounded-[8px] px-4 py-3 sm:px-5 sm:py-3.5">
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
   FRONT COVER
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
      className="scrapbook-cover-linen group/cover relative flex h-full w-full cursor-pointer flex-col justify-between p-5 text-oatmeal sm:p-7"
    >
      {/* Subtle book spine ridge on the left */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-3.5 w-px bg-oatmeal/15 sm:left-4.5"
      />

      {/* Stitched decorative inset border */}
      <div className="relative flex h-full w-full flex-col justify-between rounded-[12px] border border-dashed border-sand/30 p-5 sm:p-7">
        {/* Top-right CarePortal logo only (no top-left "memory book" label) */}
        <div className="flex items-center justify-end">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-oatmeal/12 ring-1 ring-sand/25">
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

        {/* Center bookplate title */}
        <div className="relative my-auto flex flex-col items-center text-center">
          <WashiTape variant="peach" className="mb-3 -rotate-3 opacity-85" />
          <div className="w-full max-w-[18rem] rounded-[6px] border border-sand/35 bg-oatmeal/8 px-5 py-6 backdrop-blur-[2px]">
            <p className="font-mono text-label uppercase text-sand">
              2022 – 2025
            </p>
            <h2 className="mt-2.5 font-primary text-3xl leading-[1.15] italic text-oatmeal text-balance sm:text-[2.25rem]">
              {scrapbook.coverTitle}
            </h2>
            <div className="mt-3.5 flex items-center justify-center gap-2 text-scrapbook-butter">
              <SparklesIcon className="size-icon-sm" />
              <HeartDoodleIcon className="size-icon-sm text-scrapbook-blush" />
              <SparklesIcon className="size-icon-sm" />
            </div>
          </div>
        </div>

        {/* Bottom CTA right-aligned with read.svg icon on the left */}
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenClick();
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-sand/40 bg-oatmeal/12 px-4 py-2.5 font-secondary text-[0.8125rem] font-medium whitespace-nowrap lowercase text-oatmeal backdrop-blur-xs transition-colors group-hover/cover:bg-oatmeal/22 hover:bg-oatmeal/22 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oatmeal sm:px-5 sm:text-sm"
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
   BACK COVER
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
      className={`scrapbook-cover-linen relative flex h-full w-full flex-col justify-between p-5 text-oatmeal sm:p-7 ${
        isSpreadRight ? "" : "scrapbook-cover-linen--back"
      }`.trim()}
    >
      {isSpreadRight ? (
        /* Center spine crease shadow when displayed opposite Page 5 on desktop */
        <div
          aria-hidden
          className="scrapbook-gutter-right pointer-events-none absolute inset-y-0 left-0 z-20 w-9"
        />
      ) : (
        /* Subtle spine ridge on the right when displayed standalone on mobile */
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-3.5 w-px bg-oatmeal/15 sm:right-4.5"
        />
      )}

      <div className="relative flex h-full w-full flex-col items-center justify-between rounded-[12px] border border-dashed border-sand/30 p-6 text-center">
        {/* Center restart CTA only (all lowercase, no arrows) */}
        <div className="my-auto flex flex-col items-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRestart();
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-sand/40 bg-oatmeal/12 px-5 py-2.5 font-secondary text-sm font-medium lowercase text-oatmeal backdrop-blur-xs transition-colors hover:bg-oatmeal/22 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oatmeal"
          >
            <RestartIcon className="size-icon-sm shrink-0" />
            <span>{scrapbook.backCoverCtaLabel}</span>
          </button>
        </div>

        {/* Established date at the bottom */}
        <p className="font-mono text-sm tracking-[0.18em] lowercase text-sand">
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
  const founderCallout = photo2.callouts?.[0];
  const ctaCallout = photo2.callouts?.[1];

  return (
    <div className="relative mt-2.5 flex min-h-0 flex-1 flex-col justify-between gap-2">
      {/* Photo 1 with cute scrapbooking elements around it */}
      <div className="relative mx-auto w-[80%] pt-1.5">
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
          aspectClass="aspect-[16/9]"
          className="-rotate-1.5"
          footerNote={page.groupCaption}
          compact
        />
      </div>

      {/* Photo 2 with two hand-drawn arrow callouts */}
      <div className="relative mx-auto flex w-full flex-col items-center pb-0.5">
        {founderCallout ? (
          <div className="relative z-20 mb-1 flex w-full items-end justify-start gap-1 pl-0.5">
            <span className="inline-block rounded-md border border-ink/15 bg-white px-2 py-0.5 font-secondary text-xs font-medium leading-tight text-ink shadow-xs">
              {founderCallout.label}
            </span>
            <CurvedAnnotationArrow
              direction="down-right"
              className="-mb-3 h-7 w-9 shrink-0 text-ink"
            />
          </div>
        ) : null}

        <div className="relative w-[78%]">
          <WashiTape
            variant="grid"
            className="absolute -top-2 right-4 z-20 rotate-6"
          />
          <PolaroidPhoto
            photo={photo2}
            aspectClass="aspect-[16/9]"
            className="rotate-1"
            compact
          />
        </div>

        {ctaCallout ? (
          <div className="relative z-20 mt-1 flex w-full items-start justify-end gap-1 pr-0.5">
            <CurvedAnnotationArrow
              direction="up-left"
              className="-mt-3.5 h-7 w-9 shrink-0 text-careportal-brand"
            />
            <span className="inline-block rounded-md border border-careportal-brand/35 bg-white px-2 py-0.5 font-secondary text-xs font-medium leading-tight text-ink shadow-xs">
              {ctaCallout.label}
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
    <div className="relative mt-3 flex min-h-0 flex-1 flex-col justify-between gap-2.5">
      <div className="relative w-[82%] self-start">
        <WashiTape
          variant="kraft"
          className="absolute -top-2 left-6 z-20 -rotate-6"
        />
        <StickerBadge className="absolute -top-2 -right-3 z-20 rotate-12 bg-scrapbook-butter text-ink">
          <SparklesIcon className="size-3.5" />
        </StickerBadge>
        <PolaroidPhoto
          photo={photo1}
          aspectClass="aspect-[16/10]"
          className="-rotate-2"
          compact
        />
      </div>

      <div className="relative z-10 -my-2 flex items-center justify-center">
        <div className="scrapbook-lined-note relative inline-flex rotate-1 items-center gap-2 rounded-[4px] border border-ink/12 px-3.5 py-2">
          <ThumbtackDoodleIcon className="size-4 shrink-0 text-scrapbook-rose" />
          <p className="font-primary text-sm leading-snug italic text-ink">
            {page.groupCaption}
          </p>
        </div>
      </div>

      <div className="relative w-[82%] self-end">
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
          aspectClass="aspect-[16/10]"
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
    <div className="relative mt-3 flex min-h-0 flex-1 flex-col justify-between gap-2.5">
      <div className="relative mx-auto w-[86%]">
        <WashiTape
          variant="grid"
          className="absolute -top-2 left-1/2 z-20 -translate-x-1/2 -rotate-2"
        />
        <StickerBadge className="absolute -top-2 -left-3 z-20 -rotate-12 bg-scrapbook-blush text-scrapbook-rose">
          <HeartDoodleIcon className="size-3.5" />
        </StickerBadge>
        <PolaroidPhoto
          photo={photo3}
          aspectClass="aspect-[16/9]"
          className="rotate-1"
          footerNote={photo3.caption}
          compact
        />
      </div>

      <div className="relative mx-auto flex w-full flex-col items-center">
        {tomlinCallout ? (
          <div className="relative z-20 mb-1.5 flex w-full items-end justify-end gap-1.5 pr-0.5">
            <CurvedAnnotationArrow
              direction="down-left"
              className="-mb-3 h-7 w-9 shrink-0 text-ink"
            />
            <span className="inline-block w-fit max-w-[11.75rem] rounded-md border border-ink/15 bg-white px-2.5 py-1 text-center font-secondary text-xs font-medium leading-tight text-ink shadow-xs">
              {tomlinCallout.label}
            </span>
          </div>
        ) : null}

        <div className="relative w-[82%]">
          <WashiTape
            variant="blush"
            className="absolute -top-2 left-4 z-20 -rotate-12"
          />
          <StickerBadge className="absolute -right-2.5 -bottom-2 z-20 rotate-12 bg-scrapbook-butter text-ink">
            <StarDoodleIcon className="size-3.5" />
          </StickerBadge>
          <PolaroidPhoto
            photo={photo4}
            aspectClass="aspect-[16/9]"
            className="-rotate-1.5"
            compact
          />
        </div>
      </div>
    </div>
  );
}

function PageFourUxdx({ page }: { page: ScrapbookPageData }) {
  const [photo1, photo2, photo3] = page.photos;

  return (
    <div className="relative mt-3 flex min-h-0 flex-1 flex-col justify-between gap-2">
      <div className="grid grid-cols-2 items-start gap-3">
        <div className="relative">
          <WashiTape
            variant="sage"
            className="absolute -top-2 left-3 z-20 -rotate-8"
          />
          <PolaroidPhoto
            photo={photo1}
            aspectClass="aspect-[4/3]"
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
            aspectClass="aspect-[4/3]"
            className="rotate-2"
            compact
          />
        </div>
      </div>

      <div className="relative z-10 -my-1 flex items-center justify-center gap-2">
        <StickerBadge className="-rotate-12 bg-scrapbook-blush text-scrapbook-rose">
          <TulipDoodleIcon className="size-3.5" />
        </StickerBadge>
        <div className="scrapbook-lined-note -rotate-1 rounded-[4px] border border-ink/12 px-4 py-1.5">
          <p className="font-primary text-base leading-snug italic text-ink">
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
          aspectClass="aspect-[16/9]"
          className="rotate-1"
          compact
        />
      </div>
    </div>
  );
}

function PageFiveUxdx({ page }: { page: ScrapbookPageData }) {
  const [photo2, photo3] = page.photos;

  return (
    <div className="relative mt-3 flex min-h-0 flex-1 flex-col justify-between gap-3">
      <div className="relative mx-auto w-[85%]">
        <WashiTape
          variant="peach"
          className="absolute -top-2 left-5 z-20 -rotate-6"
        />
        <StickerBadge className="absolute -top-2 -right-3 z-20 rotate-12 bg-scrapbook-sage text-scrapbook-olive">
          <SmileyIcon className="size-3.5" />
        </StickerBadge>
        <PolaroidPhoto
          photo={photo2}
          aspectClass="aspect-[16/9]"
          className="-rotate-1.5"
          footerNote={photo2.caption}
          compact
        />
      </div>

      <div className="relative mx-auto w-[85%]">
        <div
          aria-hidden
          className="scrapbook-kraft-scrap pointer-events-none absolute -top-2 -left-4 h-10 w-20 -rotate-12"
        />
        <WashiTape
          variant="blush"
          className="absolute -top-2 right-5 z-20 rotate-8"
        />
        <StickerBadge className="absolute -bottom-2 -left-3 z-20 -rotate-6 bg-scrapbook-butter text-ink">
          <SparklesIcon className="size-3.5" />
        </StickerBadge>
        <PolaroidPhoto
          photo={photo3}
          aspectClass="aspect-[16/9]"
          className="rotate-1.5"
          footerNote={photo3.caption}
          compact
        />
      </div>
    </div>
  );
}
