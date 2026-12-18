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
      className={`${CONTAINER} flex min-h-0 flex-1 flex-col items-center justify-center gap-6 py-6 text-center md:gap-8 md:py-8`}
    >
      <div
        className="rise home-hero-portrait w-full max-w-64 shrink-0 md:max-w-72"
        style={{ "--d": "0ms" } as CSSProperties}
      >
        <MediaPlaceholder
          image={portrait}
          className="rounded-card shadow-card"
          sizes="(min-width: 768px) 18rem, min(100vw, 16rem)"
          priority
        />
      </div>

      <h1
        className="rise mx-auto max-w-[22ch] shrink-0 font-primary text-h1 text-balance"
        style={{ "--d": "80ms" } as CSSProperties}
      >
        {headlineLead}{" "}
        <em className="italic">{headlineItalic[0]}</em>{" "}
        <em className="italic">{headlineItalic[1]}</em> {headlineBridge}{" "}
        <strong className="font-semibold">{headlineBold}</strong>
      </h1>

      <div
        className={`rise relative mx-auto max-w-[52ch] shrink-0 ${bioTouchClass}`.trim()}
        style={{ "--d": "160ms" } as CSSProperties}
      >
        <p className="text-center font-secondary text-base leading-7 text-ink-muted text-pretty md:text-body-lg md:leading-8">
          {bio}
        </p>
        <HeroDoodle className="pointer-events-none absolute -right-2 -bottom-4 size-10 opacity-90 motion-safe:md:-bottom-6 motion-safe:md:size-12" />
      </div>
    </section>
  );
}