"use client";

import Link from "next/link";
import type { CareerMilestone } from "@/lib/home/careerTimeline";

type TimelineMilestoneDetailProps = {
  milestone: CareerMilestone;
  onSelectCarePortal: () => void;
};

/**
 * Editorial detail panel for non-CarePortal timeline milestones.
 * Mirrors WorkProjectCard's visual hierarchy (monogram row + 2-column desktop tenure grid
 * + sand-deep topic chips) so switching timeline milestones feels cohesive.
 */
export function TimelineMilestoneDetail({
  milestone,
  onSelectCarePortal,
}: TimelineMilestoneDetailProps) {
  return (
    <article className="timeline-panel-enter flex flex-col">
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-[minmax(0,30rem)_minmax(0,26.5625rem)] lg:justify-between lg:gap-x-8 lg:gap-y-0">
        {/* Row 1: Monogram + Organization / Era label */}
        <div className="flex min-w-0 items-center gap-3 lg:col-span-2 lg:mb-6">
          <span
            aria-hidden
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-control border border-ink/15 bg-sand font-mono text-sm font-medium tracking-wider text-ink"
          >
            {milestone.monogram}
          </span>
          <p className="font-secondary text-lg font-normal leading-normal text-landing-bio">
            {milestone.organization}
          </p>
        </div>

        {/* Left column: Headline, Period, and "How this led to CarePortal" bridge card */}
        <div className="flex flex-col items-start gap-5 lg:col-start-1 lg:self-start">
          <div className="flex w-full flex-col items-start gap-2">
            <h2 className="max-w-[27.125rem] font-primary text-2xl font-normal leading-snug text-ink text-balance">
              {milestone.headline}
            </h2>
            <p className="font-secondary text-base font-normal leading-normal uppercase text-landing-bio">
              {milestone.period}
            </p>
          </div>

          <div className="w-full rounded-card border border-ink/10 bg-sand/70 p-5">
            <p className="font-mono text-label uppercase text-ink-muted">
              {milestone.bridgeLabel}
            </p>
            <p className="mt-2 font-secondary text-sm leading-relaxed text-ink text-pretty">
              {milestone.bridgeToCarePortal}
            </p>
          </div>
        </div>

        {/* Right column: Narrative blurb, highlight chips, and navigation links */}
        <div className="flex min-w-0 flex-col gap-6 lg:col-start-2 lg:self-start">
          <div className="space-y-4 font-secondary text-base font-normal leading-relaxed text-landing-bio text-pretty">
            {milestone.summary.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {milestone.highlights.length > 0 ? (
            <ul className="flex flex-wrap items-center gap-2" aria-label="Highlights">
              {milestone.highlights.map((item) => (
                <li key={item}>
                  <span className="inline-flex items-center justify-center rounded-full bg-sand-deep px-2.5 py-1 font-secondary text-xs font-normal leading-normal text-ink">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
            <button
              type="button"
              onClick={onSelectCarePortal}
              className="inline-flex min-h-11 items-center gap-1.5 font-mono text-sm font-medium lowercase text-link underline decoration-from-font [text-underline-position:from-font] transition-colors duration-200 hover:text-link-hover active:text-slate-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
            >
              <span>view CarePortal case studies</span>
              <span aria-hidden>→</span>
            </button>

            {milestone.storyHref ? (
              <Link
                href={milestone.storyHref}
                className="inline-flex min-h-11 items-center font-mono text-sm font-normal lowercase text-ink-muted underline decoration-from-font [text-underline-position:from-font] transition-colors duration-200 hover:text-ink active:text-slate-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
              >
                {milestone.storyLinkLabel ?? "read my full story"}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
