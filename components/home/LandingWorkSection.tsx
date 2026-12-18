"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  CONTAINER,
  ImageSlot,
  MONO_LABEL,
  ratioClass,
} from "@/components/case-study/shared";
import { SectionLabel } from "@/components/SectionLabel";
import { CarePortalMark } from "@/components/home/CarePortalMark";
import { CursorIcon } from "@/components/icons/UiIcons";
import { FEATURED_WORK } from "@/lib/home/landing";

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

export function LandingWorkSection() {
  const work = FEATURED_WORK;

  return (
    <section id="work" className={`${CONTAINER} pt-20 pb-48 md:pt-28`}>
      <SectionLabel icon={<CursorIcon />} className="reveal">
        Work
      </SectionLabel>

      <div className="reveal mt-12 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-6 md:gap-y-12">
        <header className="flex min-w-0 flex-col gap-6 md:col-span-7">
          <div className="flex flex-wrap items-start gap-4">
            <CarePortalMark />
            <div className="min-w-0 flex-1">
              <h2 className="font-primary text-h2 text-balance">{work.title}</h2>
              <p className={`${MONO_LABEL} mt-3`}>{work.period}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={`/work/${work.slug}`}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-slate-deep px-6 py-2.5 font-secondary text-sm font-medium text-white shadow-pill transition-[transform,background-color] duration-200 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep"
            >
              {work.memoriesLabel}
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {work.pressLinks.map((link) => (
              <PressLink key={link.label} label={link.label} href={link.href} />
            ))}
          </div>
        </header>

        <p className="min-w-0 font-secondary text-base leading-7 text-ink-muted text-pretty md:col-span-5 md:col-start-8 md:self-start md:text-body-lg md:leading-8">
          {work.description}
        </p>

        <div
          className="work-card md:col-span-12"
          style={{ "--card-i": 0 } as CSSProperties}
        >
          <div className="rounded-card bg-white p-3 shadow-card">
            <div
              className={`relative overflow-hidden rounded-image bg-[#e6e3de] ${ratioClass("21/9")}`}
            >
              <ImageSlot
                image={{
                  alt: work.media.alt,
                  label: work.media.label,
                  ratio: "21/9",
                }}
                sizes="(min-width: 1200px) 1120px, 100vw"
              />
            </div>
          </div>
        </div>

        <p className="font-primary text-quote text-balance md:col-span-10 lg:col-span-8">
          {work.outcome}
        </p>

        <dl className="grid grid-cols-1 gap-10 border-t border-ink/10 pt-10 sm:grid-cols-2 md:col-span-12 md:gap-x-12 md:gap-y-8">
          <div className="min-w-0">
            <dt className={MONO_LABEL}>Description</dt>
            <dd className="mt-3 font-secondary text-base leading-7 text-pretty">
              {work.specs.description}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className={MONO_LABEL}>Years</dt>
            <dd className="mt-3 font-secondary text-base leading-7">
              {work.specs.years}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className={MONO_LABEL}>Role</dt>
            <dd className="mt-3 font-secondary text-base leading-7">
              {work.specs.role}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className={MONO_LABEL}>Scope</dt>
            <dd className="mt-3">
              <ul className="list-disc space-y-2 pl-5 font-secondary text-base leading-7 text-pretty">
                {work.specs.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/10 pt-8 md:col-span-12">
          {work.pressLinks.map((link) => (
            <PressLink key={`footer-${link.label}`} label={link.label} href={link.href} />
          ))}
        </div>
      </div>
    </section>
  );
}