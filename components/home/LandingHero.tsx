"use client";

import type { CSSProperties } from "react";
import { CONTAINER } from "@/components/case-study/shared";
import { HeroDoodle } from "@/components/home/HeroDoodle";
import { HeroHeadline, usePrefersNoHover } from "@/components/home/HeroHeadline";
import { MediaPlaceholder } from "@/components/home/MediaPlaceholder";
import { LANDING_HERO } from "@/lib/home/landing";

function HeroBioSubtext({ touchClass }: { touchClass: string }) {
  const noHover = usePrefersNoHover();

  const shared =
    "relative mx-auto max-w-[52ch] text-center text-pretty font-secondary text-ink-muted";

  let className = shared;
  let style: CSSProperties | undefined;

  if (noHover === null || noHover) {
    className += ` hero-subtext-touch ${touchClass}`;
  } else {
    className += " hero-subtext-hover rise";
    style = { "--d": "150ms" } as CSSProperties;
  }

  return (
    <div className={className} style={style}>
      <p className="text-base leading-7 md:text-body-lg md:leading-8">
        {LANDING_HERO.bio}
      </p>
      <HeroDoodle className="pointer-events-none absolute -right-2 -bottom-4 size-10 opacity-90 motion-safe:md:-bottom-6 motion-safe:md:size-12" />
    </div>
  );
}

export function LandingHero({ bioTouchClass = "" }: { bioTouchClass?: string }) {
  const { portrait } = LANDING_HERO;

  return (
    <section
      aria-label="Introduction"
      className={`${CONTAINER} @container flex min-h-0 flex-1 flex-col items-center justify-center gap-6 py-6 text-center md:gap-8 md:py-8`}
    >
      <div className="home-hero-portrait w-full max-w-64 shrink-0 md:max-w-72">
        <MediaPlaceholder
          image={portrait}
          className="rounded-card shadow-card"
          sizes="(min-width: 768px) 18rem, min(100vw, 16rem)"
          priority
        />
      </div>

      <div className="w-full min-w-0 shrink-0">
        <HeroHeadline />
      </div>

      <HeroBioSubtext touchClass={bioTouchClass} />
    </section>
  );
}