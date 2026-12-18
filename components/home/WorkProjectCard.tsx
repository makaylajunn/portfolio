"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  MONO_LABEL,
  ratioClass,
} from "@/components/case-study/shared";
import { CarePortalMark } from "@/components/home/CarePortalMark";
import { MediaPlaceholder } from "@/components/home/MediaPlaceholder";
import { MemoriesCarouselDialog } from "@/components/home/MemoriesCarouselDialog";
import type { LandingWorkProject } from "@/lib/home/landing";

function PressLink({
  label,
  href,
  className = "",
}: {
  label: string;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={`inline-flex items-center gap-1.5 font-mono text-label uppercase text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-slate-deep hover:decoration-ink ${className}`.trim()}
    >
      {label}
      <ArrowUpRight className="size-icon-sm shrink-0" />
    </a>
  );
}

function CompanyMark({ company }: { company: string }) {
  if (company === "CarePortal") return <CarePortalMark />;
  return (
    <span
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-control bg-slate-deep font-secondary text-sm font-bold text-white"
      aria-hidden
    >
      {company.slice(0, 2).toUpperCase()}
    </span>
  );
}

type WorkProjectCardProps = {
  project: LandingWorkProject;
  /** Extra space before the next stacked card. */
  className?: string;
};

export function WorkProjectCard({ project, className = "" }: WorkProjectCardProps) {
  const [memoriesOpen, setMemoriesOpen] = useState(false);
  const [memoryIndex, setMemoryIndex] = useState(0);

  function openMemories() {
    setMemoryIndex(0);
    setMemoriesOpen(true);
  }

  return (
    <article
      className={`grid grid-cols-1 gap-10 border-t border-ink/10 pt-16 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-x-6 md:gap-y-12 ${className}`.trim()}
    >
      <header className="flex min-w-0 flex-col gap-6 md:col-span-7">
        <div className="flex flex-wrap items-start gap-4">
          <CompanyMark company={project.company} />
          <div className="min-w-0 flex-1">
            <h2 className="font-primary text-h2 text-balance">{project.title}</h2>
            <p className={`${MONO_LABEL} mt-3`}>{project.period}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={openMemories}
            aria-haspopup="dialog"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-slate-deep px-6 py-2.5 font-secondary text-sm font-medium text-white shadow-pill transition-[transform,background-color] duration-200 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep"
          >
            {project.memoriesLabel}
          </button>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {project.pressLinks.map((link) => (
            <PressLink key={link.label} label={link.label} href={link.href} />
          ))}
        </div>
      </header>

      <p className="min-w-0 font-secondary text-base leading-7 text-ink-muted text-pretty md:col-span-5 md:col-start-8 md:self-start md:text-body-lg md:leading-8">
        {project.description}
      </p>

      <div className="md:col-span-12">
        <div className="rounded-card bg-white p-3 shadow-card">
          <div
            className={`relative overflow-hidden rounded-image ${ratioClass("21/9")}`}
          >
            <MediaPlaceholder
              alt={project.media.alt}
              label={project.media.label}
              aspectClassName="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </div>

      <p className="font-primary text-quote text-balance md:col-span-10 lg:col-span-8">
        {project.outcome}
      </p>

      <dl className="grid grid-cols-1 gap-10 border-t border-ink/10 pt-10 sm:grid-cols-2 md:col-span-12 md:gap-x-12 md:gap-y-8">
        <div className="min-w-0">
          <dt className={MONO_LABEL}>Description</dt>
          <dd className="mt-3 font-secondary text-base leading-7 text-pretty">
            {project.specs.description}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className={MONO_LABEL}>Years</dt>
          <dd className="mt-3 font-secondary text-base leading-7">
            {project.specs.years}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className={MONO_LABEL}>Role</dt>
          <dd className="mt-3 font-secondary text-base leading-7">
            {project.specs.role}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className={MONO_LABEL}>Scope</dt>
          <dd className="mt-3">
            <ul className="list-disc space-y-2 pl-5 font-secondary text-base leading-7 text-pretty">
              {project.specs.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/10 pt-8 md:col-span-12">
        {project.pressLinks.map((link) => (
          <PressLink
            key={`footer-${link.label}`}
            label={link.label}
            href={link.href}
          />
        ))}
      </div>

      <MemoriesCarouselDialog
        open={memoriesOpen}
        onClose={() => setMemoriesOpen(false)}
        title={project.title}
        slides={project.memories}
        index={memoryIndex}
        onIndexChange={setMemoryIndex}
      />
    </article>
  );
}