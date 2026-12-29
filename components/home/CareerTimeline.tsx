"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  CAREER_MILESTONES,
  TIMELINE_AXIS_TICKS,
  isTickInMilestone,
  resolveMilestoneForTick,
  spanToTrackSegment,
  type CareerMilestone,
} from "@/lib/home/careerTimeline";

type CareerTimelineProps = {
  selectedId: string;
  onSelect: (id: string) => void;
};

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
      <path d="M15 18l-6-6 6-6" />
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
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

function ChevronDownIcon({ className = "" }: { className?: string }) {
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
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/**
 * Reverse-chronological interactive career timeline (Now → 2007).
 * - Highlights the selected milestone's exact year duration span(s) on the year ruler.
 * - Both year dots on the ruler and milestone tabs are interactive.
 * - Adapts on mobile with a compact year duration ruler, snap-scrolling milestone strip,
 *   prev/next stepper buttons, and an expandable vertical timeline list.
 */
export function CareerTimeline({
  selectedId,
  onSelect,
}: CareerTimelineProps) {
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const mobileStripRef = useRef<HTMLDivElement | null>(null);
  const mobileTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const desktopTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectedIndex = Math.max(
    0,
    CAREER_MILESTONES.findIndex((m) => m.id === selectedId),
  );
  const selectedMilestone: CareerMilestone =
    CAREER_MILESTONES[selectedIndex] ?? CAREER_MILESTONES[1];

  const activeSegments = selectedMilestone.spans.map(spanToTrackSegment);

  // Keep the active pill centered inside the mobile horizontal strip without shifting vertical scroll.
  useEffect(() => {
    const strip = mobileStripRef.current;
    if (!strip) return;

    const centerActivePill = (instant: boolean) => {
      const activeBtn = mobileTabRefs.current[selectedId];
      if (!activeBtn || strip.clientWidth === 0) return;
      const targetLeft =
        activeBtn.offsetLeft -
        (strip.clientWidth - activeBtn.offsetWidth) / 2;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      strip.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: instant || prefersReduced ? "auto" : "smooth",
      });
    };

    centerActivePill(false);

    if (typeof ResizeObserver === "undefined") return;
    let wasHidden = strip.clientWidth === 0;
    const observer = new ResizeObserver(() => {
      if (wasHidden && strip.clientWidth > 0) {
        wasHidden = false;
        centerActivePill(true);
      } else if (strip.clientWidth === 0) {
        wasHidden = true;
      }
    });
    observer.observe(strip);
    return () => observer.disconnect();
  }, [selectedId]);

  function selectByIndex(nextIndex: number, focusDesktopTab = false) {
    const clamped =
      (nextIndex + CAREER_MILESTONES.length) % CAREER_MILESTONES.length;
    const next = CAREER_MILESTONES[clamped];
    if (!next) return;
    onSelect(next.id);
    if (focusDesktopTab) {
      desktopTabRefs.current[next.id]?.focus();
    }
  }

  function handleTabKeyDown(
    e: KeyboardEvent<HTMLButtonElement>,
    index: number,
    isDesktop: boolean,
  ) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectByIndex(index + 1, isDesktop);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectByIndex(index - 1, isDesktop);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectByIndex(0, isDesktop);
    } else if (e.key === "End") {
      e.preventDefault();
      selectByIndex(CAREER_MILESTONES.length - 1, isDesktop);
    }
  }

  const canGoNewer = selectedIndex > 0;
  const canGoOlder = selectedIndex < CAREER_MILESTONES.length - 1;

  return (
    <div
      className="career-timeline rounded-card border border-ink/10 bg-white/50 p-4 sm:p-6 md:p-7"
      aria-label="Career milestones timeline"
    >
      {/* Top status bar: active tenure duration + chronological prev/next controls */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-0.5">
          <span className="shrink-0 font-mono text-label uppercase text-ink-muted-soft">
            {String(selectedIndex + 1).padStart(2, "0")} /{" "}
            {String(CAREER_MILESTONES.length).padStart(2, "0")}
          </span>
          <span aria-hidden className="hidden text-divider sm:inline">
            ·
          </span>
          <span className="w-full font-mono text-label uppercase text-ink sm:w-auto">
            {selectedMilestone.period}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => selectByIndex(selectedIndex - 1)}
            disabled={!canGoNewer}
            aria-label="Newer milestone"
            className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 bg-oatmeal text-ink transition-colors duration-150 hover:bg-sand disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep md:size-9"
          >
            <ChevronLeftIcon className="size-icon-sm" />
          </button>
          <button
            type="button"
            onClick={() => selectByIndex(selectedIndex + 1)}
            disabled={!canGoOlder}
            aria-label="Older milestone"
            className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 bg-oatmeal text-ink transition-colors duration-150 hover:bg-sand disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep md:size-9"
          >
            <ChevronRightIcon className="size-icon-sm" />
          </button>
        </div>
      </div>

      {/* Reverse-chronological year-by-year ruler (Now → 2007) with active duration highlight */}
      <div className="mt-5 px-2.5 sm:px-3.5">
        <div className="relative h-12">
          {/* Base track */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-3.5 h-1.5 -translate-y-1/2 rounded-full bg-sand-deep"
          />

          {/* Subtle compressed gap hint between 2017 (90%) and 2007 (100%) */}
          <span
            aria-hidden
            style={{ left: "95%" }}
            className="pointer-events-none absolute top-0 -translate-x-1/2 font-mono text-xs leading-none text-ink-muted-soft"
          >
            ···
          </span>

          {/* Highlighted duration span bar(s) for the selected milestone */}
          {activeSegments.map((segment, i) => (
            <div
              key={`${selectedMilestone.id}-span-${i}`}
              aria-hidden
              style={{
                left: `${segment.left}%`,
                width: `${segment.width}%`,
              }}
              className="pointer-events-none absolute top-3.5 h-2 -translate-y-1/2 rounded-full bg-slate-deep transition-[left,width] duration-300 ease-out motion-reduce:transition-none"
            />
          ))}

          {/* Interactive year dots along the track */}
          {TIMELINE_AXIS_TICKS.map((tick) => {
            const covered = isTickInMilestone(tick, selectedMilestone);
            return (
              <button
                key={tick.id}
                type="button"
                onClick={() =>
                  onSelect(resolveMilestoneForTick(tick, selectedId))
                }
                style={{ left: `${tick.percent}%` }}
                aria-label={`Jump to ${tick.label}`}
                aria-pressed={covered}
                className="group absolute top-0 flex -translate-x-1/2 flex-col items-center focus-visible:outline-none"
              >
                <span className="flex size-7 items-center justify-center rounded-full group-focus-visible:outline-2 group-focus-visible:outline-offset-1 group-focus-visible:outline-slate-deep">
                  <span
                    className={`block rounded-full transition-all duration-200 motion-reduce:transition-none ${
                      covered
                        ? "size-3.5 border-2 border-oatmeal bg-slate-deep ring-2 ring-slate-deep/25"
                        : "size-2.5 border-2 border-divider bg-oatmeal group-hover:scale-125 group-hover:border-ink-muted"
                    }`}
                  />
                </span>
                <span
                  className={`mt-1 whitespace-nowrap font-mono text-xs leading-none transition-colors duration-200 ${
                    covered
                      ? "font-medium text-ink"
                      : "text-ink-muted-soft group-hover:text-ink"
                  } ${tick.showOnMobile ? "block" : "hidden md:block"}`}
                >
                  <span className="md:hidden">{tick.shortLabel}</span>
                  <span className="hidden md:inline">{tick.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop / Tablet milestone selector grid (md+) */}
      <div
        role="tablist"
        aria-label="Career milestones"
        className="mt-6 hidden flex-wrap gap-2 md:flex"
      >
        {CAREER_MILESTONES.map((milestone, index) => {
          const isSelected = milestone.id === selectedId;
          return (
            <button
              key={milestone.id}
              ref={(el) => {
                desktopTabRefs.current[milestone.id] = el;
              }}
              id={`timeline-tab-${milestone.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="timeline-work-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onSelect(milestone.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index, true)}
              className={`group flex flex-col items-start rounded-2xl border px-3.5 py-2 text-left transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${
                isSelected
                  ? "border-slate-deep bg-slate-deep text-oatmeal shadow-pill"
                  : "border-ink/15 bg-oatmeal/70 text-ink hover:border-ink/30 hover:bg-sand/80"
              }`}
            >
              <span className="font-secondary text-sm font-medium leading-snug">
                {milestone.shortTitle}
              </span>
              <span
                className={`mt-0.5 font-mono text-label uppercase ${
                  isSelected
                    ? "text-sand-deep"
                    : "text-ink-muted-soft group-hover:text-ink-muted"
                }`}
              >
                {milestone.shortPeriod}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile adaptable controls (< md): snap-scrolling milestone strip + expandable vertical timeline */}
      <div className="mt-5 md:hidden">
        <div
          ref={mobileStripRef}
          role="tablist"
          aria-label="Career milestones"
          className="timeline-mobile-strip -mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-2"
        >
          {CAREER_MILESTONES.map((milestone, index) => {
            const isSelected = milestone.id === selectedId;
            return (
              <button
                key={milestone.id}
                ref={(el) => {
                  mobileTabRefs.current[milestone.id] = el;
                }}
                id={`timeline-mobile-tab-${milestone.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="timeline-work-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onSelect(milestone.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index, false)}
                className={`flex min-h-11 shrink-0 snap-center flex-col items-start rounded-2xl border px-3.5 py-2 text-left transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${
                  isSelected
                    ? "border-slate-deep bg-slate-deep text-oatmeal shadow-pill"
                    : "border-ink/15 bg-oatmeal/80 text-ink"
                }`}
              >
                <span className="whitespace-nowrap font-secondary text-sm font-medium leading-snug">
                  {milestone.shortTitle}
                </span>
                <span
                  className={`mt-0.5 whitespace-nowrap font-mono text-label uppercase ${
                    isSelected ? "text-sand-deep" : "text-ink-muted-soft"
                  }`}
                >
                  {milestone.shortPeriod}
                </span>
              </button>
            );
          })}
        </div>

        {/* Toggle for full vertical chronological overview on mobile */}
        <div className="mt-2 border-t border-ink/10 pt-2">
          <button
            type="button"
            onClick={() => setMobileListOpen((open) => !open)}
            aria-expanded={mobileListOpen}
            aria-controls="mobile-timeline-drawer"
            className="flex min-h-11 w-full items-center justify-between rounded-control px-1 font-mono text-label uppercase text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
          >
            <span>
              {mobileListOpen ? "Hide full timeline" : "View all 9 milestones"}
            </span>
            <ChevronDownIcon
              className={`size-icon-sm transition-transform duration-200 motion-reduce:transition-none ${
                mobileListOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {mobileListOpen ? (
            <ol
              id="mobile-timeline-drawer"
              className="relative mt-2 ml-2.5 space-y-1 border-l-2 border-sand-deep pl-4"
            >
              {CAREER_MILESTONES.map((milestone) => {
                const isSelected = milestone.id === selectedId;
                return (
                  <li key={milestone.id} className="relative">
                    <span
                      aria-hidden
                      className={`absolute top-4 -left-[1.3125rem] size-2.5 rounded-full border-2 ${
                        isSelected
                          ? "border-oatmeal bg-slate-deep ring-2 ring-slate-deep/25"
                          : "border-divider bg-oatmeal"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        onSelect(milestone.id);
                        setMobileListOpen(false);
                      }}
                      aria-current={isSelected ? "true" : undefined}
                      className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-control px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${
                        isSelected
                          ? "bg-slate-deep text-oatmeal"
                          : "bg-transparent text-ink hover:bg-sand/70"
                      }`}
                    >
                      <span className="font-secondary text-sm font-medium">
                        {milestone.shortTitle}
                      </span>
                      <span
                        className={`shrink-0 font-mono text-label uppercase ${
                          isSelected ? "text-sand-deep" : "text-ink-muted-soft"
                        }`}
                      >
                        {milestone.shortPeriod}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          ) : null}
        </div>
      </div>
    </div>
  );
}
