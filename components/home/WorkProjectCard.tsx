"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { CarePortalMark } from "@/components/home/CarePortalMark";
import { MemoriesCarouselDialog } from "@/components/home/MemoriesCarouselDialog";
import type { LandingWorkProject } from "@/lib/home/landing";

function ExternalArrowLink({
  label,
  href,
  className = "",
}: {
  label: string;
  href: string;
  className?: string;
}) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={`inline-flex items-center font-mono text-base font-medium leading-normal uppercase text-landing-bio underline decoration-from-font underline-offset-4 transition-colors duration-300 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep ${className}`.trim()}
    >
      {label} →
      {isExternal ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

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

function SpecRow({
  label,
  isLast = false,
  children,
}: {
  label: string;
  isLast?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`work-project-card__spec-row border-t border-divider pt-6 ${
        isLast ? "pb-0" : "pb-6"
      }`}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[5.125rem_minmax(0,1fr)] sm:items-start sm:gap-6">
        <p className="font-secondary text-base font-normal leading-normal uppercase text-landing-bio">
          {label}
        </p>
        <div className="min-w-0 font-secondary text-base font-normal leading-normal text-ink">
          {children}
        </div>
      </div>
    </div>
  );
}

function ScopeChips({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <span className="work-project-card__scope-chip inline-flex items-center justify-center rounded-full bg-divider px-2.5 py-1 font-secondary text-sm font-normal leading-normal text-ink">
            {tag}
          </span>
        </li>
      ))}
    </ul>
  );
}

type WorkProjectCardProps = {
  project: LandingWorkProject;
  className?: string;
};

/**
 * Figma 2645:162 (CarePortal tenure summary + Redesigning Core Experience card).
 * Mobile stack preserves landing-spec order: logo → title/dates → description → memories → press → case card.
 * Desktop (lg+): logo row above; two-column tenure summary (480px left / 425px right) aligned on top baseline
 * with press links pinned to bottom-left; 100px gap to the 1px bordered case study card (2645:130) with
 * custom "read more" circle hover cursor and spec rows (Duration, Role, Scope chips, Links).
 */
export function WorkProjectCard({
  project,
  className = "",
}: WorkProjectCardProps) {
  const [memoriesOpen, setMemoriesOpen] = useState(false);
  const [memoryIndex, setMemoryIndex] = useState(0);
  const [showReadMoreCursor, setShowReadMoreCursor] = useState(false);
  const [overFooterLinks, setOverFooterLinks] = useState(false);
  const caseCardRef = useRef<HTMLDivElement>(null);

  function openMemories() {
    setMemoryIndex(0);
    setMemoriesOpen(true);
  }

  function updateReadMorePosition(e: PointerEvent<HTMLDivElement>) {
    const el = caseCardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--cursor-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--cursor-y", `${e.clientY - rect.top}px`);
  }

  const cursorActive = showReadMoreCursor && !overFooterLinks;

  return (
    <article
      className={`work-project-card flex flex-col border-t border-ink/10 pt-12 first:border-t-0 first:pt-0 ${className}`.trim()}
    >
      {/* Tenure summary — Figma 2645:113 */}
      <div className="work-project-card__tenure grid grid-cols-1 gap-y-6 lg:grid-cols-[minmax(0,30rem)_minmax(0,26.5625rem)] lg:justify-between lg:gap-x-8 lg:gap-y-0">
        {/* Row 1: Logo + Company name (spans full width above the 2 columns) */}
        <div className="work-project-card__logo flex min-w-0 items-center gap-3 lg:col-span-2 lg:mb-6">
          <CompanyMark company={project.company} logoSrc={project.logoSrc} />
          <p className="work-project-card__company-name font-secondary text-body-lg font-normal leading-normal text-landing-bio">
            {project.company}
          </p>
        </div>

        {/* Left col top: Headline + Period */}
        <div className="flex flex-col gap-3 lg:col-start-1 lg:row-start-2">
          <h2 className="work-project-card__title font-primary text-2xl leading-[1.3] font-normal text-ink md:text-[2rem] md:leading-[1.3]">
            {project.headline}
          </h2>
          <p className="work-project-card__period font-secondary text-base font-normal leading-normal uppercase text-landing-bio">
            {project.period}
          </p>
        </div>

        {/* Right col: Description paragraphs (aligned to Headline top baseline on lg+) */}
        <div className="work-project-card__description min-w-0 space-y-5 font-secondary text-base font-normal leading-[1.55] text-landing-bio text-pretty md:text-body-lg md:leading-[1.55] lg:col-start-2 lg:row-span-3 lg:row-start-2 lg:self-start">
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

        {/* Left col middle: view memories button (32px below headline+period on lg+) */}
        <div className="lg:col-start-1 lg:row-start-3 lg:mt-8">
          <button
            type="button"
            onClick={openMemories}
            aria-haspopup="dialog"
            className="work-project-card__memories inline-flex h-10 w-fit items-center justify-center gap-2 rounded-lg border border-slate-deep bg-transparent px-3 py-2 font-secondary text-base font-medium leading-normal text-slate-deep transition-colors duration-200 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep touch:min-h-11"
          >
            {project.memoriesIconSrc ? (
              <Image
                src={project.memoriesIconSrc}
                alt=""
                width={20}
                height={20}
                aria-hidden
                className="size-icon-md shrink-0"
              />
            ) : null}
            <span>{project.memoriesLabel}</span>
          </button>
        </div>

        {/* Left col bottom: Press links pinned to align with description bottom */}
        <div className="work-project-card__press-links flex flex-col items-start gap-2 lg:col-start-1 lg:row-start-4 lg:mt-8 lg:self-end">
          {project.headerPressLinks.map((link) => (
            <ExternalArrowLink
              key={link.label}
              label={link.label}
              href={link.href}
            />
          ))}
        </div>
      </div>

      {/* Case Study Card — Figma 2645:130 (100px below tenure summary on desktop) */}
      <div
        ref={caseCardRef}
        data-read-more-cursor={cursorActive ? "active" : "idle"}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          updateReadMorePosition(e);
          setShowReadMoreCursor(true);
        }}
        onPointerMove={updateReadMorePosition}
        onPointerLeave={() => {
          setShowReadMoreCursor(false);
          setOverFooterLinks(false);
        }}
        className="work-case-card work-project-card__impact relative mt-14 flex flex-col gap-6 rounded-2xl border border-ink p-4 transition-shadow duration-300 ease-out hover:shadow-card sm:p-6 lg:mt-[6.25rem]"
      >
        {/* Pointer-following 'read more' circle cursor (Figma 2645:130 annotation) */}
        <span
          aria-hidden
          className="work-case-card__cursor pointer-events-none absolute top-0 left-0 z-30 size-[5.5rem] items-center justify-center rounded-full bg-slate-deep px-2 text-center font-mono text-label leading-tight uppercase text-oatmeal shadow-pill"
        >
          read more
        </span>

        {/* Media frame — Figma 2645:148 (496px tall on desktop, 10px radius, #d9d9d9) */}
        <div className="work-project-card__media relative h-56 w-full overflow-hidden rounded-[0.625rem] bg-placeholder sm:h-80 lg:h-[31rem]">
          {project.media.src ? (
            <Image
              src={project.media.src}
              alt={project.media.alt}
              fill
              sizes="(min-width: 62.5rem) 62.5rem, 100vw"
              className="object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={project.media.alt}
              className="size-full bg-placeholder"
            />
          )}
        </div>

        {/* Title, subline, and spec rows — Figma 2645:131 */}
        <div className="flex flex-col gap-6">
          <div className="work-project-card__outcome flex flex-col gap-4">
            <h3 className="work-project-card__outcome-headline font-primary text-xl leading-[1.35] font-normal text-ink text-balance md:text-2xl md:leading-[1.35]">
              <Link
                href={project.caseStudyHref}
                className="work-case-card__stretch-link after:absolute after:inset-0 after:z-1 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep"
              >
                {project.outcomeHeadline}
              </Link>
            </h3>
            <p className="font-secondary text-base font-normal leading-normal text-ink text-pretty md:text-body-lg">
              {project.outcomeLead}
            </p>
          </div>

          <div className="work-project-card__specs w-full">
            <SpecRow label="Duration">
              {project.specs.durationDetail ? (
                <>
                  {project.specs.duration}{" "}
                  <span className="text-landing-bio">
                    {project.specs.durationDetail}
                  </span>
                </>
              ) : (
                project.specs.duration
              )}
            </SpecRow>
            <SpecRow label="Role">{project.specs.role}</SpecRow>
            <SpecRow label="Scope">
              <ScopeChips tags={project.specs.scopeTags} />
            </SpecRow>
            <SpecRow label="Links" isLast>
              <div
                onPointerEnter={() => setOverFooterLinks(true)}
                onPointerLeave={() => setOverFooterLinks(false)}
                className="work-project-card__footer-links relative z-10 flex w-fit flex-col items-start gap-2.5"
              >
                {project.footerLinks.map((link) => (
                  <ExternalArrowLink
                    key={`footer-${link.label}`}
                    label={link.label}
                    href={link.href}
                  />
                ))}
              </div>
            </SpecRow>
          </div>
        </div>
      </div>

      <MemoriesCarouselDialog
        open={memoriesOpen}
        onClose={() => setMemoriesOpen(false)}
        title={project.headline}
        slides={project.memories}
        index={memoryIndex}
        onIndexChange={setMemoryIndex}
      />
    </article>
  );
}