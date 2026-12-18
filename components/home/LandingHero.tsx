import type { CSSProperties } from "react";
import { CONTAINER } from "@/components/case-study/shared";
import { HeroDoodle } from "@/components/home/HeroDoodle";
import { HeroIllustration } from "@/components/home/HeroIllustration";
import { LANDING_HERO } from "@/lib/home/landing";

export function LandingHero({ bioTouchClass = "" }: { bioTouchClass?: string }) {
  return (
    <>
      <section className={`${CONTAINER} pt-36 pb-16 md:pt-44 md:pb-20`}>
        <HeroIllustration alt={LANDING_HERO.illustration.alt} />

        <h1
          className="rise mx-auto mt-10 max-w-[20ch] font-primary text-h1 text-balance md:mt-12 md:max-w-[22ch]"
          style={{ "--d": "80ms" } as CSSProperties}
        >
          I design{" "}
          <em className="italic">emotionally attuned,</em>{" "}
          <em className="italic">psychology-driven</em> solutions for{" "}
          <strong className="font-semibold">complex care systems.</strong>
        </h1>

        <div
          className={`rise relative mx-auto mt-8 max-w-[52ch] md:mt-10 ${bioTouchClass}`.trim()}
          style={{ "--d": "160ms" } as CSSProperties}
        >
          <p className="font-secondary text-base leading-7 text-ink-muted text-pretty md:text-body-lg md:leading-8">
            {LANDING_HERO.bio}
          </p>
          <HeroDoodle className="pointer-events-none absolute -right-2 -bottom-6 size-12 opacity-90 md:-right-8 md:size-14" />
        </div>
      </section>

      <p
        role="presentation"
        className="w-full border-t border-ink/10"
      />
    </>
  );
}