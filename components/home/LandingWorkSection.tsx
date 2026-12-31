"use client";

import { useState } from "react";
import { CareerTimeline } from "@/components/home/CareerTimeline";
import { TimelineMilestoneDetail } from "@/components/home/TimelineMilestoneDetail";
import { WorkProjectCard } from "@/components/home/WorkProjectCard";
import { CursorIcon } from "@/components/icons/UiIcons";
import {
  CAREER_MILESTONES,
  DEFAULT_TIMELINE_SEGMENT_ID,
  TIMELINE_SEGMENTS,
  type TimelineSegmentId,
} from "@/lib/home/careerTimeline";
import { LANDING_WORK_PROJECTS } from "@/lib/home/landing";

export function LandingWorkSection() {
  const [selectedSegmentId, setSelectedSegmentId] =
    useState<TimelineSegmentId>(DEFAULT_TIMELINE_SEGMENT_ID);

  const selectedSegment =
    TIMELINE_SEGMENTS.find((s) => s.id === selectedSegmentId) ??
    TIMELINE_SEGMENTS.find((s) => s.id === DEFAULT_TIMELINE_SEGMENT_ID) ??
    TIMELINE_SEGMENTS[1];

  const selectedMilestones = selectedSegment.milestoneIds
    .map((id) => CAREER_MILESTONES.find((m) => m.id === id))
    .filter((m): m is (typeof CAREER_MILESTONES)[number] => Boolean(m));

  return (
    <section
      id="work"
      className="home-work-snap bg-oatmeal px-6 md:px-10"
    >
      <div className="home-work-handoff mx-auto w-full max-w-layout-landing pt-14 pb-48 md:pt-8">
        {/* Shelved: <LandingWorkDivider /> (components/home/LandingWorkDivider.tsx) — re-import & render here to restore the desktop hand-drawn divider and doodle pen. */}
        <div className="home-work-label reveal flex min-h-11 items-center">
          <p className="inline-flex items-center gap-2 font-mono text-base font-normal leading-none uppercase text-landing-bio">
            <span
              aria-hidden
              className="inline-flex size-icon-md shrink-0 items-center justify-center leading-none [&_svg]:block [&_svg]:size-full"
            >
              <CursorIcon />
            </span>
            <span>Work</span>
          </p>
        </div>

        <div className="reveal mt-6 md:mt-8">
          <CareerTimeline
            selectedId={selectedSegment.id}
            onSelect={setSelectedSegmentId}
          />
        </div>

        <div
          id="timeline-work-panel"
          role="tabpanel"
          aria-labelledby={`timeline-tab-${selectedSegment.id}`}
          className="reveal mt-10 md:mt-14"
        >
          {selectedSegment.isCarePortal ? (
            <div key={selectedSegment.id} className="timeline-panel-enter">
              {LANDING_WORK_PROJECTS.map((project) => (
                <WorkProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div
              key={selectedSegment.id}
              className="timeline-panel-enter flex flex-col gap-12 divide-y divide-ink/10 [&>*+*]:pt-12"
            >
              {selectedMilestones.map((milestone) => (
                <TimelineMilestoneDetail
                  key={milestone.id}
                  milestone={milestone}
                  onSelectCarePortal={() =>
                    setSelectedSegmentId(DEFAULT_TIMELINE_SEGMENT_ID)
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}