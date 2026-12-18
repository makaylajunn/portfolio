import type { CSSProperties } from "react";
import { CONTAINER } from "@/components/case-study/shared";
import { HeroDoodle } from "@/components/home/HeroDoodle";
import { MediaPlaceholder } from "@/components/home/MediaPlaceholder";
import { LANDING_HERO } from "@/lib/home/landing";

export function LandingHero({ bioTouchClass = "" }: { bioTouchClass?: string }) {
  const { portrait, headlineLead, headlineItalic, headlineBridge, headlineBold, bio } =
    LANDING_HERO;

  return (
    <section
      aria-label="Introduction"
      className={`${CONTAINER} flex flex-1 flex-col items-center justify-center pb-10 pt-24 text-center md:pb-12 md:pt-28`}
    >
      <div
        className="rise w-full max-w-[min(100%,320px)]"
        style={{ "--d": "0ms" } as CSSProperties}
      >
        <MediaPlaceholder
          alt={portrait.alt}
          label={portrait.label}
          aspectClassName="aspect-[4/5] w-full rounded-card shadow-card"
        />
      </div>

      <h1
        className="rise mx-auto mt-10 max-w-[22ch] font-primary text-h1 text-balance md:mt-12 md:max-w-[24ch]"
        style={{ "--d": "80ms" } as CSSProperties}
      >
        {headlineLead}{" "}
        <em className="italic">{headlineItalic[0]}</em>{" "}
        <em className="italic">{headlineItalic[1]}</em> {headlineBridge}{" "}
        <strong className="font-semibold">{headlineBold}</strong>
      </h1>

      <div
        className={`rise relative mx-auto mt-8 max-w-[52ch] md:mt-10 ${bioTouchClass}`.trim()}
        style={{ "--d": "160ms" } as CSSProperties}
      >
        <p className="text-center font-secondary text-base leading-7 text-ink-muted text-pretty md:text-body-lg md:leading-8">
          {bio}
        </p>
        <HeroDoodle className="pointer-events-none absolute -right-2 -bottom-6 size-12 opacity-90 md:-right-8 md:size-14" />
      </div>
    </section>
  );
}