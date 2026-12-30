"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type ReactNode,
} from "react";

import { LANDING_HERO } from "@/lib/home/landing";
import {
  HERO_TOUCH_INTRO_COMPLETE,
  dispatchHeroTouchIntroComplete,
  resetHeroTouchIntroComplete,
  shouldSkipTouchIntro,
  subscribeHeroTouchIntroComplete,
  subscribeTouchLandingReveal,
} from "@/lib/touchIntroState";
import happySvg from "./happy.svg";
import nervousSvg from "./nervous.svg";
import sadSvg from "./sad.svg";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Touch / reduced-motion tagline: one centered phrase per line (5 lines, 4 stages). */
const TOUCH_SOLUTIONS_LINE = "solutions for";
const TOUCH_COMPLEX_REGULATED_LINE = "complex, regulated";
const TOUCH_SYSTEMS_LINE = "systems.";

type HeroEmotion = "happy" | "nervous" | "sad";

/** Next 16 + Turbopack: SVG imports are `{ src, width, height }`, not plain strings. */
function staticAssetSrc(imported: string | { src: string }): string {
  return typeof imported === "string" ? imported : imported.src;
}

const HERO_EMOTION_SRC: Record<HeroEmotion, string> = {
  happy: staticAssetSrc(happySvg),
  nervous: staticAssetSrc(nervousSvg),
  sad: staticAssetSrc(sadSvg),
};

/** Hero attuned faces. Hover sizes match the cluster above “emotionally attuned”: happy largest, nervous medium, sad smallest. */
const ATTUNED_EMOTION_SIZE_HOVER_HAPPY = "size-[4.14rem] sm:size-[4.554rem]";
const ATTUNED_EMOTION_SIZE_HOVER_NERVOUS = "size-[3.312rem] sm:size-[3.726rem]";
const ATTUNED_EMOTION_SIZE_HOVER_SAD = "size-[2.9rem] sm:size-[3.26rem]";
/** Touch faces, in em so they stay in proportion with the tagline. 15% under the previous touch scale. max-w-none keeps them from collapsing inside the absolute cluster. */
const ATTUNED_EMOTION_SIZE_INTRO_HAPPY = "size-[1.4875em] max-w-none rotate-[8deg]";
const ATTUNED_EMOTION_SIZE_INTRO_SAD = "size-[0.918em] max-w-none -rotate-12";
const ATTUNED_EMOTION_SIZE_INTRO_NERVOUS = "size-[1.343em] max-w-none -rotate-6";

function HeroEmotionIcon({
  emotion,
  className = "",
}: {
  emotion: HeroEmotion;
  className?: string;
}) {
  return (
    <img
      src={HERO_EMOTION_SRC[emotion]}
      alt=""
      aria-hidden
      draggable={false}
      className={`block shrink-0 object-contain ${className}`}
    />
  );
}

export const HERO_READ_STEP_MS = 520;
export {
  HERO_TOUCH_INTRO_COMPLETE,
  dispatchHeroTouchIntroComplete,
  subscribeHeroTouchIntroComplete,
};
/** Touch-only headline intro pacing (20% faster than baseline). */
const TOUCH_INTRO_SPEED = 0.8;
const touchMs = (ms: number) => Math.round(ms * TOUCH_INTRO_SPEED);
const INTRO_STEP_MS = touchMs(520);
const COMPLEX_RECEDE_MS = touchMs(560);
/** Matches `.hero-touch-intro .hero-emoji-pop--anim` (0.576s, no stagger). */
const TOUCH_EMOJI_POP_MS = 576;
/** Faces start with “psychology-driven”; the next phrase waits until the pop finishes. */
const SOLUTIONS_AFTER_PSYCH_MS = TOUCH_EMOJI_POP_MS + touchMs(80);
/** Full 30-char jump wave finishes at ~1157ms (29 * 24ms + 461ms); hold 1200ms before receding. */
const COMPLEX_INTRO_MS = 1200;
/** Portrait is visible before the tagline intro begins. */
const PORTRAIT_LEAD_MS = touchMs(520);

export function usePrefersNoHover() {
  const [noHover, setNoHover] = useState<boolean | null>(null);

  useIsomorphicLayoutEffect(() => {
    const mq = window.matchMedia("(hover: none)");
    const apply = () => setNoHover(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return noHover;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState<boolean | null>(null);

  useIsomorphicLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return reduced;
}

function HeroHeadlineStatic({ landingLayout = false }: { landingLayout?: boolean }) {
  const {
    headlineLead,
    headlineItalic,
    headlineBridge,
    headlineBold,
  } = LANDING_HERO;

  const touchStackClass =
    "mx-auto font-primary text-h1 max-md:text-center md:text-balance";

  if (!landingLayout) {
    return (
      <h1
        className={`landing-hero-headline hero-touch-intro ${touchStackClass} w-full max-w-full md:max-w-[22ch] md:text-center`}
      >
        <span className="block whitespace-nowrap">{headlineLead}</span>
        <span className="block whitespace-nowrap">
          <span className="hero-marker mx-0.5 inline-block">
            <span aria-hidden className="hero-marker__ink hero-marker__ink--hold" />
            <em className="relative italic">{headlineItalic[0]}</em>
          </span>
        </span>
        <span className="block whitespace-nowrap">{TOUCH_SOLUTIONS_LINE}</span>
        <span className="block whitespace-nowrap">
          <strong className="font-semibold">{TOUCH_COMPLEX_REGULATED_LINE}</strong>
        </span>
        <span className="block whitespace-nowrap">
          <strong className="font-semibold">{TOUCH_SYSTEMS_LINE}</strong>
        </span>
      </h1>
    );
  }

  return (
    <h1
      className={
        landingLayout
          ? "landing-hero-headline mx-0 max-w-none text-left font-primary lg:text-landing-tagline text-pretty lg:leading-[1.4] tracking-normal"
          : "mx-auto max-w-[22ch] text-center font-primary text-h1 text-balance"
      }
    >
      {landingLayout ? (
        <>
          <LandingDesktopTaglineLine>
            {headlineLead}{" "}
            <span className="hero-marker mx-0.5 inline-block">
              <span aria-hidden className="hero-marker__ink hero-marker__ink--hold" />
              <em className="relative italic">{headlineItalic[0]}</em>
            </span>
          </LandingDesktopTaglineLine>
          <LandingDesktopTaglineLine>
            {headlineBridge}{" "}
            <strong className="font-semibold whitespace-nowrap">
              {DESKTOP_COMPLEX_LINE_A}
            </strong>
          </LandingDesktopTaglineLine>
          <LandingDesktopTaglineLine>
            <strong className="font-semibold whitespace-nowrap">
              {DESKTOP_COMPLEX_LINE_B}
            </strong>
          </LandingDesktopTaglineLine>
        </>
      ) : (
        <>
          {headlineLead}{" "}
          <span className="hero-marker mx-0.5 inline-block">
            <span aria-hidden className="hero-marker__ink hero-marker__ink--hold" />
            <em className="relative italic">{headlineItalic[0]}</em>
          </span>{" "}
          {headlineBridge}{" "}
          <strong className="font-semibold">{headlineBold}</strong>
        </>
      )}
    </h1>
  );
}

/** Matches `md:hidden` phrase breaks in the hover headline (one phrase per line). */
function useHeroPhraseStacked() {
  const [stacked, setStacked] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const mq = window.matchMedia("(max-width: 47.999rem)");
    const apply = () => setStacked(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return stacked;
}

export function ReadChunk({
  index,
  reading,
  visible,
  children,
  className = "",
}: {
  index?: number;
  reading?: boolean;
  visible?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const on =
    visible !== undefined ? visible : Boolean(reading);
  return (
    <span
      className={`hero-read-chunk ${on ? "hero-read-chunk--on" : ""} ${className}`}
      style={
        index !== undefined
          ? ({ "--read-i": index } as CSSProperties)
          : undefined
      }
    >
      {children}
    </span>
  );
}

function EmojiPop({
  className = "",
  popI,
  pinned,
  animate = true,
  children,
}: {
  className?: string;
  popI: number;
  pinned: boolean;
  animate?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!pinned || !animate) return;
    const root = ref.current;
    if (!root) return;

    let cancelled = false;
    let frame = 0;
    const arm = () => {
      frame = requestAnimationFrame(() => {
        if (!cancelled) setPlay(true);
      });
    };

    const imgs = [...root.querySelectorAll("img")];
    const pending = imgs.filter((img) => !img.complete || img.naturalWidth === 0);
    if (pending.length === 0) {
      arm();
    } else {
      let left = pending.length;
      const done = () => {
        left -= 1;
        if (left <= 0) arm();
      };
      pending.forEach((img) => {
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [pinned, animate]);

  const shownStatic = pinned && !animate;

  return (
    <span
      ref={ref}
      className={`hero-emoji-pop relative inline-block ${
        shownStatic
          ? "hero-emoji-pop--shown"
          : play
            ? "hero-emoji-pop--shown hero-emoji-pop--anim"
            : ""
      } ${className}`}
      style={{ "--pop-i": popI } as CSSProperties}
    >
      {children}
    </span>
  );
}

function PsychologyPhraseHover({
  index,
  reading,
  stacked = false,
  onStackedFaces,
}: {
  index: number;
  reading: boolean;
  stacked?: boolean;
  onStackedFaces?: (show: boolean) => void;
}) {
  const [burst, setBurst] = useState(0);
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const exitDone = useRef(0);

  const [run, setRun] = useState(false);
  const [hold, setHold] = useState(false);
  const [reverse, setReverse] = useState(false);
  const hoveringRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const popWrap = (extra: string) =>
    `hero-emoji-pop relative hero-emoji-pop--shown ${
      phase === "out" ? "hero-emoji-pop--exit" : "hero-emoji-pop--anim"
    } ${extra}`;

  const beginReverse = () => {
    setHold(false);
    setRun(false);
    setReverse(false);
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setReverse(true);
      });
    });
  };

  const playHighlight = () => {
    hoveringRef.current = true;
    setReverse(false);
    setHold(false);
    setRun(false);
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setRun(true);
      });
    });
  };

  const resetHighlight = () => {
    hoveringRef.current = false;
    if (hold) {
      beginReverse();
    }
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const onInkAnimationEnd = (e: AnimationEvent<HTMLSpanElement>) => {
    if (e.animationName.includes("hero-marker-draw")) {
      setRun(false);
      if (hoveringRef.current) setHold(true);
      else beginReverse();
      return;
    }
    if (e.animationName.includes("hero-marker-undraw")) {
      setReverse(false);
    }
  };

  const activate = () => {
    playHighlight();
    if (stacked) {
      onStackedFaces?.(true);
      return;
    }
    setPhase("in");
    setBurst((b) => b + 1);
    exitDone.current = 0;
  };

  const deactivate = () => {
    resetHighlight();
    if (stacked) {
      onStackedFaces?.(false);
      return;
    }
    if (phase === "in") setPhase("out");
  };

  const onPopAnimEnd = () => {
    if (phase !== "out") return;
    exitDone.current += 1;
    if (exitDone.current >= 3) setPhase("idle");
  };

  return (
    <ReadChunk index={index} reading={reading}>
      <span
        tabIndex={0}
        className="hero-marker group/psychology relative mx-0.5 inline-block cursor-pointer rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-slate-deep/40"
        onMouseEnter={activate}
        onMouseLeave={deactivate}
        onFocus={activate}
        onBlur={deactivate}
      >
        <span
          aria-hidden
          className={`hero-marker__ink ${run ? "hero-marker__ink--run" : ""} ${hold ? "hero-marker__ink--hold" : ""} ${reverse ? "hero-marker__ink--reverse" : ""}`}
          onAnimationEnd={onInkAnimationEnd}
        />
        <em className="relative italic">psychology-driven</em>
        {!stacked && phase !== "idle" ? (
          <span
            key={burst}
            aria-hidden
            className="hero-attuned-emoji-cluster pointer-events-none absolute bottom-[calc(100%-0.1rem)] left-1/2 z-10 flex -translate-x-1/2 items-end gap-2"
          >
            <span
              className={popWrap("")}
              style={{ "--pop-i": 0 } as CSSProperties}
              onAnimationEnd={onPopAnimEnd}
            >
              <HeroEmotionIcon
                emotion="sad"
                className={`${ATTUNED_EMOTION_SIZE_HOVER_SAD} -rotate-[16deg]`}
              />
            </span>
            <span
              className={popWrap("mb-7 sm:mb-8")}
              style={{ "--pop-i": 1 } as CSSProperties}
              onAnimationEnd={onPopAnimEnd}
            >
              <HeroEmotionIcon emotion="happy" className={ATTUNED_EMOTION_SIZE_HOVER_HAPPY} />
            </span>
            <span
              className={popWrap("mb-1.5")}
              style={{ "--pop-i": 2 } as CSSProperties}
              onAnimationEnd={onPopAnimEnd}
            >
              <HeroEmotionIcon
                emotion="nervous"
                className={`${ATTUNED_EMOTION_SIZE_HOVER_NERVOUS} rotate-6`}
              />
            </span>
          </span>
        ) : null}
      </span>
    </ReadChunk>
  );
}

function PsychologyPhraseIntro({
  visible,
  highlightPinned,
  animate = true,
}: {
  visible: boolean;
  highlightPinned: boolean;
  animate?: boolean;
}) {
  const [run, setRun] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const played = useRef(!animate);

  useEffect(() => {
    if (!animate) {
      played.current = true;
      return;
    }
    if (!visible || played.current) return;
    played.current = true;
    const frame = requestAnimationFrame(() => setRun(true));
    return () => cancelAnimationFrame(frame);
  }, [animate, visible]);

  const onInkAnimationEnd = (e: AnimationEvent<HTMLSpanElement>) => {
    if (e.animationName.includes("hero-marker-draw")) {
      setRun(false);
      setDrawn(true);
    }
  };

  const isRunning = animate && run;
  const isHeld = (!animate && highlightPinned) || drawn;

  return (
    <ReadChunk visible={visible}>
      <span className="hero-marker mx-0.5 inline-block">
        <span
          aria-hidden
          className={`hero-marker__ink ${isRunning ? "hero-marker__ink--run" : ""} ${isHeld ? "hero-marker__ink--hold" : ""}`}
          onAnimationEnd={onInkAnimationEnd}
        />
        <em className="relative italic">psychology-driven</em>
      </span>
    </ReadChunk>
  );
}

/** No-hover faces beside "I design": large happy, smaller sad tucked beside it, nervous on the right. */
function TouchTaglineFaces({
  pinned,
  animate = true,
}: {
  pinned: boolean;
  animate?: boolean;
}) {
  if (!pinned) return null;

  return (
    <span aria-hidden>
      <span className="pointer-events-none absolute right-[calc(100%+0.7em)] bottom-[0.15em] z-10">
        <span className="relative block w-[1.4875em]">
          <EmojiPop popI={0} pinned={pinned} animate={animate}>
            <HeroEmotionIcon emotion="happy" className={ATTUNED_EMOTION_SIZE_INTRO_HAPPY} />
          </EmojiPop>
          <span className="absolute top-[50%] left-[50%]">
            <EmojiPop popI={1} pinned={pinned} animate={animate}>
              <HeroEmotionIcon emotion="sad" className={ATTUNED_EMOTION_SIZE_INTRO_SAD} />
            </EmojiPop>
          </span>
        </span>
      </span>
      {/* Sad hangs 0.174em below the happy box; match that bottom. */}
      <span className="pointer-events-none absolute bottom-[calc(0.15em-0.174em)] left-[calc(100%+0.55em)] z-10">
        <EmojiPop popI={2} pinned={pinned} animate={animate}>
          <HeroEmotionIcon emotion="nervous" className={ATTUNED_EMOTION_SIZE_INTRO_NERVOUS} />
        </EmojiPop>
      </span>
    </span>
  );
}

const COMPLEX_CARE_TEXT = "complex, regulated systems.";
/** Mobile / narrow hover stack: keep original 2-line order ("complex, regulated" / "systems."). */
const COMPLEX_CARE_LINE_A = "complex, regulated";
const COMPLEX_CARE_LINE_B = "systems.";
const COMPLEX_CARE_B_START = COMPLEX_CARE_TEXT.indexOf(COMPLEX_CARE_LINE_B);
/** Desktop landing tagline (Figma 2618:17565): "solutions for complex," / "regulated systems." */
const DESKTOP_COMPLEX_LINE_A = "complex,";
const DESKTOP_COMPLEX_LINE_B = "regulated systems.";
const DESKTOP_COMPLEX_B_START = COMPLEX_CARE_TEXT.indexOf(DESKTOP_COMPLEX_LINE_B);

function ComplexCareJumpLetters({
  text,
  indexOffset = 0,
}: {
  text: string;
  indexOffset?: number;
}) {
  return text.split("").map((char, i) => (
    <span
      key={`${char}-${indexOffset + i}`}
      className="hero-jump-letter inline-block"
      style={{ "--jump-i": indexOffset + i } as CSSProperties}
    >
      {char === " " ? "\u00a0" : char}
    </span>
  ));
}

function useComplexCareIntroPhase(playOnce: boolean, visible: boolean) {
  const [afterEngage, setAfterEngage] = useState<"none" | "receding" | "idle">("none");
  const started = useRef(false);

  useEffect(() => {
    if (!playOnce || !visible || started.current) return;
    started.current = true;
    const recedeTimer = setTimeout(
      () => setAfterEngage("receding"),
      COMPLEX_INTRO_MS,
    );
    const idleTimer = setTimeout(
      () => setAfterEngage("idle"),
      COMPLEX_INTRO_MS + COMPLEX_RECEDE_MS,
    );
    return () => {
      clearTimeout(recedeTimer);
      clearTimeout(idleTimer);
    };
  }, [playOnce, visible]);

  const active = playOnce && visible;
  const phase: "idle" | "engaged" | "receding" = !active
    ? "idle"
    : afterEngage === "none"
      ? "engaged"
      : afterEngage;

  const strongClass = `hero-complex relative inline-block font-semibold ${phase === "engaged" ? "hero-complex--engaged" : ""} ${phase === "receding" ? "hero-complex--receding" : ""}`;

  return { phase, strongClass };
}

function ComplexCarePhraseHover({
  index,
  reading,
  multiline = false,
  desktopWithBridge = false,
}: {
  index: number;
  reading: boolean;
  multiline?: boolean;
  desktopWithBridge?: boolean;
}) {
  const [phase, setPhase] = useState<"idle" | "engaged" | "receding">("idle");
  const recedeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const engage = () => {
    if (recedeTimer.current) clearTimeout(recedeTimer.current);
    setPhase("engaged");
  };

  const recede = () => {
    if (phase === "idle") return;
    setPhase("receding");
    if (recedeTimer.current) clearTimeout(recedeTimer.current);
    recedeTimer.current = setTimeout(() => setPhase("idle"), 560);
  };

  useEffect(
    () => () => {
      if (recedeTimer.current) clearTimeout(recedeTimer.current);
    },
    [],
  );

  const strongClass = `hero-complex relative inline-block cursor-pointer font-semibold whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-slate-deep/35 ${phase === "engaged" ? "hero-complex--engaged" : ""} ${phase === "receding" ? "hero-complex--receding" : ""}`;

  const shine = (
    <span
      aria-hidden
      className="hero-complex__shine-wrap pointer-events-none absolute inset-0 -z-10 rounded-sm"
    >
      <span className="hero-shine absolute inset-0 rounded-sm" />
    </span>
  );

  if (desktopWithBridge) {
    return (
      <>
        <LandingDesktopTaglineLine>
          <ReadChunk index={2} reading={reading}>
            solutions for{" "}
          </ReadChunk>
          <ReadChunk index={index} reading={reading}>
            <strong
              tabIndex={0}
              className={strongClass}
              onMouseEnter={engage}
              onMouseLeave={recede}
              onFocus={engage}
              onBlur={recede}
            >
              {shine}
              <ComplexCareJumpLetters text={DESKTOP_COMPLEX_LINE_A} indexOffset={0} />
            </strong>
          </ReadChunk>
        </LandingDesktopTaglineLine>
        <LandingDesktopTaglineLine>
          <ReadChunk index={index} reading={reading}>
            <strong
              tabIndex={-1}
              className={strongClass}
              onMouseEnter={engage}
              onMouseLeave={recede}
            >
              {shine}
              <ComplexCareJumpLetters
                text={DESKTOP_COMPLEX_LINE_B}
                indexOffset={DESKTOP_COMPLEX_B_START}
              />
            </strong>
          </ReadChunk>
        </LandingDesktopTaglineLine>
      </>
    );
  }

  if (multiline) {
    return (
      <>
        <HoverPhrase>
          <ReadChunk index={index} reading={reading}>
            <strong
              tabIndex={0}
              className={strongClass}
              onMouseEnter={engage}
              onMouseLeave={recede}
              onFocus={engage}
              onBlur={recede}
            >
              {shine}
              <ComplexCareJumpLetters text={COMPLEX_CARE_LINE_A} indexOffset={0} />
            </strong>
          </ReadChunk>
        </HoverPhrase>
        <HoverPhrase trailing={false}>
          <ReadChunk index={index} reading={reading}>
            <strong
              tabIndex={-1}
              className={strongClass}
              onMouseEnter={engage}
              onMouseLeave={recede}
            >
              <ComplexCareJumpLetters
                text={COMPLEX_CARE_LINE_B}
                indexOffset={COMPLEX_CARE_B_START}
              />
            </strong>
          </ReadChunk>
        </HoverPhrase>
      </>
    );
  }

  return (
    <ReadChunk index={index} reading={reading}>
      <strong
        tabIndex={0}
        className={strongClass}
        onMouseEnter={engage}
        onMouseLeave={recede}
        onFocus={engage}
        onBlur={recede}
      >
        {shine}
        <ComplexCareJumpLetters text={COMPLEX_CARE_TEXT} indexOffset={0} />
      </strong>
    </ReadChunk>
  );
}

/** Touch lines 4–5: reveal and animate "complex, regulated" + "systems." together with zero delay. */
function TouchComplexSystemsIntro({
  visible,
  playOnce,
}: {
  visible: boolean;
  playOnce: boolean;
}) {
  const { strongClass } = useComplexCareIntroPhase(playOnce, visible);
  const animating = playOnce && visible;
  const strongIdle = "hero-complex relative inline-block font-semibold";

  const shine = (
    <span
      aria-hidden
      className="hero-complex__shine-wrap pointer-events-none absolute inset-0 -z-10 rounded-sm"
    >
      <span className="hero-shine absolute inset-0 rounded-sm" />
    </span>
  );

  return (
    <>
      <TouchPhraseLine>
        <ReadChunk visible={visible}>
          <strong className={animating ? strongClass : strongIdle}>
            {animating ? (
              <>
                {shine}
                <ComplexCareJumpLetters text={COMPLEX_CARE_LINE_A} indexOffset={0} />
              </>
            ) : (
              TOUCH_COMPLEX_REGULATED_LINE
            )}
          </strong>
        </ReadChunk>
      </TouchPhraseLine>
      <TouchPhraseLine>
        <ReadChunk visible={visible}>
          <strong className={animating ? strongClass : strongIdle}>
            {animating ? (
              <>
                {shine}
                <ComplexCareJumpLetters
                  text={COMPLEX_CARE_LINE_B}
                  indexOffset={COMPLEX_CARE_B_START}
                />
              </>
            ) : (
              TOUCH_SYSTEMS_LINE
            )}
          </strong>
        </ReadChunk>
      </TouchPhraseLine>
    </>
  );
}

const h1Class =
  "mx-auto max-w-[920px] font-primary text-h1 leading-[1.32] text-pretty md:text-balance md:leading-[1.38]";

/** Desktop landing hero (pointer): fixed three-line tagline — see landing-spec. */
function LandingDesktopTaglineLine({ children }: { children: ReactNode }) {
  return (
    <span className="hero-landing-tagline-line block w-full max-w-full">
      {children}
    </span>
  );
}

/** One tagline phrase. Below `md` these stack and never break internally. */
function HoverPhrase({
  children,
  trailing = true,
}: {
  children: ReactNode;
  trailing?: boolean;
}) {
  return (
    <>
      <span className="hero-hover-phrase max-md:whitespace-nowrap">{children}</span>
      {trailing ? (
        <>
          <span aria-hidden className="hidden md:inline">
            {" "}
          </span>
          <br className="md:hidden" aria-hidden />
        </>
      ) : null}
    </>
  );
}

/** No-hover hero. The wrapper is the size container; `.hero-touch-intro` scales to it. */
const h1TouchClass = "w-full font-primary";

function TouchPhraseLine({ children }: { children: ReactNode }) {
  return (
    <span className="block w-full max-w-full whitespace-nowrap text-center">
      {children}
    </span>
  );
}

function HeroHeadlineHover({
  pending = false,
  landingLayout = false,
}: {
  pending?: boolean;
  landingLayout?: boolean;
}) {
  const narrowStacked = useHeroPhraseStacked();
  const phraseBreakStack = narrowStacked;
  const [psychologyFaces, setPsychologyFaces] = useState(false);

  const headlineClass = landingLayout
    ? `landing-hero-headline mx-0 max-w-none font-primary lg:text-landing-tagline text-pretty lg:leading-[1.4] tracking-normal hero-hover-stack rise ${pending ? "hero-touch-pending" : ""}`
    : `landing-hero-headline ${h1Class} hero-hover-stack rise ${pending ? "hero-touch-pending" : ""}`;

  if (landingLayout) {
    return (
      <h1 className={headlineClass}>
        <LandingDesktopTaglineLine>
          <ReadChunk index={0} reading={false}>
            I design{" "}
          </ReadChunk>
          <PsychologyPhraseHover index={1} reading={false} stacked={false} />
        </LandingDesktopTaglineLine>
        <ComplexCarePhraseHover index={3} reading={false} desktopWithBridge />
      </h1>
    );
  }

  return (
    <h1 className={headlineClass}>
      <HoverPhrase>
        <span className="relative inline-block">
          <ReadChunk index={0} reading={false}>
            I design
          </ReadChunk>
          {narrowStacked ? <TouchTaglineFaces pinned={psychologyFaces} /> : null}
        </span>
      </HoverPhrase>
      <HoverPhrase>
        <PsychologyPhraseHover
          index={1}
          reading={false}
          stacked={narrowStacked}
          onStackedFaces={setPsychologyFaces}
        />
      </HoverPhrase>
      {phraseBreakStack ? (
        <>
          <HoverPhrase>
            <ReadChunk index={2} reading={false}>
              solutions for
            </ReadChunk>
          </HoverPhrase>
          <ComplexCarePhraseHover index={3} reading={false} multiline />
        </>
      ) : (
        <HoverPhrase trailing={false}>
          <ReadChunk index={2} reading={false}>
            solutions for
          </ReadChunk>{" "}
          <ComplexCarePhraseHover index={3} reading={false} />
        </HoverPhrase>
      )}
    </h1>
  );
}

function HeroHeadlineTouchIntro({
  landingLayout = false,
}: {
  landingLayout?: boolean;
}) {
  const [settled, setSettled] = useState(
    () => shouldSkipTouchIntro() || window.scrollY > 48,
  );
  /** 1–4: one phrase per stage (lines 4–5 reveal and animate together as one phrase). */
  const [stage, setStage] = useState(() => (settled ? 4 : 0));
  const [emojiPinned, setEmojiPinned] = useState(() => settled);
  const [playComplex, setPlayComplex] = useState(false);

  useEffect(() => {
    if (settled) {
      dispatchHeroTouchIntroComplete();
      return;
    }

    resetHeroTouchIntroComplete();

    const timers: ReturnType<typeof setTimeout>[] = [];
    const schedule = (ms: number, fn: () => void) => {
      timers.push(setTimeout(fn, ms));
    };

    const unsubReveal = subscribeTouchLandingReveal(() => {
      timers.forEach(clearTimeout);
      timers.length = 0;
      setSettled(true);
      setStage(4);
      setEmojiPinned(true);
      setPlayComplex(false);
    });

    Object.values(HERO_EMOTION_SRC).forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    let t = PORTRAIT_LEAD_MS;
    schedule(t, () => setStage(1));
    t += INTRO_STEP_MS;
    schedule(t, () => {
      setStage(2);
      setEmojiPinned(true);
    });
    t += SOLUTIONS_AFTER_PSYCH_MS;
    schedule(t, () => setStage(3));
    t += INTRO_STEP_MS;
    schedule(t, () => {
      setStage(4);
      setPlayComplex(true);
    });
    t += COMPLEX_INTRO_MS + COMPLEX_RECEDE_MS;
    schedule(t, () => dispatchHeroTouchIntroComplete());

    return () => {
      unsubReveal();
      timers.forEach(clearTimeout);
    };
  }, [settled]);

  const showLine = (line: 1 | 2 | 3 | 4) => stage >= line;

  return (
    <div
      className={`landing-hero-headline @container w-full max-w-full ${landingLayout ? "max-w-none pl-0 lg:pl-0" : "mx-auto"}`}
    >
      <h1
        className={`${h1TouchClass} hero-touch-intro ${settled ? "hero-touch-intro--settled" : ""} w-full max-w-full`}
      >
        <TouchPhraseLine>
          <span className="relative inline-block">
            <ReadChunk visible={showLine(1)}>I design</ReadChunk>
            <TouchTaglineFaces pinned={emojiPinned} animate={!settled} />
          </span>
        </TouchPhraseLine>
        <TouchPhraseLine>
          <PsychologyPhraseIntro
            visible={showLine(2)}
            highlightPinned={stage >= 2}
            animate={!settled}
          />
        </TouchPhraseLine>
        <TouchPhraseLine>
          <ReadChunk visible={showLine(3)}>{TOUCH_SOLUTIONS_LINE}</ReadChunk>
        </TouchPhraseLine>
        <TouchComplexSystemsIntro
          visible={showLine(4)}
          playOnce={playComplex}
        />
      </h1>
    </div>
  );
}

export function HeroHeadline({
  landingLayout = false,
}: {
  /** Two-column landing hero: stack phrases so the complex line wraps in the narrow column. */
  landingLayout?: boolean;
} = {}) {
  const noHover = usePrefersNoHover();
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion === true) {
    return <HeroHeadlineStatic landingLayout={landingLayout} />;
  }

  if (noHover === null || reducedMotion === null) {
    return <HeroHeadlineHover pending landingLayout={landingLayout} />;
  }

  if (noHover) return <HeroHeadlineTouchIntro landingLayout={landingLayout} />;
  return <HeroHeadlineHover landingLayout={landingLayout} />;
}
