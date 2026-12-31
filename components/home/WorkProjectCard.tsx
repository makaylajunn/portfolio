"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { CarePortalMark } from "@/components/home/CarePortalMark";
import { MemoriesScrapbookDialog } from "@/components/home/MemoriesScrapbookDialog";
import { MemoriesIcon } from "@/components/icons/UiIcons";
import { TextLink } from "@/components/TextLink";
import type {
  CaseStudySnapshot,
  LandingWorkProject,
  TextSegment,
} from "@/lib/home/landing";

function CompanyMark({
  company,
  logoSrc,
}: {
  company: string;
  logoSrc?: string;
}) {
  if (company === "CarePortal") {
    return <CarePortalMark logoSrc={logoSrc} />;
  }
  return (
    <span
      className="inline-flex size-12 shrink-0 items-center justify-center rounded-control bg-slate-deep font-secondary text-sm font-bold text-white"
      aria-hidden
    >
      {company.slice(0, 2).toUpperCase()}
    </span>
  );
}

function setCtaPointer(el: HTMLElement, clientX: number, clientY: number) {
  const r = el.getBoundingClientRect();
  const x = ((clientX - r.left) / r.width) * 100;
  const y = ((clientY - r.top) / r.height) * 100;
  el.style.setProperty("--cta-x", String(x));
  el.style.setProperty("--cta-y", String(y));
}

function ctaScenePointerHandlers() {
  return {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      setCtaPointer(e.currentTarget, e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      setCtaPointer(e.currentTarget, e.clientX, e.clientY);
    },
    onPointerLeave: (e: PointerEvent<HTMLElement>) => {
      e.currentTarget.style.setProperty("--cta-x", "50");
      e.currentTarget.style.setProperty("--cta-y", "50");
    },
  };
}

function TopicChips({ topics }: { topics: readonly string[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      {topics.map((topic) => (
        <li key={topic}>
          <span className="work-project-card__scope-chip inline-flex items-center justify-center rounded-full bg-sand-deep px-2.5 py-1 font-secondary text-xs font-normal leading-normal text-ink">
            {topic}
          </span>
        </li>
      ))}
    </ul>
  );
}

function setGlassPointer(el: HTMLElement, clientX: number, clientY: number) {
  const r = el.getBoundingClientRect();
  const x = ((clientX - r.left) / r.width) * 100;
  const y = ((clientY - r.top) / r.height) * 100;
  el.style.setProperty("--glass-x", String(x));
  el.style.setProperty("--glass-y", String(y));
}

function glassCardPointerHandlers() {
  return {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      setGlassPointer(e.currentTarget, e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      setGlassPointer(e.currentTarget, e.clientX, e.clientY);
    },
    onPointerLeave: (e: PointerEvent<HTMLElement>) => {
      e.currentTarget.style.setProperty("--glass-x", "50");
      e.currentTarget.style.setProperty("--glass-y", "50");
    },
  };
}

/**
 * Case-study snapshot card — Figma 2691:916 (2x2 grid on md+, 300px media height).
 * Uses the sculpted frosted-glass bevel surface matching the `view my memories` CTA
 * (`border-white/85 bg-white/40 backdrop-blur-xl backdrop-saturate-150` +
 * `--nav-pill-bevel-shadow` via `.work-case-card`). On hover/focus, published cards
 * catch colorless liquid-glass specular rim highlights and sheen with no color tint.
 */
function CaseStudySnapshotCard({
  snapshot,
}: {
  snapshot: CaseStudySnapshot;
}) {
  const glassPointer = glassCardPointerHandlers();
  const paragraphs = Array.isArray(snapshot.subtext)
    ? snapshot.subtext
    : [snapshot.subtext];

  const inner = (
    <>
      <div className="work-project-card__media relative z-1 aspect-[16/10] w-full shrink-0 overflow-hidden rounded-image bg-placeholder md:aspect-auto md:h-[18.75rem]">
        {snapshot.media.src ? (
          <Image
            src={snapshot.media.src}
            alt={snapshot.media.alt}
            fill
            sizes="(min-width: 768px) 30rem, 100vw"
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
          />
        ) : (
          <div
            role="img"
            aria-label={snapshot.media.alt}
            className="size-full bg-placeholder"
          />
        )}
      </div>

      <div className="work-project-card__outcome relative z-1 flex w-full min-w-0 flex-1 flex-col items-start gap-4">
        <h3 className="work-project-card__outcome-headline w-full font-primary text-lg font-medium leading-snug text-ink">
          {snapshot.title}
        </h3>
        <div className="w-full flex-1 space-y-4 font-secondary text-base font-normal leading-normal text-landing-bio text-pretty transition-colors duration-300 group-hover:text-ink-muted group-focus-visible:text-ink-muted touch:group-active:text-ink-muted">
          {paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
        <TopicChips topics={snapshot.topics} />
      </div>
    </>
  );

  const cardBase =
    "work-case-card flex h-full w-full min-w-0 flex-col gap-4 rounded-card border border-white/85 bg-white/40 p-4 text-left backdrop-blur-xl backdrop-saturate-150";

  if (snapshot.href) {
    return (
      <Link
        href={snapshot.href}
        {...glassPointer}
        className={`${cardBase} work-case-card--glass group transition-[background-color,border-color,box-shadow,translate] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep motion-safe:hover:-translate-y-0.5`}
      >
        {inner}
      </Link>
    );
  }

  return (
    <div
      className={cardBase}
      data-placeholder={snapshot.placeholder ? "true" : undefined}
    >
      {inner}
    </div>
  );
}

function renderTextSegments(segments: readonly TextSegment[]) {
  return segments.map((seg, i) => {
    const weightClass = seg.strong
      ? "font-bold"
      : seg.semibold
        ? "font-semibold"
        : "";
    const emphasisClass = `${weightClass} ${seg.italic ? "italic" : ""}`.trim();

    if (seg.href) {
      return (
        <a
          key={i}
          href={seg.href}
          target="_blank"
          rel="noreferrer"
          className={`underline decoration-from-font [text-underline-position:from-font] transition-colors duration-200 hover:text-link active:text-slate-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${emphasisClass}`.trim()}
        >
          {seg.text}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    }

    if (seg.strong && seg.italic) {
      return (
        <strong key={i} className="font-bold italic">
          {seg.text}
        </strong>
      );
    }

    if (seg.strong) {
      return (
        <strong key={i} className="font-bold">
          {seg.text}
        </strong>
      );
    }

    if (seg.semibold) {
      return (
        <strong key={i} className="font-semibold">
          {seg.text}
        </strong>
      );
    }

    if (seg.italic) {
      return (
        <em key={i} className="italic">
          {seg.text}
        </em>
      );
    }

    return <span key={i}>{seg.text}</span>;
  });
}

type WorkProjectCardProps = {
  project: LandingWorkProject;
  className?: string;
};

/**
 * Figma 2645:113 (CarePortal tenure summary + clickable Featured In logos) +
 * 2691:916 (stacked full-width case study snapshots).
 */
export function WorkProjectCard({
  project,
  className = "",
}: WorkProjectCardProps) {
  const [memoriesOpen, setMemoriesOpen] = useState(false);
  const ctaPointer = ctaScenePointerHandlers();

  function openMemories() {
    setMemoriesOpen(true);
  }

  return (
    <article
      className={`work-project-card flex flex-col border-t border-ink/10 pt-12 first:border-t-0 first:pt-0 ${className}`.trim()}
    >
      {/* Tenure summary — Figma 2645:113 */}
      <div className="work-project-card__tenure flex flex-col gap-6">
        {/* Row 1: Logo + Company name & subtitle */}
        <div className="work-project-card__logo flex min-w-0 items-center gap-4">
          <CompanyMark company={project.company} logoSrc={project.logoSrc} />
          <div className="flex min-w-0 flex-col items-start leading-normal">
            <p className="work-project-card__company-name font-secondary text-lg font-normal leading-snug text-ink">
              {project.company}
            </p>
            {project.companySubtitle ? (
              <p className="font-secondary text-xs font-normal leading-snug text-ink">
                {project.companySubtitle}
              </p>
            ) : null}
          </div>
        </div>

        {/* Row 2: Mobile stacks Headline+Period → Description → memories CTA (right before featured in);
            lg+ keeps two columns (360px left: Headline+Period + 24px + memories CTA; 500px right: Description). */}
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-[minmax(0,22.5rem)_minmax(0,31.25rem)] lg:grid-rows-[auto_1fr] lg:items-start lg:justify-between lg:gap-x-8 lg:gap-y-6">
          {/* Headline + Period (8px gap) */}
          <div className="flex w-full flex-col items-start gap-2 lg:col-start-1 lg:row-start-1">
            <h2 className="work-project-card__title max-w-[21.25rem] font-primary text-2xl font-normal leading-[1.3] text-ink text-balance">
              {project.headline}
            </h2>
            <p className="work-project-card__period font-secondary text-lg font-normal leading-normal uppercase text-landing-bio">
              {project.period}
            </p>
          </div>

          {/* Description paragraphs (2nd on mobile; right col spanning rows 1–2 on lg+) */}
          <div className="work-project-card__description min-w-0 space-y-4 font-secondary text-base font-normal leading-relaxed text-ink text-pretty lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            {project.descriptionParagraphs.map((paragraph, index) => (
              <p key={index}>
                {typeof paragraph === "string"
                  ? paragraph
                  : renderTextSegments(paragraph)}
              </p>
            ))}
            {project.descriptionMetricsSegments ? (
              <p>{renderTextSegments(project.descriptionMetricsSegments)}</p>
            ) : project.descriptionMetrics ? (
              <p className="text-ink">{project.descriptionMetrics}</p>
            ) : null}
          </div>

          {/* View memories CTA (right before "featured in" on mobile; col 1 row 2 on lg+) */}
          <div className="flex flex-col items-start gap-6 lg:col-start-1 lg:row-start-2 lg:self-start">
            <button
              type="button"
              onClick={openMemories}
              {...ctaPointer}
              aria-haspopup="dialog"
              aria-expanded={memoriesOpen}
              className={`work-project-card__memories memories-cta-scene inline-flex h-10 w-fit cursor-pointer items-center justify-center rounded-full border px-4 py-2 font-secondary text-base font-medium leading-normal text-ink backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep touch:min-h-11 ${
                memoriesOpen
                  ? "memories-cta-scene--active border-white/40 bg-transparent"
                  : "border-white/85 bg-white/40 hover:border-white/50 active:border-white/40 focus-visible:border-white/50"
              }`}
            >
              <span className="relative z-1 inline-flex items-center justify-center gap-2 text-ink">
                {project.memoriesIconSrc ? (
                  <MemoriesIcon className="size-icon-md shrink-0" />
                ) : null}
                <span>{project.memoriesLabel}</span>
              </span>
            </button>

            {/* Fallback text press links if a project has no logo strip */}
            {!project.featuredIn?.length && project.headerPressLinks.length > 0 ? (
              <div className="work-project-card__press-links flex flex-col items-start gap-2 pt-2">
                {project.headerPressLinks.map((link) => (
                  <TextLink key={link.label} href={link.href} weight="medium" compact>
                    {link.label}
                  </TextLink>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Featured In — Figma 2760:648 (clickable monochrome press logos; 2×2 on mobile, single row on md+) */}
      {project.featuredIn && project.featuredIn.length > 0 ? (() => {
        const renderFeaturedLogo = (
          item: NonNullable<LandingWorkProject["featuredIn"]>[number],
        ) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`CarePortal featured in ${item.name} (opens in a new tab)`}
            className="group inline-flex min-h-11 items-center justify-center rounded-control p-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep"
          >
            <span className={`relative block shrink-0 ${item.displayClassName}`}>
              {item.mask ? (
                <span
                  role="img"
                  aria-label={item.name}
                  className="block size-full bg-[#7f7e7c] transition-colors duration-200 group-hover:bg-ink group-focus-visible:bg-ink"
                  style={{
                    maskImage: `url("${item.src}")`,
                    WebkitMaskImage: `url("${item.src}")`,
                    maskSize: "contain",
                    WebkitMaskSize: "contain",
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskPosition: "center",
                    WebkitMaskPosition: "center",
                  }}
                />
              ) : (
                <Image
                  src={item.src}
                  alt={item.name}
                  fill
                  sizes="220px"
                  className="object-contain opacity-90 transition-[opacity,filter] duration-200 group-hover:opacity-100 group-hover:brightness-50 group-focus-visible:opacity-100 group-focus-visible:brightness-50"
                />
              )}
            </span>
          </a>
        );

        const isMobileTwoByTwo = project.featuredIn.length === 4;

        return (
          <div className="mt-14 flex w-full flex-col items-center justify-center gap-7 md:mt-20 md:gap-9 lg:mt-[6.5rem]">
            <p className="font-secondary text-lg font-normal leading-normal uppercase text-landing-bio">
              featured in
            </p>
            {isMobileTwoByTwo ? (
              <div className="flex w-full flex-col items-center gap-y-6 md:flex-row md:flex-wrap md:justify-center md:gap-x-16 lg:gap-x-[6.25rem]">
                <div className="flex items-center justify-center gap-x-8 sm:gap-x-10 md:contents">
                  {project.featuredIn.slice(0, 2).map(renderFeaturedLogo)}
                </div>
                <div className="flex items-center justify-center gap-x-8 sm:gap-x-10 md:contents">
                  {project.featuredIn.slice(2).map(renderFeaturedLogo)}
                </div>
              </div>
            ) : (
              <div className="flex w-full flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16 lg:gap-x-[6.25rem]">
                {project.featuredIn.map(renderFeaturedLogo)}
              </div>
            )}
          </div>
        );
      })() : null}

      {/* Case Study Snapshots — Figma 2691:916 (2x2 grid on md+) */}
      <div className="work-case-snapshots mt-14 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-2 lg:mt-[6.5rem]">
        {project.snapshots.map((snapshot) => (
          <CaseStudySnapshotCard key={snapshot.id} snapshot={snapshot} />
        ))}
      </div>

      <MemoriesScrapbookDialog
        open={memoriesOpen}
        onClose={() => setMemoriesOpen(false)}
        scrapbook={project.scrapbook}
      />
    </article>
  );
}