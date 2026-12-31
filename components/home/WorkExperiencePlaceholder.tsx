import type { LandingExperiencePlaceholder } from "@/lib/home/landing";

type WorkExperiencePlaceholderProps = {
  experience: LandingExperiencePlaceholder;
};

/**
 * Placeholder section for upcoming work experience chapters underneath CarePortal.
 * Mirrors WorkProjectCard's two-column rhythm and surface tokens so real content
 * can drop straight in later.
 */
export function WorkExperiencePlaceholder({
  experience,
}: WorkExperiencePlaceholderProps) {
  return (
    <article
      id={`experience-${experience.id}`}
      data-placeholder="true"
      className="work-experience-placeholder flex flex-col border-t border-ink/10 pt-14 md:pt-20"
    >
      <div className="flex flex-col gap-6">
        {/* Row 1: Placeholder monogram + Organization + status badge */}
        <div className="flex min-w-0 flex-wrap items-center gap-4">
          <span
            aria-hidden
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-control border border-dashed border-ink/20 bg-sand/70 font-mono text-sm font-medium tracking-wider text-ink-muted"
          >
            {experience.monogram}
          </span>
          <div className="flex min-w-0 flex-col items-start leading-normal">
            <p className="font-secondary text-lg font-normal leading-snug text-ink">
              {experience.organization}
            </p>
            <p className="font-secondary text-xs font-normal leading-snug text-ink-muted">
              {experience.role}
            </p>
          </div>
          <span className="ml-auto inline-flex items-center rounded-full bg-sand-deep px-2.5 py-1 font-mono text-label uppercase text-ink-muted">
            Coming soon
          </span>
        </div>

        {/* Row 2: Two-column desktop layout matching WorkProjectCard */}
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-[minmax(0,22.5rem)_minmax(0,31.25rem)] lg:items-start lg:justify-between lg:gap-x-8">
          <div className="flex w-full flex-col items-start gap-2">
            <h2 className="max-w-[21.25rem] font-primary text-2xl font-normal leading-[1.3] text-ink text-balance">
              {experience.title}
            </h2>
            <p className="font-secondary text-lg font-normal leading-normal uppercase text-landing-bio">
              {experience.period}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-card border border-dashed border-ink/20 bg-white/40 p-6 backdrop-blur-xl backdrop-saturate-150">
            <div aria-hidden className="dots pointer-events-none absolute inset-0 opacity-45" />
            <div className="relative z-1 flex flex-col gap-2">
              <p className="font-mono text-label uppercase text-ink-muted">
                Work chapter · placeholder
              </p>
              <p className="font-secondary text-base font-normal leading-relaxed text-ink-muted text-pretty">
                {experience.placeholderNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
