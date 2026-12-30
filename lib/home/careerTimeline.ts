/**
 * Interactive career timeline data & piecewise-linear reverse-chronological axis
 * for the landing page Work Experience section.
 */

export type TimelineDate = {
  /** Calendar year (e.g. 2022). Use 2026 with `isPresent: true` for "Now". */
  year: number;
  /** 1-indexed month (1 = Jan, 12 = Dec). */
  month: number;
  isPresent?: boolean;
};

export type TimelineSpan = {
  start: TimelineDate;
  end: TimelineDate;
};

export type TimelineAxisTick = {
  id: string;
  /** Full desktop label (e.g. "Now", "2025", "2007"). */
  label: string;
  /** Compact mobile label (e.g. "Now", "’25", "’07"). */
  shortLabel: string;
  /** Numeric year anchor used for piecewise-linear interpolation. */
  yearValue: number;
  /** Calendar year used for coverage matching and dot click lookup. */
  matchYear: number;
  /** Position along the horizontal axis in [0, 100] (0 = Now, 100 = 2007). */
  percent: number;
  /** Show tick label on compact mobile screens. */
  showOnMobile?: boolean;
  /** True when there is a compressed multi-year gap immediately before this tick. */
  compressedBefore?: boolean;
};

export type CareerMilestone = {
  id: string;
  /** Short label displayed on the timeline selector tab. */
  shortTitle: string;
  /** Compact date label on the timeline selector tab. */
  shortPeriod: string;
  /** Full uppercase period displayed inside the detail panel. */
  period: string;
  /** Monogram or short code for non-CarePortal marks. */
  monogram: string;
  /** Company, organization, or chapter label in the detail header. */
  organization: string;
  /** Serif headline matching WorkProjectCard's h2 treatment. */
  headline: string;
  /** Short blurb about what Makayla was doing during this chapter. */
  summary: readonly string[];
  /** Label for the bridge callout card ("How this led to CarePortal" or "What I’m building now"). */
  bridgeLabel: string;
  /** Narrative connecting this milestone to CarePortal (or current focus after CarePortal). */
  bridgeToCarePortal: string;
  /** Skill / theme chips styled like WorkProjectCard's TopicChips. */
  highlights: readonly string[];
  /** One or more date spans highlighted simultaneously along the year ruler. */
  spans: readonly TimelineSpan[];
  /** When true, renders the full CarePortal WorkProjectCard (snapshots + scrapbook + press). */
  isCarePortal?: boolean;
  /** Optional link to the About storybook for deeper context. */
  storyHref?: string;
  storyLinkLabel?: string;
};

export type TimelineSegmentId =
  | "now"
  | "2022"
  | "2021"
  | "2020"
  | "2017"
  | "my-roots";

export type TimelineSegment = {
  id: TimelineSegmentId;
  label: string;
  milestoneIds: readonly string[];
  isCarePortal?: boolean;
};

export const DEFAULT_TIMELINE_SEGMENT_ID: TimelineSegmentId = "2022";

export const TIMELINE_SEGMENTS: readonly TimelineSegment[] = [
  { id: "now", label: "now", milestoneIds: ["sahm-mentor"] },
  { id: "2022", label: "2022", milestoneIds: ["careportal"], isCarePortal: true },
  {
    id: "2021",
    label: "2021",
    milestoneIds: ["ma-psychology", "bubble-meets", "google-ux"],
  },
  {
    id: "2020",
    label: "2020",
    milestoneIds: ["graphic-freelance", "microbiology"],
  },
  { id: "2017", label: "2017", milestoneIds: ["lab-research"] },
  { id: "my-roots", label: "my roots", milestoneIds: ["creative-roots"] },
];

export const DEFAULT_MILESTONE_ID = "careportal";

/**
 * Reverse-chronological year ticks from Now (left, 0%) to 2007 (right, 100%).
 * Years 2025..2017 are spaced evenly; 2017 → 2007 is compressed into the final segment
 * so the 2017–Now career era stays legible and spacious.
 */
export const TIMELINE_AXIS_TICKS: readonly TimelineAxisTick[] = [
  { id: "now", label: "Now", shortLabel: "Now", yearValue: 2026.5, matchYear: 2026, percent: 0, showOnMobile: true },
  { id: "2025", label: "2025", shortLabel: "’25", yearValue: 2025.5, matchYear: 2025, percent: 10, showOnMobile: true },
  { id: "2024", label: "2024", shortLabel: "’24", yearValue: 2024.5, matchYear: 2024, percent: 20 },
  { id: "2023", label: "2023", shortLabel: "’23", yearValue: 2023.5, matchYear: 2023, percent: 30 },
  { id: "2022", label: "2022", shortLabel: "’22", yearValue: 2022.5, matchYear: 2022, percent: 40, showOnMobile: true },
  { id: "2021", label: "2021", shortLabel: "’21", yearValue: 2021.5, matchYear: 2021, percent: 50 },
  { id: "2020", label: "2020", shortLabel: "’20", yearValue: 2020.5, matchYear: 2020, percent: 60, showOnMobile: true },
  { id: "2019", label: "2019", shortLabel: "’19", yearValue: 2019.5, matchYear: 2019, percent: 70 },
  { id: "2018", label: "2018", shortLabel: "’18", yearValue: 2018.5, matchYear: 2018, percent: 80 },
  { id: "2017", label: "2017", shortLabel: "’17", yearValue: 2017.5, matchYear: 2017, percent: 90, showOnMobile: true },
  {
    id: "2007",
    label: "2007",
    shortLabel: "’07",
    yearValue: 2007,
    matchYear: 2007,
    percent: 100,
    showOnMobile: true,
    compressedBefore: true,
  },
];

function toDecimalYear(date: TimelineDate): number {
  if (date.isPresent) return TIMELINE_AXIS_TICKS[0].yearValue;
  return date.year + (date.month - 1) / 12;
}

/**
 * Maps a calendar date onto [0, 100]% along the reverse-chronological axis
 * (0% = Now on the left, 100% = 2007 on the right).
 */
export function dateToAxisPercent(date: TimelineDate): number {
  const value = toDecimalYear(date);
  const first = TIMELINE_AXIS_TICKS[0];
  const last = TIMELINE_AXIS_TICKS[TIMELINE_AXIS_TICKS.length - 1];

  if (value >= first.yearValue) return first.percent;
  if (value <= last.yearValue) return last.percent;

  for (let i = 0; i < TIMELINE_AXIS_TICKS.length - 1; i++) {
    const left = TIMELINE_AXIS_TICKS[i];
    const right = TIMELINE_AXIS_TICKS[i + 1];
    if (value <= left.yearValue && value >= right.yearValue) {
      const ratio =
        (left.yearValue - value) / (left.yearValue - right.yearValue);
      return left.percent + ratio * (right.percent - left.percent);
    }
  }

  return last.percent;
}

/** Returns CSS `{ left, width }` percentages for a date span on the reverse-chronological track. */
export function spanToTrackSegment(span: TimelineSpan): {
  left: number;
  width: number;
} {
  // On a reverse-chronological axis, the more recent end date sits further left.
  const left = dateToAxisPercent(span.end);
  const right = dateToAxisPercent(span.start);
  const clampedLeft = Math.min(left, right);
  const clampedRight = Math.max(left, right);
  return {
    left: clampedLeft,
    width: Math.max(clampedRight - clampedLeft, 2.2),
  };
}

/** Checks whether a given axis tick's year falls within any of a milestone's spans. */
export function isTickInMilestone(
  tick: TimelineAxisTick,
  milestone: CareerMilestone,
): boolean {
  return milestone.spans.some((span) => {
    if (tick.id === "now") {
      return Boolean(span.end.isPresent);
    }
    return span.start.year <= tick.matchYear && tick.matchYear <= span.end.year;
  });
}

export const CAREER_MILESTONES: readonly CareerMilestone[] = [
  {
    id: "sahm-mentor",
    shortTitle: "SAHM & Mentor",
    shortPeriod: "Nov ’25 – Now",
    period: "November 2025 – Present",
    monogram: "SM",
    organization: "Family, Mentorship & Building",
    headline:
      "Full-time mom, design mentor, and hands-on builder reconnecting craft with code",
    summary: [
      "After wrapping up the multi-year platform modernization and foundations I started at CarePortal, I stepped into a dedicated season to care for my family while investing intentionally in my own growth and the next wave of designers.",
      "I mentor aspiring and early-career product designers (6 designers and counting), design systems for toddlerhood, reconnect with 2D art and singing, earn new certifications, and build interactive products end-to-end through vibe coding.",
    ],
    bridgeLabel: "Carrying CarePortal forward",
    bridgeToCarePortal:
      "Everything I built at CarePortal — from founding research ops and WCAG 2.1 AA systems to coaching junior designers into product owners — now fuels how I mentor and what I want to build next: complex, high-trust care systems that make people feel seen and supported.",
    highlights: [
      "Design Mentorship (6+ Designers)",
      "AI-Assisted Design & Code",
      "Systems Thinking",
      "2D Art & Storytelling",
      "Continuous Learning",
    ],
    spans: [
      {
        start: { year: 2025, month: 11 },
        end: { year: 2026, month: 12, isPresent: true },
      },
    ],
    storyHref: "/about",
    storyLinkLabel: "read my full story",
  },
  {
    id: "careportal",
    shortTitle: "CarePortal",
    shortPeriod: "Jun ’22 – Nov ’25",
    period: "June 2022 – November 2025",
    monogram: "CP",
    organization: "CarePortal",
    headline:
      "Design modernization of a high-trust, nationwide platform uniting communities to tackle the foster care crisis together",
    summary: [],
    bridgeLabel: "CarePortal tenure",
    bridgeToCarePortal: "",
    highlights: [],
    spans: [
      {
        start: { year: 2022, month: 6 },
        end: { year: 2025, month: 11 },
      },
    ],
    isCarePortal: true,
  },
  {
    id: "ma-psychology",
    shortTitle: "M.A. in Psychology",
    shortPeriod: "Aug ’21 – Dec ’22",
    period: "August 2021 – December 2022",
    monogram: "MA",
    organization: "Graduate Studies · Psychology",
    headline:
      "Master of Arts in Psychology — grounding product intuition in human behavior and research rigor",
    summary: [
      "While transitioning into product design and during my first months at CarePortal, I completed my M.A. in Psychology to formalize how I study cognition, motivation, emotional safety, and behavior change.",
      "Coursework in research methods, human development, and cognitive psychology sharpened how I run user interviews, spot behavioral friction, and translate human needs into clear product architecture.",
    ],
    bridgeLabel: "How this led to CarePortal",
    bridgeToCarePortal:
      "CarePortal serves families in crisis, caseworkers under pressure, and volunteers stepping into unfamiliar territory. My psychology training gave me the language and research rigor to design for emotional trust — helping lift onboarding completion and nearly double completed responses.",
    highlights: [
      "M.A. in Psychology",
      "Behavior Change",
      "Qualitative & Quantitative Research",
      "Cognitive Load & Mental Models",
      "Trauma-Informed Empathy",
    ],
    spans: [
      {
        start: { year: 2021, month: 8 },
        end: { year: 2022, month: 12 },
      },
    ],
    storyHref: "/about",
    storyLinkLabel: "read my full story",
  },
  {
    id: "bubble-meets",
    shortTitle: "Bubble Meets",
    shortPeriod: "Aug ’21 – Feb ’22",
    period: "August 2021 – February 2022",
    monogram: "BM",
    organization: "Bubble Meets · Product Design",
    headline:
      "Designing real-time video conferencing and AR/AI-enabled collaborative experiences",
    summary: [
      "I took the leap into product design by shaping 0→1 workflows for Bubble Meets, designing video conferencing interfaces and AR/AI-enabled social interaction features.",
      "Working in a fast-moving startup environment taught me to prototype rapidly, collaborate directly with engineers, and design multi-participant UI states where spatial clarity and warmth matter.",
    ],
    bridgeLabel: "How this led to CarePortal",
    bridgeToCarePortal:
      "Bubble Meets proved I could ship real product UX for multi-user, real-time environments — giving me the 0→1 product portfolio and cross-functional fluency that opened the door to join CarePortal as one of its founding product designers.",
    highlights: [
      "0→1 Product Design",
      "Video Conferencing UX",
      "AR / AI-Enabled Features",
      "Rapid Prototyping",
      "Engineering Collaboration",
    ],
    spans: [
      {
        start: { year: 2021, month: 8 },
        end: { year: 2022, month: 2 },
      },
    ],
    storyHref: "/about",
    storyLinkLabel: "read my full story",
  },
  {
    id: "google-ux",
    shortTitle: "Google UX Cert",
    shortPeriod: "Mar ’21 – Mar ’22",
    period: "March 2021 – March 2022",
    monogram: "UX",
    organization: "Google UX Design Certificate",
    headline:
      "Structured foundation in end-to-end UX research, wireframing, accessibility, and design systems",
    summary: [
      "Over a focused year alongside graduate school and client work, I completed the Google UX Design Certificate to bridge my visual craft and scientific research background into modern product design practice.",
      "I practiced the full design loop — user interviews, journey mapping, information architecture, Figma prototyping, usability studies, and inclusive WCAG accessibility.",
    ],
    bridgeLabel: "How this led to CarePortal",
    bridgeToCarePortal:
      "Pairing structured UX methodology with my scientific rigor meant I didn’t just arrive at CarePortal with Figma skills — I arrived ready to establish CarePortal’s first user research practice and WCAG 2.1 AA accessibility standard from scratch.",
    highlights: [
      "End-to-End UX Process",
      "Figma Prototyping",
      "Usability Testing",
      "Information Architecture",
      "Inclusive Design",
    ],
    spans: [
      {
        start: { year: 2021, month: 3 },
        end: { year: 2022, month: 3 },
      },
    ],
    storyHref: "/about",
    storyLinkLabel: "read my full story",
  },
  {
    id: "graphic-freelance",
    shortTitle: "Graphic Design Freelance",
    shortPeriod: "Sep ’20 – Jun ’22",
    period: "September 2020 – August 2021 · February – June 2022",
    monogram: "GD",
    organization: "Independent Freelance",
    headline:
      "Visual storytelling, brand systems, and client collaboration across two independent seasons",
    summary: [
      "Across two freelance stretches — first as I pivoted out of the lab, and again right before joining CarePortal — I partnered directly with clients to craft brand identities, marketing collateral, and digital visuals.",
      "Running my own client projects taught me how to scope ambiguous briefs, present design rationale to non-designers, and balance visual craft with practical business goals.",
    ],
    bridgeLabel: "How this led to CarePortal",
    bridgeToCarePortal:
      "Freelancing built the visual polish, stakeholder communication, and self-directed ownership I relied on at CarePortal — where I partnered directly with Marketing, Training, and executive leaders on everything from the Impact Map to conference storytelling.",
    highlights: [
      "Visual & Brand Design",
      "Client Discovery",
      "Typography & Hierarchy",
      "Stakeholder Presentation",
      "Self-Directed Ownership",
    ],
    spans: [
      {
        start: { year: 2020, month: 9 },
        end: { year: 2021, month: 8 },
      },
      {
        start: { year: 2022, month: 2 },
        end: { year: 2022, month: 6 },
      },
    ],
    storyHref: "/about",
    storyLinkLabel: "read my full story",
  },
  {
    id: "microbiology",
    shortTitle: "Microbiology",
    shortPeriod: "Aug ’19 – Sep ’20",
    period: "August 2019 – September 2020",
    monogram: "MB",
    organization: "Lead Microbiologist",
    headline:
      "Leading high-stakes laboratory workflows where precision, protocols, and systems thinking mattered every day",
    summary: [
      "After graduating in biochemistry, I worked as a Lead Microbiologist — managing quality-critical testing, troubleshooting complex workflows, and maintaining strict documentation standards.",
      "Even while thriving in analytical lab leadership, I realized my favorite moments were making complex systems clearer and more humane for the people navigating them — sparking my pivot into design.",
    ],
    bridgeLabel: "How this led to CarePortal",
    bridgeToCarePortal:
      "Science trained me to dissect complex systems without getting overwhelmed and to trust evidence over assumptions. At CarePortal, that systems-first mindset let me untangle a 22-feature legacy multi-role platform and rebuild it around real user mental models.",
    highlights: [
      "Systems Thinking",
      "Lead Ownership",
      "Analytical Problem-Solving",
      "Quality & Process Rigor",
      "Cross-Team Coordination",
    ],
    spans: [
      {
        start: { year: 2019, month: 8 },
        end: { year: 2020, month: 9 },
      },
    ],
    storyHref: "/about",
    storyLinkLabel: "read my full story",
  },
  {
    id: "lab-research",
    shortTitle: "Lab Asst & Research",
    shortPeriod: "Feb ’17 – May ’19",
    period: "February 2017 – May 2019",
    monogram: "LR",
    organization: "Undergraduate Biochemistry & Research",
    headline:
      "Undergraduate research on parasites and laboratory assistance rooted in hypothesis-driven discovery",
    summary: [
      "During college while studying biochemistry on a pre-med track, I worked as a lab assistant and conducted undergraduate research on parasites.",
      "Designing experiments, documenting observations, and iterating when hypotheses didn’t hold gave me a deep respect for empirical discovery — skills that translate directly into UX research.",
    ],
    bridgeLabel: "How this led to CarePortal",
    bridgeToCarePortal:
      "Running bench experiments taught me to test hypotheses early and let real data guide the next iteration — the exact continuous discovery habit I brought to CarePortal’s Product Trio and research operations.",
    highlights: [
      "Experimental Design",
      "Hypothesis Testing",
      "Data Synthesis",
      "Scientific Documentation",
      "Biochemistry",
    ],
    spans: [
      {
        start: { year: 2017, month: 2 },
        end: { year: 2019, month: 5 },
      },
    ],
    storyHref: "/about",
    storyLinkLabel: "read my full story",
  },
  {
    id: "creative-roots",
    shortTitle: "Creative & Tech Roots",
    shortPeriod: "2007 – 2018",
    period: "2007 – 2018",
    monogram: "07",
    organization: "Early Creative Expression & Tech",
    headline:
      "Pursuing creative expression through writing, singing, art, and early web design",
    summary: [
      "Long before product design was a job title on my radar, I was visualizing stories in PowerPoint at age 8, winning awards for my writing in high school, singing, and making 2D art.",
      "In high school Web Design and AP Computer Science, I fell in love with HTML, CSS, and the Adobe Suite — mentoring underclassmen to build websites and winning 2nd place nationally in FBLA Web Design in 2015.",
    ],
    bridgeLabel: "How this led to CarePortal",
    bridgeToCarePortal:
      "This decade planted every seed that eventually converged at CarePortal: narrative empathy from writing and art, front-end fluency from HTML/CSS and AP CS, and a love for mentoring others that grew into player-coach design leadership.",
    highlights: [
      "HTML / CSS & Web Design",
      "2nd Place National FBLA (2015)",
      "AP Computer Science",
      "Award-Winning Writing",
      "Art, Singing & Mentorship",
    ],
    spans: [
      {
        start: { year: 2007, month: 1 },
        end: { year: 2018, month: 12 },
      },
    ],
    storyHref: "/about",
    storyLinkLabel: "read my full story",
  },
];

/**
 * Picks the best milestone to activate when a user clicks a year tick on the ruler.
 * If the currently active milestone already covers that year and other milestones
 * also overlap that year, cycles to the next overlapping milestone.
 */
export function resolveMilestoneForTick(
  tick: TimelineAxisTick,
  currentMilestoneId: string,
): string {
  const matching = CAREER_MILESTONES.filter((m) => isTickInMilestone(tick, m));
  if (matching.length === 0) return currentMilestoneId;

  const currentIndex = matching.findIndex((m) => m.id === currentMilestoneId);
  if (currentIndex >= 0 && matching.length > 1) {
    return matching[(currentIndex + 1) % matching.length].id;
  }

  // Prefer CarePortal first when jumping into 2022–2025 from outside.
  const carePortal = matching.find((m) => m.id === DEFAULT_MILESTONE_ID);
  if (carePortal && currentIndex === -1) {
    return carePortal.id;
  }

  return matching[0].id;
}
