"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { CONTAINER } from "@/components/case-study/shared";
import { HeroHeadline, usePrefersNoHover } from "@/components/home/HeroHeadline";
import { MediaPlaceholder } from "@/components/home/MediaPlaceholder";
import { LANDING_HERO } from "@/lib/home/landing";

function HeroBioSubtext({ touchClass }: { touchClass: string }) {
  const noHover = usePrefersNoHover();

  const shared =
    "relative max-w-[52ch] text-pretty font-secondary text-ink-muted lg:max-w-none";

  let className = shared;
  let style: CSSProperties | undefined;

  if (noHover === null || noHover) {
    className += ` hero-subtext-touch ${touchClass}`;
  } else {
    className += " hero-subtext-hover rise";
    style = { "--d": "150ms" } as CSSProperties;
  }

  return (
    <p
      className={`${className} text-base leading-7 md:text-body-lg md:leading-8`}
      style={style}
    >
      {LANDING_HERO.bio}
    </p>
  );
}

export function LandingHero({ bioTouchClass = "" }: { bioTouchClass?: string }) {
  const { portrait, mascot } = LANDING_HERO;

  return (
    <section
      aria-label="Introduction"
      className={`${CONTAINER} landing-hero @container flex min-h-0 w-full flex-1 flex-col justify-center gap-10 py-6 md:gap-14 lg:gap-16 lg:py-8`}
    >
      <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,13.75rem)_minmax(0,1fr)] lg:gap-10">
        <div className="home-hero-portrait mx-auto w-full max-w-56 shrink-0 lg:mx-0 lg:max-w-[13.75rem]">
          {portrait.src ? (
            <div className="relative aspect-[220/291] w-full overflow-hidden">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                priority
                sizes="(min-width: 1024px) 220px, 56vw"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <MediaPlaceholder
              image={portrait}
              sizes="(min-width: 1024px) 220px, 56vw"
              priority
            />
          )}
        </div>

        <div className="landing-hero-headline w-full min-w-0 overflow-x-clip lg:overflow-visible">
          <HeroHeadline landingLayout />
        </div>
      </div>

      <div className="grid w-full grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,9.8125rem)] lg:gap-10">
        <HeroBioSubtext touchClass={bioTouchClass} />
        <div className="relative mx-auto hidden h-[5.1875rem] w-[9.8125rem] shrink-0 lg:mx-0 lg:block">
          <Image
            src={mascot.src}
            alt=""
            fill
            sizes="157px"
            className="object-contain object-bottom"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}