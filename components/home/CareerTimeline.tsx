"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  TIMELINE_SEGMENTS,
  type TimelineSegment,
  type TimelineSegmentId,
} from "@/lib/home/careerTimeline";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type CareerTimelineProps = {
  selectedId: TimelineSegmentId;
  onSelect: (id: TimelineSegmentId) => void;
};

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

function StatusDot({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={`size-[0.6875rem] shrink-0 rounded-full transition-[background-color,box-shadow,transform] duration-300 ease-out motion-reduce:transition-none ${
        active
          ? "bg-timeline-active shadow-[0_0_10px_rgba(41,197,246,0.75)] scale-105"
          : "bg-placeholder group-hover:bg-ink-muted-soft/55"
      }`}
    />
  );
}

/**
 * Interactive career timeline — Figma 2761:721.
 * - Desktop (md+): frosted-glass rounded pill bar matching SiteNav with a smooth
 *   sliding glass pill indicator and glowing cyan status dot for the active segment.
 * - Mobile (<md): frosted-glass rounded-pill dropdown defaulting to 2022.
 */
export function CareerTimeline({
  selectedId,
  onSelect,
}: CareerTimelineProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const indicatorGlassRef = useRef<HTMLSpanElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  function updateIndicatorGlassPointer(
    el: HTMLElement,
    clientX: number,
    clientY: number,
  ) {
    const glass = indicatorGlassRef.current;
    if (!glass) return;
    const r = el.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 100;
    const y = ((clientY - r.top) / r.height) * 100;
    glass.style.setProperty("--glass-x", String(x));
    glass.style.setProperty("--glass-y", String(y));
  }

  function resetIndicatorGlassPointer() {
    const glass = indicatorGlassRef.current;
    if (!glass) return;
    glass.style.setProperty("--glass-x", "50");
    glass.style.setProperty("--glass-y", "50");
  }

  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 0, width: 0, ready: false });

  const selectedIndex = Math.max(
    0,
    TIMELINE_SEGMENTS.findIndex((segment) => segment.id === selectedId),
  );
  const selectedSegment: TimelineSegment =
    TIMELINE_SEGMENTS[selectedIndex] ?? TIMELINE_SEGMENTS[1];

  const syncIndicator = useCallback(() => {
    const track = trackRef.current;
    const activeTab = tabRefs.current[selectedId];
    if (!track || !activeTab || track.clientWidth === 0) return;

    setIndicator({
      left: activeTab.offsetLeft,
      width: activeTab.offsetWidth,
      ready: true,
    });
  }, [selectedId]);

  useIsomorphicLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      syncIndicator();
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [syncIndicator]);

  // Close mobile dropdown on outside click or Escape.
  useEffect(() => {
    if (!dropdownOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [dropdownOpen]);

  function selectByIndex(nextIndex: number) {
    const wrapped =
      (nextIndex + TIMELINE_SEGMENTS.length) % TIMELINE_SEGMENTS.length;
    const next = TIMELINE_SEGMENTS[wrapped];
    if (!next) return;
    onSelect(next.id);
    tabRefs.current[next.id]?.focus();
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectByIndex(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectByIndex(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectByIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectByIndex(TIMELINE_SEGMENTS.length - 1);
    }
  }

  return (
    <div className="career-timeline" aria-label="Career milestones timeline">
      {/* Desktop (md+): frosted-glass rounded pill bar matching SiteNav */}
      <div className="hidden md:block">
        <div className="rounded-full border border-white/70 bg-white/40 p-1.5 shadow-glass backdrop-blur-xl backdrop-saturate-150">
          <div
            ref={trackRef}
            role="tablist"
            aria-label="Career timeline"
            className="relative flex w-full items-center justify-between"
          >
            {/* Sliding liquid-glass active pill matching Contact section CTAs */}
            <span
              aria-hidden
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
                opacity: indicator.ready ? 1 : 0,
              }}
              className="pointer-events-none absolute top-0 bottom-0 left-0 transition-[transform,width,opacity] duration-300 ease-out motion-reduce:transition-none"
            >
              <span
                ref={indicatorGlassRef}
                className="contact-cta--glass contact-cta--glass-active block size-full rounded-full border border-white/70 bg-white/40 shadow-glass backdrop-blur-xl backdrop-saturate-150"
              />
            </span>

            {TIMELINE_SEGMENTS.map((segment, index) => {
              const isSelected = segment.id === selectedSegment.id;
              return (
                <button
                  key={segment.id}
                  ref={(el) => {
                    tabRefs.current[segment.id] = el;
                  }}
                  id={`timeline-tab-${segment.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="timeline-work-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelect(segment.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  onPointerEnter={
                    isSelected
                      ? (e) =>
                          updateIndicatorGlassPointer(
                            e.currentTarget,
                            e.clientX,
                            e.clientY,
                          )
                      : undefined
                  }
                  onPointerMove={
                    isSelected
                      ? (e) => {
                          if (e.pointerType === "touch") return;
                          updateIndicatorGlassPointer(
                            e.currentTarget,
                            e.clientX,
                            e.clientY,
                          );
                        }
                      : undefined
                  }
                  onPointerLeave={
                    isSelected ? resetIndicatorGlassPointer : undefined
                  }
                  className={`group relative z-1 inline-flex h-11 cursor-pointer items-center justify-center gap-3 rounded-full px-5 font-primary text-base font-medium leading-none whitespace-nowrap transition-[background-color,color] duration-200 lg:gap-4 lg:px-9 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${
                    isSelected
                      ? "text-ink"
                      : "text-landing-bio hover:bg-white/35 hover:text-ink"
                  }`}
                >
                  <StatusDot active={isSelected} />
                  <span>{segment.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile (<md): frosted-glass rounded-pill dropdown matching SiteNav (default: 2022) */}
      <div ref={dropdownRef} className="relative md:hidden">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setDropdownOpen((open) => !open)}
          aria-expanded={dropdownOpen}
          aria-haspopup="listbox"
          aria-controls="mobile-timeline-listbox"
          className="contact-cta--glass flex h-14 w-full cursor-pointer items-center justify-between rounded-full border border-white/70 bg-white/40 px-5 shadow-glass backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
        >
          <span className="relative z-1 inline-flex items-center gap-3.5 font-primary text-base font-medium leading-none text-ink">
            <StatusDot active />
            <span>{selectedSegment.label}</span>
          </span>
          <ChevronDownIcon
            className={`relative z-1 size-icon-md text-ink-muted transition-transform duration-200 motion-reduce:transition-none ${
              dropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {dropdownOpen ? (
          <ul
            id="mobile-timeline-listbox"
            role="listbox"
            aria-label="Career timeline"
            className="mt-2 flex flex-col gap-1 rounded-card border border-white/70 bg-white/55 p-2 shadow-glass backdrop-blur-xl backdrop-saturate-150"
          >
            {TIMELINE_SEGMENTS.map((segment) => {
              const isSelected = segment.id === selectedSegment.id;
              return (
                <li key={segment.id} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelect(segment.id);
                      setDropdownOpen(false);
                      triggerRef.current?.focus();
                    }}
                    className={`group flex min-h-11 w-full cursor-pointer items-center gap-3.5 rounded-full px-4 py-2.5 text-left font-primary text-base font-medium leading-none text-ink transition-[background-color,border-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${
                      isSelected
                        ? "contact-cta--glass contact-cta--glass-active border border-white/70 bg-white/40 shadow-glass backdrop-blur-xl backdrop-saturate-150"
                        : "border border-transparent hover:border-white/50 hover:bg-white/40"
                    }`}
                  >
                    <span className="relative z-1 inline-flex items-center gap-3.5">
                      <StatusDot active={isSelected} />
                      <span>{segment.label}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
