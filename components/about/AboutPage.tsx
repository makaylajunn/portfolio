import type { CSSProperties } from "react";
import { ABOUT_HERO } from "@/lib/about";
import { AboutPageEnter } from "@/components/about/AboutPageEnter";
import { AboutStorybook } from "@/components/about/AboutStorybook";
import { ContactFooter } from "@/components/ContactFooter";
import { CONTAINER, ImageSlot } from "@/components/case-study/shared";
import { SectionLabel } from "@/components/SectionLabel";
import { SmileyIcon } from "@/components/icons/UiIcons";

/* ==========================================================================
   AboutPage — original editorial hero collage + responsive mobile order
   ========================================================================== */

export function AboutPage() {
  return (
    <AboutPageEnter
      hero={<Hero />}
      narrative={<AboutStorybook />}
      footer={<ContactFooter variant="about" />}
    />
  );
}

function Hero() {
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

  return (
    <section className={`${CONTAINER} pt-36 pb-20 md:pt-48 md:pb-28`}>
      <SectionLabel className="rise" icon={<SmileyIcon />}>
        {ABOUT_HERO.eyebrow}
      </SectionLabel>

      {/* Mobile (< 640px): Title -> Compact centered portrait collage -> Subtext
          sm+ (640px+): Side-by-side editorial layout keeping generous desktop
          portrait proportions as long as the viewport supports two columns. */}
      <div className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-[minmax(0,1fr)_14.5rem] sm:gap-x-8 sm:gap-y-6 md:grid-cols-[minmax(0,1fr)_clamp(18rem,35vw,21.75rem)] md:gap-x-11 md:gap-y-7 lg:grid-cols-[minmax(0,1fr)_21.75rem] lg:gap-x-16 lg:gap-y-7">
        <h1
          className="rise max-w-[18ch] font-primary text-h1 text-balance sm:col-start-1 sm:row-start-1 sm:self-start md:max-w-[20ch] lg:max-w-[22ch]"
          style={d(100)}
        >
          {ABOUT_HERO.titleStart} <em>{ABOUT_HERO.titleEm}</em>
        </h1>

        <div
          className="rise relative mx-auto w-[calc(100%-2rem)] max-w-[16.5rem] min-w-0 pb-8 sm:col-start-2 sm:row-start-1 sm:row-span-2 sm:mx-0 sm:w-full sm:max-w-none sm:self-center sm:pb-6 md:pb-8 lg:pb-9"
          style={d(200)}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card bg-[#e6e3de] shadow-card">
            <ImageSlot
              image={ABOUT_HERO.photo}
              tone="from-[#f8dccb] to-[#f1bfa4]"
              sizes="(min-width: 1024px) 640px, (min-width: 768px) 52vw, 440px"
              quality={92}
              priority
            />
          </div>
          <div className="absolute bottom-0 -left-3 w-[52%] -rotate-3 rounded-image bg-white p-1.5 shadow-card-hover sm:-left-2 sm:p-2 md:-left-3 md:w-[54%] lg:-left-6">
            <div className="relative aspect-square overflow-hidden rounded-control bg-[#e6e3de]">
              <ImageSlot
                image={ABOUT_HERO.photoSecondary}
                tone="from-[#dfe8d6] to-[#c5d6b8]"
                sizes="(min-width: 1024px) 384px, (min-width: 768px) 36vw, 320px"
                quality={92}
                priority
              />
            </div>
          </div>
        </div>

        <div
          className="rise min-w-0 max-w-[54ch] space-y-4 font-secondary text-base leading-relaxed text-ink-muted text-pretty sm:col-start-1 sm:row-start-2 sm:self-start md:text-body-lg md:leading-[1.7]"
          style={d(200)}
        >
          <p className="text-ink">{ABOUT_HERO.creativeBlurb}</p>
          <p>{ABOUT_HERO.storyBlurb}</p>
          <p>{ABOUT_HERO.beliefBlurb}</p>
        </div>
      </div>
    </section>
  );
}
