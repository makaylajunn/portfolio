import { LANDING_CONTAINER } from "@/components/case-study/shared";
import { SectionLabel } from "@/components/SectionLabel";
import { WorkProjectCard } from "@/components/home/WorkProjectCard";
import { CursorIcon } from "@/components/icons/UiIcons";
import { LANDING_WORK_PROJECTS } from "@/lib/home/landing";

export function LandingWorkSection() {
  return (
    <section
      id="work"
      className="home-work-snap bg-oatmeal"
    >
      <div className={`${LANDING_CONTAINER} home-work-handoff pt-14 pb-48 md:pt-8`}>
        <div
          className="home-landing-work-divider"
          role="presentation"
          aria-hidden
        />
        <SectionLabel icon={<CursorIcon />} className="home-work-label reveal">
          Work
        </SectionLabel>

        <div className="reveal mt-8 md:mt-10">
          {LANDING_WORK_PROJECTS.map((project) => (
            <WorkProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}