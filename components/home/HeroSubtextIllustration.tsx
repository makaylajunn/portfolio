"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LANDING_HERO } from "@/lib/home/landing";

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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!subtextIllustration.src) return null;

  const enlargedLabel =
    subtextIllustration.label || "Hero subtext illustration";

  return (
    <>
      <button
        type="button"
        className={`hero-subtext-illustration hero-subtext-illustration__trigger relative shrink-0 border-0 bg-transparent p-0 ${touchClass}`.trim()}
        aria-label="View illustration larger"
        onClick={() => setOpen(true)}
        data-name="hero-subtext-illustration"
      >
        <Image
          src={subtextIllustration.src}
          alt=""
          width={THUMB_WIDTH}
          height={THUMB_HEIGHT}
          className="pointer-events-none block h-auto w-full max-w-none"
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
        className="hero-subtext-illustration-dialog m-auto w-fit max-w-[calc(100vw-3rem)] overflow-visible rounded-card border-0 bg-oatmeal p-0 text-ink shadow-dialog backdrop:bg-ink/30 backdrop:backdrop-blur-md"
      >
        <div className="hero-subtext-illustration-dialog__panel relative box-border flex w-fit flex-col gap-4 p-4">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close illustration"
            className="grid size-10 shrink-0 self-end place-items-center rounded-full border border-ink/10 bg-white/80 backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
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
          <div className="px-4 pb-4">
            <div
              className="hero-subtext-illustration-dialog__media relative z-0 w-[min(31.25rem,calc(100vw-7rem))]"
            >
              <Image
                src={subtextIllustration.src}
                alt={enlargedLabel}
                width={THUMB_WIDTH}
                height={THUMB_HEIGHT}
                className="block h-auto w-full object-contain"
                sizes={`${MODAL_IMAGE_WIDTH}px`}
              />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}