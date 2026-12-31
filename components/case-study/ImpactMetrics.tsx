"use client";

import Image from "next/image";
import { useState } from "react";
import { CONTAINER_IMAGE_SIZES } from "@/components/case-study/shared";
import type { ImpactStat, ImpactStatIcon } from "@/lib/case-studies/types";

const STAT_ICON_SRC: Record<ImpactStatIcon, string> = {
  completion: "/images/case-study/stat-completion.svg",
  growth: "/images/case-study/stat-growth.svg",
  csat: "/images/case-study/stat-csat.svg",
};

/**
 * Interactive Impact Metrics stage + selectable stat cards (Figma 2738:16854).
 * Implements both Figma interaction annotations:
 * 1. Clicking a stat card updates the 450px preview stage above it.
 * 2. The selected stat card shows a 1px outside border in the gray text color (#737373).
 */
export function ImpactMetrics({ stats }: { stats: ImpactStat[] }) {
  const [selectedId, setSelectedId] = useState<string>(stats[0]?.id ?? "");
  const activeStat = stats.find((s) => s.id === selectedId) ?? stats[0];

  if (!activeStat) return null;

  const gridCols =
    stats.length === 3
      ? "grid-cols-1 sm:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Interactive preview stage — updates when a stat card is clicked */}
      <div
        role="region"
        aria-live="polite"
        aria-label={`Metric breakdown: ${activeStat.detailTitle}`}
        className="relative flex min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-card bg-placeholder p-6 sm:min-h-[340px] sm:p-8 md:min-h-[450px] md:p-10"
      >
        {activeStat.media?.src ? (
          <>
            <Image
              src={activeStat.media.src}
              alt={activeStat.media.alt}
              fill
              sizes={CONTAINER_IMAGE_SIZES}
              className="object-cover"
            />
            <div className="relative z-10 mt-auto max-w-xl rounded-image border border-white/70 bg-oatmeal/92 p-5 shadow-card backdrop-blur-md">
              <p className="font-primary text-xl font-medium leading-snug text-statistic md:text-2xl">
                {activeStat.detailTitle}
              </p>
              <p className="mt-2 font-secondary text-sm leading-relaxed text-ink">
                {activeStat.detailSummary}
              </p>
              {activeStat.detailHighlights?.length ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeStat.detailHighlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-sand-deep px-3 py-1 font-secondary text-xs text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </>
        ) : (
          <div className="flex h-full flex-1 flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-oatmeal/85 px-3 py-1 font-mono text-xs uppercase text-ink-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={STAT_ICON_SRC[activeStat.icon]}
                  alt=""
                  aria-hidden="true"
                  width={16}
                  height={16}
                  className="size-4 shrink-0"
                />
                <span>Metric breakdown</span>
              </span>
              <span className="font-mono text-xs uppercase text-ink-muted-soft">
                Select a stat below to inspect
              </span>
            </div>

            <div className="my-auto max-w-[60ch]">
              <p className="font-primary text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-statistic">
                {activeStat.value}
              </p>
              <p className="mt-2 font-primary text-lg font-medium leading-snug text-ink md:text-xl">
                {activeStat.detailTitle}
              </p>
              <p className="mt-3 font-secondary text-base leading-relaxed text-ink-muted text-pretty">
                {activeStat.detailSummary}
              </p>
            </div>

            {activeStat.detailHighlights?.length ? (
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {activeStat.detailHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-image border border-white/60 bg-oatmeal/85 px-4 py-3 font-secondary text-sm leading-snug text-ink"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>

      {/* Clickable stat cards row */}
      <div className={`grid w-full gap-6 ${gridCols}`}>
        {stats.map((stat) => {
          const isSelected = stat.id === activeStat.id;
          return (
            <button
              key={stat.id}
              type="button"
              onClick={() => setSelectedId(stat.id)}
              aria-pressed={isSelected}
              className={`group flex min-w-0 cursor-pointer flex-col items-start gap-1 rounded-card bg-oatmeal p-4 text-left transition-[border-color,outline-color,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${
                isSelected
                  ? "border border-transparent outline-1 outline-landing-bio bg-white/60"
                  : "border border-divider hover:border-landing-bio/70 hover:bg-white/40"
              }`}
            >
              <span className="flex w-full items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={STAT_ICON_SRC[stat.icon]}
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="size-6 shrink-0"
                />
                <span className="font-primary text-2xl font-medium leading-tight text-statistic">
                  {stat.value}
                </span>
              </span>
              <span className="w-full font-secondary text-sm font-normal leading-snug text-landing-bio">
                {stat.labelSpans.map((span, idx) =>
                  span.italic ? (
                    <em key={idx} className="italic">
                      {span.text}
                    </em>
                  ) : (
                    <span key={idx}>{span.text}</span>
                  ),
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
