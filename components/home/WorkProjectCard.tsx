"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent, type ReactNode } from "react";
import { CarePortalMark } from "@/components/home/CarePortalMark";
import { MemoriesScrapbookDialog } from "@/components/home/MemoriesScrapbookDialog";
import { MemoriesIcon } from "@/components/icons/UiIcons";
import { TextLink } from "@/components/TextLink";
import type { LandingWorkProject } from "@/lib/home/landing";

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
          <span className="work-project-card__scope-chip inline-flex items-center justify-center rounded-full bg-sand-deep px-2.5 py-1 font-secondary text-sm font-normal leading-normal text-ink">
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
 * Mobile stack: logo → title/dates + view memories CTA (16px below dates) → description → press → case card.
 * Desktop (lg+): logo row above; two-column tenure summary (480px left / 425px right) aligned on top baseline
 * with view memories 16px below dates and press links pinned to bottom-left; 100px gap to the 1px bordered
 * case study card (2645:130) with standard clickable pointer over image, title, subtext, duration, role, and scope.
 */
export function WorkProjectCard({
  project,
  className = "",
}: WorkProjectCardProps) {
  const [memoriesOpen, setMemoriesOpen] = useState(false);

  function openMemories() {
    setMemoriesOpen(true);
  }

  function setCtaPointer(el: HTMLElement, clientX: number, clientY: number) {
    const r = el.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 100;
    const y = ((clientY - r.top) / r.height) * 100;
    el.style.setProperty("--cta-x", String(x));
    el.style.setProperty("--cta-y", String(y));
  }

  function handleCtaPointerEnter(e: PointerEvent<HTMLButtonElement>) {
    setCtaPointer(e.currentTarget, e.clientX, e.clientY);
  }

  function handleCtaPointerMove(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType === "touch") return;
    setCtaPointer(e.currentTarget, e.clientX, e.clientY);
  }

  function handleCtaPointerLeave(e: PointerEvent<HTMLButtonElement>) {
    e.currentTarget.style.setProperty("--cta-x", "50");
    e.currentTarget.style.setProperty("--cta-y", "50");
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
            onPointerEnter={handleCtaPointerEnter}
            onPointerMove={handleCtaPointerMove}
            onPointerLeave={handleCtaPointerLeave}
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

      {/* Case Study Card — Figma 2645:130 (100px below tenure summary on desktop) */}
      <div className="work-case-card work-project-card__impact relative mt-14 flex flex-col rounded-2xl border border-ink p-4 transition-shadow duration-300 ease-out hover:shadow-card sm:p-6 lg:mt-[6.25rem]">
        {/* Clickable card zone: image, title, subtext, duration, role, and scope */}
        <div className="work-case-card__clickable-area relative flex flex-col gap-6">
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
          <div className="work-project-card__outcome flex flex-col gap-4">
            <h3 className="work-project-card__outcome-headline font-primary text-xl leading-[1.35] font-normal text-ink text-balance md:text-2xl md:leading-[1.35]">
              <Link
                href={project.caseStudyHref}
                className="work-case-card__stretch-link cursor-pointer after:absolute after:inset-0 after:z-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep"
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
          </div>
        </div>

        <div className="work-project-card__specs w-full">
          <SpecRow label="Links" isLast>
            <div className="work-project-card__footer-links flex w-fit flex-col items-start gap-2.5">
              {project.footerLinks.map((link) => (
                <TextLink key={`footer-${link.label}`} href={link.href}>
                  {link.label}
                </TextLink>
              ))}
            </div>
          </SpecRow>
        </div>
      </div>

      <MemoriesScrapbookDialog
        open={memoriesOpen}
        onClose={() => setMemoriesOpen(false)}
        scrapbook={project.scrapbook}
      />
    </article>
  );
}