import { CONTAINER } from "@/components/case-study/shared";
import { SectionLabel } from "@/components/SectionLabel";
import { WorkProjectCard } from "@/components/home/WorkProjectCard";
import { CursorIcon } from "@/components/icons/UiIcons";
import { LANDING_WORK_PROJECTS } from "@/lib/home/landing";

export function LandingWorkSection() {
  return (
    <section
      id="work"
      className="home-work-snap border-t border-ink/10 bg-oatmeal scroll-mt-24"
    >
      <div className={`${CONTAINER} pt-10 pb-48 md:pt-14`}>
        <SectionLabel icon={<CursorIcon />} className="reveal">
          Work
        </SectionLabel>

        <div className="reveal mt-10 md:mt-12">
          {LANDING_WORK_PROJECTS.map((project) => (
            <WorkProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}