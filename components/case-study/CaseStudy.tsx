import Image from "next/image";
import Link from "next/link";
import { ContactFooter } from "@/components/ContactFooter";
import { TextLink } from "@/components/TextLink";
import {
  ChapterNav,
  type CaseStudyNavItem,
} from "@/components/case-study/ChapterNav";
import { ImpactMetrics } from "@/components/case-study/ImpactMetrics";
import { CONTAINER_IMAGE_SIZES } from "@/components/case-study/shared";
import type {
  CaseStudyContent,
  ImageSpec,
  RichBlock,
  TextSpan,
} from "@/lib/case-studies/types";

/* ==========================================================================
   HELPERS
   ========================================================================== */

const NAV_ICONS = {
  context: "/images/case-study/nav-context.svg",
  problem: "/images/case-study/nav-problem.svg",
  solution: "/images/case-study/nav-solution.svg",
  impact: "/images/case-study/nav-impact.svg",
  retro: "/images/case-study/nav-retro.svg",
} as const;

function SectionEyebrow({
  iconSrc,
  label,
}: {
  iconSrc: string;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={iconSrc}
        alt=""
        aria-hidden="true"
        width={14}
        height={14}
        className="size-3.5 shrink-0"
      />
      <p className="font-mono text-base font-normal leading-none uppercase text-landing-bio">
        {label}
      </p>
    </div>
  );
}

function CaseStudyDivider() {
  return <hr className="w-full border-0 border-t border-divider" />;
}

function CaseStudyMedia({
  image,
  priority = false,
}: {
  image: ImageSpec;
  priority?: boolean;
}) {
  return (
    <div className="relative h-[240px] w-full overflow-hidden rounded-[0.625rem] bg-placeholder sm:h-[340px] md:h-[450px]">
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={CONTAINER_IMAGE_SIZES}
          className={
            image.fit === "contain"
              ? "object-contain p-4 md:p-6"
              : "object-cover"
          }
        />
      ) : (
        <div
          role="img"
          aria-label={image.alt}
          className="flex size-full items-center justify-center p-6 text-center"
        >
          <span className="font-mono text-label uppercase text-ink-muted-soft">
            {image.label}
          </span>
        </div>
      )}
    </div>
  );
}

function InlineSpans({ spans }: { spans: TextSpan[] }) {
  return (
    <>
      {spans.map((span, i) => {
        if (span.href) {
          const isExternal = span.href.startsWith("http");
          if (isExternal) {
            return (
              <a
                key={i}
                href={span.href}
                target="_blank"
                rel="noreferrer"
                className="text-link underline decoration-from-font [text-underline-position:from-font] transition-colors duration-200 hover:text-link-hover active:text-slate-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
              >
                {span.text}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            );
          }
          return (
            <Link
              key={i}
              href={span.href}
              className="text-link underline decoration-from-font [text-underline-position:from-font] transition-colors duration-200 hover:text-link-hover active:text-slate-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep"
            >
              {span.text}
            </Link>
          );
        }
        if (span.bold && span.italic) {
          return (
            <strong key={i} className="font-bold italic">
              {span.text}
            </strong>
          );
        }
        if (span.bold) {
          return (
            <strong key={i} className="font-bold">
              {span.text}
            </strong>
          );
        }
        if (span.italic) {
          return (
            <em key={i} className="italic">
              {span.text}
            </em>
          );
        }
        return <span key={i}>{span.text}</span>;
      })}
    </>
  );
}

function RichBlocks({ blocks }: { blocks: RichBlock[] }) {
  return (
    <div className="w-full space-y-4 font-secondary text-base font-normal leading-relaxed text-ink text-pretty">
      {blocks.map((block, i) => {
        if (block.type === "bullets") {
          return (
            <ul key={i} className="list-disc space-y-2 pl-6">
              {block.items.map((item, j) => (
                <li key={j}>
                  <InlineSpans spans={item} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className={block.bold ? "font-bold" : undefined}>
            <InlineSpans spans={block.spans} />
          </p>
        );
      })}
    </div>
  );
}

/* ==========================================================================
   MAIN CASE STUDY PAGE (Figma node 2734:50)
   ========================================================================== */

export function CaseStudy({
  content,
  next,
}: {
  content: CaseStudyContent;
  next?: CaseStudyContent;
}) {
  const problemLabel = content.problem.eyebrow ?? "PROBLEM";

  const navItems: CaseStudyNavItem[] = [
    { id: "context", label: "CONTEXT", iconSrc: NAV_ICONS.context },
    { id: "problem", label: problemLabel, iconSrc: NAV_ICONS.problem },
    { id: "solution", label: "SOLUTION", iconSrc: NAV_ICONS.solution },
    { id: "impact", label: "IMPACT", iconSrc: NAV_ICONS.impact },
    { id: "retro", label: "RETRO", iconSrc: NAV_ICONS.retro },
  ];

  return (
    <main id="top" className="page-enter bg-oatmeal text-ink">
      <div className="mx-auto w-full px-6 pt-28 pb-24 sm:px-6 md:px-10 md:pt-36 md:pb-32 lg:max-w-[76rem] 2xl:max-w-none 2xl:px-10">
        {/* Mobile & tablet sticky section nav */}
        <ChapterNav items={navItems} variant="mobile" />

        {/* Desktop layout: left sticky nav + 1000px centered main column */}
        <div className="lg:grid lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:gap-10 2xl:grid-cols-[minmax(0,1fr)_minmax(0,62.5rem)_minmax(0,1fr)] 2xl:gap-0">
          {/* Left sticky rail */}
          <div className="2xl:flex 2xl:justify-end 2xl:pr-20">
            <ChapterNav items={navItems} variant="desktop" />
          </div>

          {/* Main 1000px case study article */}
          <article className="mx-auto flex w-full max-w-layout-landing min-w-0 flex-col gap-9">
            {/* ==================== 01 · CONTEXT ==================== */}
            <section
              id="context"
              aria-labelledby="case-study-title"
              className="flex scroll-mt-28 flex-col gap-9"
            >
              <SectionEyebrow iconSrc={NAV_ICONS.context} label="CONTEXT" />

              <div className="flex flex-col gap-12">
                {/* Hero title + visual + metadata */}
                <div className="flex flex-col gap-6">
                  <h1
                    id="case-study-title"
                    className="font-primary text-2xl font-medium leading-snug text-ink text-balance"
                  >
                    {content.title}
                  </h1>

                  <CaseStudyMedia
                    image={content.context.heroMedia}
                    priority
                  />

                  {/* Metadata block */}
                  <div className="flex flex-col gap-9 pt-1">
                    {/* Context row */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6">
                      <p className="w-[82px] shrink-0 font-secondary text-base font-normal uppercase text-landing-bio">
                        Context
                      </p>
                      <p className="min-w-0 flex-1 font-secondary text-base font-normal leading-relaxed text-ink text-pretty">
                        {content.context.description}
                      </p>
                    </div>

                    {/* Two-column metadata grid */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
                      {/* Left metadata column: Duration, Role, Links */}
                      <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-6">
                          <p className="w-[82px] shrink-0 font-secondary text-base font-normal uppercase text-landing-bio">
                            Duration
                          </p>
                          <div className="min-w-0 flex-1 font-secondary text-base leading-relaxed text-ink">
                            <p>
                              <span>{content.context.duration.range}</span>
                              {content.context.duration.detail ? (
                                <span className="italic text-landing-bio">
                                  {" "}
                                  {content.context.duration.detail}
                                </span>
                              ) : null}
                            </p>
                            {content.context.duration.milestones ? (
                              <p className="mt-1 text-sm text-landing-bio">
                                {content.context.duration.milestones}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-6">
                          <p className="w-[82px] shrink-0 font-secondary text-base font-normal uppercase text-landing-bio">
                            Role
                          </p>
                          <div className="min-w-0 flex-1 font-secondary text-base leading-relaxed text-ink">
                            {content.context.roles.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                            {content.context.roleSummary ? (
                              <p className="mt-1.5 text-sm leading-relaxed text-landing-bio text-pretty">
                                {content.context.roleSummary}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        {content.context.links?.length ? (
                          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-6">
                            <p className="w-[82px] shrink-0 font-secondary text-base font-normal uppercase text-landing-bio">
                              Links
                            </p>
                            <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
                              {content.context.links.map((link) => (
                                <TextLink
                                  key={link.href}
                                  href={link.href}
                                  weight="medium"
                                  compact
                                >
                                  {link.label}
                                </TextLink>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>

                      {/* Right metadata column: Team, Tools */}
                      <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-6">
                          <p className="w-[55px] shrink-0 font-secondary text-base font-normal uppercase text-landing-bio">
                            Team
                          </p>
                          <div className="min-w-0 flex-1 font-secondary text-base leading-relaxed text-ink">
                            {content.context.team.map((member) => (
                              <p key={member}>{member}</p>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-6">
                          <p className="w-[55px] shrink-0 font-secondary text-base font-normal uppercase text-landing-bio">
                            Tools
                          </p>
                          <p className="min-w-0 flex-1 font-secondary text-base leading-relaxed text-ink">
                            {content.context.tools}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Optional Scope block (e.g. "22 features across three core initiatives") */}
                {content.context.scope ? (
                  <div className="flex flex-col gap-6">
                    <h2 className="font-primary text-lg font-medium leading-snug text-ink">
                      {content.context.scope.heading}
                    </h2>

                    {content.context.scope.media ? (
                      <CaseStudyMedia image={content.context.scope.media} />
                    ) : null}

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                      {content.context.scope.groups.map((group) => (
                        <div
                          key={group.title}
                          className="flex flex-col gap-4 rounded-[0.625rem] border border-divider p-4"
                        >
                          <h3 className="font-secondary text-base font-medium leading-snug text-ink">
                            {group.title}{" "}
                            <span className="font-normal text-landing-bio">
                              ({group.count})
                            </span>
                          </h3>
                          <ul className="space-y-0.5 font-secondary text-base font-normal leading-relaxed text-landing-bio">
                            {group.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {content.context.scope.footnote ? (
                      <p className="font-secondary text-xs italic leading-relaxed text-landing-bio">
                        {content.context.scope.footnote}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </section>

            <CaseStudyDivider />

            {/* ==================== 02 · PROBLEM / OPPORTUNITY ==================== */}
            <section
              id="problem"
              aria-labelledby="problem-heading"
              className="flex scroll-mt-28 flex-col gap-9"
            >
              <SectionEyebrow
                iconSrc={NAV_ICONS.problem}
                label={problemLabel}
              />

              <div className="flex flex-col gap-9">
                <h2
                  id="problem-heading"
                  className="font-primary text-lg font-medium leading-snug text-ink text-balance"
                >
                  {content.problem.heading}
                </h2>

                <CaseStudyMedia image={content.problem.media} />

                <RichBlocks blocks={content.problem.blocks} />
              </div>
            </section>

            <CaseStudyDivider />

            {/* ==================== 03 · SOLUTION ==================== */}
            <section
              id="solution"
              aria-label="Solution"
              className="flex scroll-mt-28 flex-col gap-9"
            >
              <SectionEyebrow iconSrc={NAV_ICONS.solution} label="SOLUTION" />

              <div className="flex flex-col gap-14">
                {content.solution.subsections.map((sub) => (
                  <div key={sub.category} className="flex flex-col gap-9">
                    <div className="flex flex-col gap-2">
                      <p className="font-secondary text-base font-normal uppercase text-landing-bio">
                        {sub.category}
                      </p>
                      <h2 className="font-primary text-lg font-medium leading-snug text-ink text-balance">
                        {sub.heading}
                      </h2>
                    </div>

                    <CaseStudyMedia image={sub.media} />

                    <RichBlocks blocks={sub.blocks} />
                  </div>
                ))}

                {content.solution.foundationNote ? (
                  <aside className="rounded-[0.625rem] border border-divider bg-white/50 p-5">
                    <p className="font-secondary text-base leading-relaxed text-ink text-pretty">
                      <strong className="font-bold">
                        {content.solution.foundationNote.label}:
                      </strong>{" "}
                      <InlineSpans
                        spans={content.solution.foundationNote.spans}
                      />
                    </p>
                  </aside>
                ) : null}
              </div>
            </section>

            <CaseStudyDivider />

            {/* ==================== 04 · IMPACT ==================== */}
            <section
              id="impact"
              aria-labelledby="impact-heading"
              className="flex scroll-mt-28 flex-col gap-9"
            >
              <SectionEyebrow iconSrc={NAV_ICONS.impact} label="IMPACT" />

              <div className="flex flex-col gap-6">
                <h2
                  id="impact-heading"
                  className="font-primary text-lg font-medium leading-snug text-ink text-balance"
                >
                  {content.impact.heading}
                </h2>

                <ImpactMetrics stats={content.impact.stats} />

                <div className="pt-3">
                  <RichBlocks blocks={content.impact.blocks} />
                </div>
              </div>
            </section>

            <CaseStudyDivider />

            {/* ==================== 05 · RETRO ==================== */}
            <section
              id="retro"
              aria-labelledby="retro-heading"
              className="flex scroll-mt-28 flex-col gap-9"
            >
              <SectionEyebrow iconSrc={NAV_ICONS.retro} label="RETRO" />

              <div className="flex flex-col gap-9">
                <h2
                  id="retro-heading"
                  className="font-primary text-lg font-medium leading-snug text-ink text-balance"
                >
                  {content.retro.heading}
                </h2>

                {/* Key takeaways */}
                <ul className="space-y-4 font-secondary text-base leading-relaxed text-ink text-pretty">
                  {content.retro.takeaways.map((item) => (
                    <li
                      key={item.title}
                      className="rounded-[0.625rem] border border-divider bg-white/40 p-5"
                    >
                      <strong className="font-bold text-ink">
                        {item.title}
                      </strong>{" "}
                      <span className="text-ink-muted">{item.body}</span>
                    </li>
                  ))}
                </ul>

                {/* Metrics I'd track next */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6">
                  <p className="shrink-0 font-secondary text-base font-normal uppercase text-landing-bio sm:w-[160px]">
                    Metrics next
                  </p>
                  <p className="min-w-0 flex-1 font-secondary text-base leading-relaxed text-ink text-pretty">
                    {content.retro.nextMetrics}
                  </p>
                </div>

                {/* In Their Words */}
                {content.retro.quotes.length ? (
                  <div className="flex flex-col gap-4">
                    <h3 className="font-secondary text-base font-normal uppercase text-landing-bio">
                      In Their Words
                    </h3>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {content.retro.quotes.map((quote) => (
                        <figure
                          key={quote.text}
                          className="flex flex-col justify-between gap-4 rounded-[0.625rem] border border-divider bg-white/50 p-5"
                        >
                          <blockquote className="font-primary text-base italic leading-relaxed text-ink text-pretty">
                            “{quote.text}”
                          </blockquote>
                          <figcaption className="font-mono text-label uppercase text-landing-bio">
                            — {quote.attribution}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </section>

            {/* ==================== NEXT CASE STUDY ==================== */}
            {next ? (
              <>
                <CaseStudyDivider />
                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-end">
                  <div className="flex flex-col gap-2">
                    <p className="font-mono text-label uppercase text-landing-bio">
                      Next case study
                    </p>
                    <Link
                      href={`/work/${next.slug}`}
                      className="font-primary text-xl font-medium leading-snug text-ink transition-colors duration-200 hover:text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep"
                    >
                      {next.title}
                    </Link>
                  </div>
                  <TextLink
                    href={`/work/${next.slug}`}
                    weight="medium"
                    compact
                    className="shrink-0"
                  >
                    Read next
                  </TextLink>
                </div>
              </>
            ) : null}
          </article>

          {/* Right spacer column on 2xl to keep 1000px content dead-center */}
          <div aria-hidden className="hidden 2xl:block" />
        </div>
      </div>

      <ContactFooter />
    </main>
  );
}
