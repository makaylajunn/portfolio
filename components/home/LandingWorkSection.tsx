"use client";

import { useState } from "react";
import { CareerTimeline } from "@/components/home/CareerTimeline";
import { LandingWorkDivider } from "@/components/home/LandingWorkDivider";
import { TimelineMilestoneDetail } from "@/components/home/TimelineMilestoneDetail";
import { WorkProjectCard } from "@/components/home/WorkProjectCard";
import { CursorIcon } from "@/components/icons/UiIcons";
import {
  CAREER_MILESTONES,
  DEFAULT_MILESTONE_ID,
} from "@/lib/home/careerTimeline";
import { LANDING_WORK_PROJECTS } from "@/lib/home/landing";

export function LandingWorkSection() {
  const [selectedMilestoneId, setSelectedMilestoneId] =
    useState<string>(DEFAULT_MILESTONE_ID);

  const selectedMilestone =
    CAREER_MILESTONES.find((m) => m.id === selectedMilestoneId) ??
    CAREER_MILESTONES.find((m) => m.id === DEFAULT_MILESTONE_ID) ??
    CAREER_MILESTONES[0];

  return (
    <section
      id="work"
      className="home-work-snap bg-oatmeal px-6 md:px-10"
    >
      <div className="home-work-handoff mx-auto w-full max-w-layout-landing pt-14 pb-48 md:pt-8">
        <LandingWorkDivider />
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
            selectedId={selectedMilestone.id}
            onSelect={setSelectedMilestoneId}
          />
        </div>

        <div
          id="timeline-work-panel"
          role="tabpanel"
          aria-labelledby={`timeline-tab-${selectedMilestone.id}`}
          className="reveal mt-10 md:mt-12"
        >
          {selectedMilestone.isCarePortal ? (
            <div key={selectedMilestone.id} className="timeline-panel-enter">
              {LANDING_WORK_PROJECTS.map((project) => (
                <WorkProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <TimelineMilestoneDetail
              key={selectedMilestone.id}
              milestone={selectedMilestone}
              onSelectCarePortal={() =>
                setSelectedMilestoneId(DEFAULT_MILESTONE_ID)
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}