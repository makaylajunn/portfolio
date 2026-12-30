"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { LANDING_CONTAINER } from "@/components/case-study/shared";
import { HeroHeadline, usePrefersNoHover } from "@/components/home/HeroHeadline";
import { HeroSubtextIllustration } from "@/components/home/HeroSubtextIllustration";
import { MediaPlaceholder } from "@/components/home/MediaPlaceholder";
import { LANDING_HERO } from "@/lib/home/landing";
import { playStickerBounce } from "@/lib/stickerBounce";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Matches `.landing-hero-grid` pointer layout in globals.css */
function useLandingHeroDesktopPointer() {
  const [desktopPointer, setDesktopPointer] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (min-width: 64rem)");
    const apply = () => setDesktopPointer(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return desktopPointer;
}

function HeroBioSubtext({ touchClass }: { touchClass: string }) {
  const noHover = usePrefersNoHover();

  let className =
    "landing-hero-bio relative min-w-0 text-pretty font-secondary";
  let style: CSSProperties | undefined;

  if (noHover === null || noHover) {
    className += ` text-ink-muted hero-subtext-touch text-base leading-[1.6] md:text-body-lg md:leading-8 ${touchClass}`;
  } else {
    className +=
      " hero-subtext-hover rise landing-hero-bio--pointer text-body-lg leading-[var(--text-body-lg--line-height)]";
    style = { "--d": "150ms" } as CSSProperties;
  }

  return (
    <p
      className={className}
      style={style}
    >
      {LANDING_HERO.bioSegments.map((segment, index) =>
        segment.strong ? (
          <strong key={index} className="font-semibold">
            {segment.text}
          </strong>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </p>
  );
}

/** Touch: portrait leads (step 0); subtext fades after tagline intro (step 1). */
export function LandingHero({
  portraitTouchClass = "",
  bioTouchClass = "",
}: {
  portraitTouchClass?: string;
  bioTouchClass?: string;
}) {
  const { portrait } = LANDING_HERO;
  const desktopPointer = useLandingHeroDesktopPointer();
  const portraitBounceRef = useRef<HTMLSpanElement>(null);

  return (
    <section
      aria-label="Introduction"
      className={`${LANDING_CONTAINER} landing-hero landing-hero-grid @container flex min-h-0 w-full flex-col justify-center py-4 lg:flex-1 lg:py-8`}
    >
      <div
        className={`home-hero-portrait landing-hero-portrait-slot w-full max-w-[5.5rem] shrink-0 sm:max-w-[6.5rem] lg:max-w-[9.75rem] ${portraitTouchClass}`.trim()}
      >
        {portrait.src ? (
          <button
            type="button"
            onClick={() => playStickerBounce(portraitBounceRef.current)}
            aria-label={portrait.alt}
            data-name="hero-portrait-sticker"
            className="hero-sticker-button relative block aspect-[194/272] w-full cursor-pointer rounded-control border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep"
          >
            <span
              ref={portraitBounceRef}
              className="hero-sticker-bounce-target relative block size-full"
            >
              <Image
                src={portrait.src}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 156px, 88px"
                className="pointer-events-none select-none object-contain object-top"
                draggable={false}
              />
            </span>
          </button>
        ) : (
          <MediaPlaceholder
            image={portrait}
            sizes="(min-width: 1024px) 220px, 88px"
            priority
          />
        )}
      </div>

      <div className="landing-hero-headline-slot w-full min-w-0">
        <HeroHeadline landingLayout={desktopPointer} />
      </div>

      <div className="landing-hero-bio-slot min-w-0">
        <div className="landing-hero-bio-row">
          <HeroBioSubtext touchClass={bioTouchClass} />
          <HeroSubtextIllustration touchClass={bioTouchClass} />
        </div>
      </div>
    </section>
  );
}