import { LANDING_CONTAINER } from "@/components/case-study/shared";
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

        <div className="reveal mt-10 md:mt-12">
          {LANDING_WORK_PROJECTS.map((project) => (
            <WorkProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}