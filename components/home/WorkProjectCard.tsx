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
          <span className="work-project-card__scope-chip inline-flex items-center justify-center rounded-full bg-sand-deep px-2.5 py-1 font-secondary text-sm font-normal leading-tight text-ink transition-colors duration-300 group-hover:bg-white/65 group-focus-visible:bg-white/65 touch:group-active:bg-white/65">
            {topic}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Compact case-study snapshot card — Figma 2691:916 (2691:911 & 2645:130).
 * Published snapshots wrap the card in a Next.js Link with the same translucent
 * surface and pointer-reactive CarePortal mesh hover as the memories CTA, while
 * keeping the landing-bio gray border outline. Upcoming placeholder slots render
 * as a non-interactive card matching the same resting surface and grid height.
 */
function CaseStudySnapshotCard({
  snapshot,
}: {
  snapshot: CaseStudySnapshot;
}) {
  const ctaPointer = ctaScenePointerHandlers();

  const inner = (
    <>
      <div className="work-project-card__media relative z-1 h-56 w-full shrink-0 overflow-hidden rounded-[0.625rem] bg-placeholder lg:h-75">
        {snapshot.media.src ? (
          <Image
            src={snapshot.media.src}
            alt={snapshot.media.alt}
            fill
            sizes="(min-width: 768px) 31rem, 100vw"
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

      <div className="work-project-card__outcome relative z-1 flex min-w-0 flex-col items-start gap-4">
        <h3 className="work-project-card__outcome-headline font-primary text-base font-medium leading-snug text-ink">
          {snapshot.title}
        </h3>
        <p className="font-secondary text-sm font-normal leading-normal text-landing-bio text-pretty transition-colors duration-300 group-hover:text-ink group-focus-visible:text-ink touch:group-active:text-ink">
          {snapshot.subtext}
        </p>
        <TopicChips topics={snapshot.topics} />
      </div>
    </>
  );

  const cardBase =
    "work-case-card flex h-full min-w-0 flex-col gap-6 rounded-2xl border border-landing-bio bg-white/50 p-6 text-left";

  if (snapshot.href) {
    return (
      <Link
        href={snapshot.href}
        {...ctaPointer}
        className={`${cardBase} memories-cta-scene group transition-[box-shadow,translate] duration-300 ease-out hover:shadow-pill focus-visible:shadow-pill focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep motion-safe:hover:-translate-y-0.5`}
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

type WorkProjectCardProps = {
  project: LandingWorkProject;
  className?: string;
};

/**
 * Figma 2645:162 (CarePortal tenure summary) + 2691:916 (two-column case study snapshots).
 * Mobile stack: logo → title/dates + view memories CTA (16px below dates) → description → press → snapshots.
 * Desktop (lg+): logo row above; two-column tenure summary (480px left / 425px right) aligned on top baseline
 * with view memories 16px below dates and press links pinned to bottom-left; 56px gap to the 2-column
 * case study snapshots row (2691:916).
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
      <div className="work-project-card__tenure grid grid-cols-1 gap-y-6 lg:grid-cols-[minmax(0,30rem)_minmax(0,26.5625rem)] lg:grid-rows-[auto_auto_1fr] lg:justify-between lg:gap-x-8 lg:gap-y-0">
        {/* Row 1: Logo + Company name (spans full width above the 2 columns) */}
        <div className="work-project-card__logo flex min-w-0 items-center gap-3 lg:col-span-2 lg:mb-6">
          <CompanyMark company={project.company} logoSrc={project.logoSrc} />
          <p className="work-project-card__company-name font-secondary text-body-lg font-normal leading-normal text-landing-bio">
            {project.company}
          </p>
        </div>

        {/* Left col top: Headline + Period + view memories CTA (16px below period) */}
        <div className="flex flex-col items-start lg:col-start-1 lg:row-start-2 lg:self-start">
          <h2 className="work-project-card__title font-primary text-2xl leading-[1.3] font-normal text-ink md:text-[2rem] md:leading-[1.3]">
            {project.headline}
          </h2>
          <p className="work-project-card__period mt-3 font-secondary text-base font-normal leading-normal uppercase text-landing-bio">
            {project.period}
          </p>
          <button
            type="button"
            onClick={openMemories}
            {...ctaPointer}
            aria-haspopup="dialog"
            className="work-project-card__memories memories-cta-scene mt-4 inline-flex h-10 w-fit items-center justify-center rounded-lg border border-ink/15 bg-white/50 px-3.5 py-2 font-secondary text-base font-medium leading-normal text-ink transition-[border-color,box-shadow] duration-300 hover:border-white/50 hover:shadow-pill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep touch:min-h-11"
          >
            <span className="relative z-1 inline-flex items-center justify-center gap-2 text-ink">
              {project.memoriesIconSrc ? (
                <MemoriesIcon className="size-icon-md shrink-0" />
              ) : null}
              <span>{project.memoriesLabel}</span>
            </span>
          </button>
        </div>

        {/* Right col: Description paragraphs (aligned to Headline top baseline on lg+) */}
        <div className="work-project-card__description min-w-0 space-y-5 font-secondary text-base font-normal leading-[1.55] text-landing-bio text-pretty md:text-body-lg md:leading-[1.55] lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:self-start">
          {project.descriptionParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
          {project.descriptionMetricsSegments ? (
            <p>
              {project.descriptionMetricsSegments.map((seg, i) =>
                seg.strong ? (
                  <strong key={i} className="font-semibold">
                    {seg.text}
                  </strong>
                ) : (
                  <span key={i}>{seg.text}</span>
                ),
              )}
            </p>
          ) : project.descriptionMetrics ? (
            <p className="text-ink">{project.descriptionMetrics}</p>
          ) : null}
        </div>

        {/* Left col bottom: Press links pinned to align with description bottom */}
        <div className="work-project-card__press-links flex flex-col items-start gap-2 lg:col-start-1 lg:row-start-3 lg:mt-8 lg:self-end">
          {project.headerPressLinks.map((link) => (
            <TextLink key={link.label} href={link.href}>
              {link.label}
            </TextLink>
          ))}
        </div>
      </div>

      {/* Case Study Snapshots — Figma 2691:916 (56px below tenure summary) */}
      <div className="work-case-snapshots mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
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