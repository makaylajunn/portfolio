import { WorkExperiencePlaceholder } from "@/components/home/WorkExperiencePlaceholder";
import { WorkProjectCard } from "@/components/home/WorkProjectCard";
import { CursorIcon } from "@/components/icons/UiIcons";
import { SectionLabel } from "@/components/SectionLabel";
import {
  LANDING_EXPERIENCE_PLACEHOLDERS,
  LANDING_WORK_PROJECTS,
} from "@/lib/home/landing";

export function LandingWorkSection() {
  return (
    <section
      id="work"
      className="home-work-snap bg-oatmeal px-6 md:px-10"
    >
      <div className="home-work-handoff mx-auto w-full max-w-layout-landing pt-14 pb-48 md:pt-8">
        {/* Shelved: <LandingWorkDivider /> (components/home/LandingWorkDivider.tsx) — re-import & render here to restore the desktop hand-drawn divider and doodle pen. */}
        {/* Shelved: <CareerTimeline /> & <TimelineMilestoneDetail /> (components/home/CareerTimeline.tsx, components/home/TimelineMilestoneDetail.tsx, lib/home/careerTimeline.ts) — re-import & render below SectionLabel to restore the interactive career timeline on desktop & mobile. */}
        <div className="home-work-label reveal flex min-h-11 items-center">
          <SectionLabel icon={<CursorIcon />}>Work</SectionLabel>
        </div>

        <div className="reveal mt-10 md:mt-12">
          {LANDING_WORK_PROJECTS.map((project) => (
            <WorkProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="reveal mt-16 flex flex-col gap-14 md:mt-24 md:gap-20">
          {LANDING_EXPERIENCE_PLACEHOLDERS.map((experience) => (
            <WorkExperiencePlaceholder
              key={experience.id}
              experience={experience}
            />
          ))}
        </div>
      </div>
    </section>
  );
}