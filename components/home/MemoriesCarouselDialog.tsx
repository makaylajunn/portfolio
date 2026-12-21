"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent } from "react";
import type { MemorySlide } from "@/lib/home/landing";
import { CONTAINER_IMAGE_SIZES } from "@/components/case-study/shared";
import { MediaPlaceholder } from "@/components/home/MediaPlaceholder";

type MemoriesCarouselDialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  slides: readonly MemorySlide[];
  index: number;
  onIndexChange: (index: number) => void;
};

export function MemoriesCarouselDialog({
  open,
  onClose,
  title,
  slides,
  index,
  onIndexChange,
}: MemoriesCarouselDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = slides.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const go = useCallback(
    (delta: number) => {
      onIndexChange((index + delta + count) % count);
    },
    [count, index, onIndexChange],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  const slide = slides[index];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={onKeyDown}
      aria-labelledby="memories-dialog-title"
      aria-describedby="memories-dialog-caption"
      className="m-auto w-[calc(100vw-32px)] max-w-layout-landing overflow-hidden rounded-card bg-oatmeal p-0 text-ink shadow-dialog backdrop:bg-ink/30 backdrop:backdrop-blur-md"
    >
      <div className="relative p-3 md:p-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close memories"
          className="absolute top-5 right-5 z-20 grid size-10 place-items-center rounded-full border border-ink/10 bg-white/80 backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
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

        <p id="memories-dialog-title" className="sr-only">
          {title} — memory {index + 1} of {count}
        </p>

        <MediaPlaceholder
          image={{
            alt: slide.alt,
            label: slide.placeholderLabel,
            ratio: "16/10",
          }}
          className="rounded-image"
          sizes={CONTAINER_IMAGE_SIZES}
        />

        <div className="mt-6 flex flex-col gap-6 px-2 pb-2 md:px-4 md:pb-4">
          <p
            id="memories-dialog-caption"
            className="font-secondary text-base leading-7 text-ink text-pretty md:text-body-lg md:leading-8"
          >
            {slide.caption}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Memory slides"
            >
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show memory ${i + 1}`}
                  onClick={() => onIndexChange(i)}
                  className={`size-3 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${
                    i === index ? "bg-slate-deep" : "bg-ink-muted-soft hover:bg-ink-muted"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous memory"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-ink/15 bg-white px-4 font-secondary text-sm font-medium transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next memory"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-ink/15 bg-white px-4 font-secondary text-sm font-medium transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}