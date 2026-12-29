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

/**
 * Full-width case-study snapshot card — Figma 2691:916.
 * Published snapshots wrap the card in a Next.js Link with a translucent white
 * resting surface and a light, soft warm hover tint (`bg-sand/40`) + airy
 * `shadow-card` elevation while keeping the landing-bio gray outline.
 * Snapshots without a published route render as a non-interactive card matching
 * the same resting surface.
 */
function CaseStudySnapshotCard({
  snapshot,
}: {
  snapshot: CaseStudySnapshot;
}) {
  const inner = (
    <>
      <div className="work-project-card__media relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[0.625rem] bg-placeholder md:aspect-auto md:h-[28.125rem]">
        {snapshot.media.src ? (
          <Image
            src={snapshot.media.src}
            alt={snapshot.media.alt}
            fill
            sizes="(min-width: 1024px) 60.5rem, 100vw"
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

      <div className="work-project-card__outcome flex w-full min-w-0 flex-col items-start gap-4">
        <h3 className="work-project-card__outcome-headline w-full font-primary text-lg font-medium leading-snug text-ink">
          {snapshot.title}
        </h3>
        <p className="w-full font-secondary text-base font-normal leading-normal text-landing-bio text-pretty transition-colors duration-300 group-hover:text-ink-muted group-focus-visible:text-ink-muted touch:group-active:text-ink-muted">
          {snapshot.subtext}
        </p>
        <TopicChips topics={snapshot.topics} />
      </div>
    </>
  );

  const cardBase =
    "work-case-card flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-landing-bio bg-white/50 p-4 text-left";

  if (snapshot.href) {
    return (
      <Link
        href={snapshot.href}
        className={`${cardBase} group transition-[background-color,box-shadow,translate] duration-300 ease-out hover:bg-sand/40 hover:shadow-card focus-visible:bg-sand/40 focus-visible:shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep touch:active:bg-sand/40 motion-safe:hover:-translate-y-0.5`}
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
    const emphasisClass = `${seg.strong ? "font-bold" : ""} ${seg.italic ? "italic" : ""}`.trim();

    if (seg.href) {
      return (
        <a
          key={i}
          href={seg.href}
          target="_blank"
          rel="noreferrer"
          className={`underline decoration-from-font [text-underline-position:from-font] transition-colors duration-200 hover:text-ink active:text-slate-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${emphasisClass}`.trim()}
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
 * Figma 2645:162 (CarePortal tenure summary) + 2691:916 (stacked full-width case study snapshots).
 * Mobile stack: logo → title/dates + view memories CTA (16px below dates) → description → press → snapshots.
 * Desktop (lg+): logo row above; two-column tenure summary (480px left / 425px right) aligned on top baseline
 * with view memories 16px below dates and press links pinned to bottom-left; 56px gap to the stacked
 * full-width case study snapshots list (2691:916).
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
          <p className="work-project-card__company-name font-secondary text-lg font-normal leading-[normal] text-landing-bio">
            {project.company}
          </p>
        </div>

        {/* Left col top: Headline + Period (8px gap) + view memories CTA (16px gap) */}
        <div className="flex flex-col items-start gap-4 lg:col-start-1 lg:row-start-2 lg:self-start">
          <div className="flex w-full flex-col items-start gap-2">
            <h2 className="work-project-card__title max-w-[27.125rem] font-primary text-2xl font-normal leading-[normal] text-ink">
              {project.headline}
            </h2>
            <p className="work-project-card__period font-secondary text-base font-normal leading-[normal] uppercase text-landing-bio">
              {project.period}
            </p>
          </div>
          <button
            type="button"
            onClick={openMemories}
            {...ctaPointer}
            aria-haspopup="dialog"
            className="work-project-card__memories memories-cta-scene inline-flex h-10 w-fit items-center justify-center rounded-lg border border-ink/15 bg-white/50 px-3.5 py-2 font-secondary text-base font-medium leading-normal text-ink transition-[border-color,box-shadow] duration-300 hover:border-white/50 hover:shadow-pill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep touch:min-h-11"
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
        <div className="work-project-card__description min-w-0 space-y-5 font-secondary text-base font-normal leading-[normal] text-landing-bio text-pretty lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:self-start">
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

        {/* Left col bottom: Press links pinned to align with description bottom */}
        <div className="work-project-card__press-links flex flex-col items-start gap-2 lg:col-start-1 lg:row-start-3 lg:mt-8 lg:self-end">
          {project.headerPressLinks.map((link) => (
            <TextLink key={link.label} href={link.href} weight="medium" compact>
              {link.label}
            </TextLink>
          ))}
        </div>
      </div>

      {/* Case Study Snapshots — Figma 2691:916 (56px below tenure summary, stacked full-width) */}
      <div className="work-case-snapshots mt-14 flex flex-col gap-6">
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