"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { LANDING_HERO } from "@/lib/home/landing";
import { playStickerBounce } from "@/lib/stickerBounce";

const THUMB_WIDTH = 154;
const THUMB_HEIGHT = 79;
const MODAL_IMAGE_WIDTH = 500;

/** Figma “here’s my work” doodle — desktop bio row, right of subtext (node 2655:16890). */
export function HeroSubtextIllustration({
  touchClass = "",
}: {
  touchClass?: string;
}) {
  const { subtextIllustration } = LANDING_HERO;
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stickerRef = useRef<HTMLSpanElement>(null);
  const filterId = `bunny-sticker-diecut-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!subtextIllustration.src) return null;

  const enlargedLabel =
    subtextIllustration.label || "Hero subtext illustration";

  function handleStickerClick() {
    playStickerBounce(stickerRef.current);
  }

  return (
    <>
      <button
        type="button"
        className={`hero-subtext-illustration hero-subtext-illustration__trigger relative shrink-0 border-0 bg-transparent p-0 ${touchClass}`.trim()}
        aria-label="View illustration sticker"
        onClick={() => setOpen(true)}
        data-name="hero-subtext-illustration"
      >
        <Image
          src={subtextIllustration.src}
          alt=""
          width={THUMB_WIDTH}
          height={THUMB_HEIGHT}
          className="pointer-events-none block h-auto w-full max-w-none select-none"
          draggable={false}
          priority
        />
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        aria-labelledby="hero-subtext-illustration-dialog-title"
        className="hero-subtext-illustration-dialog m-auto w-fit max-w-[calc(100vw-3rem)] overflow-visible border-0 bg-transparent p-0 text-ink shadow-none backdrop:bg-ink/30 backdrop:backdrop-blur-md"
      >
        {/* SVG morphological closing filter: builds a solid warm-white vinyl die-cut sticker contour + drop shadow */}
        <svg
          aria-hidden
          width="0"
          height="0"
          className="pointer-events-none absolute size-0 overflow-hidden"
        >
          <defs>
            <filter
              id={filterId}
              x="-25%"
              y="-38%"
              width="150%"
              height="180%"
              colorInterpolationFilters="sRGB"
            >
              <feMorphology
                in="SourceAlpha"
                operator="dilate"
                radius="44"
                result="closedDilate"
              />
              <feMorphology
                in="closedDilate"
                operator="erode"
                radius="30"
                result="closedContour"
              />
              <feGaussianBlur
                in="closedContour"
                stdDeviation="4"
                result="softContour"
              />
              <feComponentTransfer in="softContour" result="crispContour">
                <feFuncA type="linear" slope="24" intercept="-11.5" />
              </feComponentTransfer>
              <feFlood floodColor="#fcfbf9" result="vinylWhite" />
              <feComposite
                in="vinylWhite"
                in2="crispContour"
                operator="in"
                result="stickerBody"
              />
              <feDropShadow
                dx="0"
                dy="14"
                stdDeviation="14"
                floodColor="#403a3a"
                floodOpacity="0.26"
                in="stickerBody"
                result="stickerShadow"
              />
              <feMerge>
                <feMergeNode in="stickerShadow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>

        <div
          className="hero-subtext-illustration-dialog__panel relative flex w-fit flex-col items-end gap-5 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close illustration"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/70 bg-white/85 text-ink shadow-glass backdrop-blur-md transition-[background-color,transform] duration-200 hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <p id="hero-subtext-illustration-dialog-title" className="sr-only">
            {enlargedLabel}
          </p>

          <button
            type="button"
            onClick={handleStickerClick}
            aria-label="Bounce illustration sticker"
            className="hero-sticker-button hero-subtext-illustration-dialog__sticker relative block cursor-pointer rounded-card border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-slate-deep"
          >
            <span
              ref={stickerRef}
              className="hero-sticker-bounce-target hero-subtext-illustration-dialog__media block w-[min(31.25rem,calc(100vw-6rem))]"
            >
              <Image
                src={subtextIllustration.src}
                alt={enlargedLabel}
                width={THUMB_WIDTH}
                height={THUMB_HEIGHT}
                style={{ filter: `url(#${filterId})` }}
                className="pointer-events-none block h-auto w-full select-none object-contain"
                sizes={`${MODAL_IMAGE_WIDTH}px`}
                draggable={false}
              />
            </span>
          </button>
        </div>
      </dialog>
    </>
  );
}