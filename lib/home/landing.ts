/** Copy and metadata for the landing hero + featured work blocks. */

import type { ImageSpec } from "@/lib/case-studies/types";

export type MemorySlide = {
  id: string;
  alt: string;
  placeholderLabel: string;
  caption: string;
};

export type LandingWorkProject = {
  slug: string;
  company: string;
  title: string;
  period: string;
  description: string;
  outcome: string;
  media: ImageSpec;
  specs: {
    description: string;
    years: string;
    role: string;
    scope: readonly string[];
  };
  memoriesLabel: string;
  memories: readonly MemorySlide[];
  pressLinks: readonly { label: string; href: string }[];
};

export const LANDING_HERO = {
  headlineLead: "I design",
  headlineItalic: ["emotionally attuned,", "psychology-driven"],
  headlineBridge: "solutions for",
  headlineBold: "complex, trust-driven systems.",
  bio: "Systems and player-coach designer with an M.A. in Psychology. 4+ years specializing in 0→1 SaaS solutions, design systems, and accessibility.",
  portrait: {
    alt: "Hero portrait of Makayla Jun",
    label: "Hero portrait · 1200 × 1500",
    ratio: "3/4",
  } satisfies ImageSpec,
};

const CAREPORTAL_MEMORIES: MemorySlide[] = [
  {
    id: "cp-01",
    alt: "Early responder flow sketches",
    placeholderLabel: "Memory · sketches",
    caption:
      "First responder journey maps — mapping where confidence dropped before we rebuilt the flow.",
  },
  {
    id: "cp-02",
    alt: "Legacy UI audit board",
    placeholderLabel: "Memory · audit",
    caption:
      "Auditing the legacy shell feature-by-feature before the 22-feature overhaul.",
  },
  {
    id: "cp-03",
    alt: "Beta launch war room",
    placeholderLabel: "Memory · beta",
    caption: "Dec ’24 beta launch week with engineering and customer success.",
  },
  {
    id: "cp-04",
    alt: "Responder conversion dashboard",
    placeholderLabel: "Memory · metrics",
    caption:
      "Watching responder conversion lift after the new response process shipped.",
  },
  {
    id: "cp-05",
    alt: "GA release celebration",
    placeholderLabel: "Memory · GA",
    caption: "Mar ’25 GA — the experience leaders and responders run on today.",
  },
  {
    id: "cp-06",
    alt: "Team design critique",
    placeholderLabel: "Memory · critique",
    caption:
      "Weekly critiques that kept accessibility and system patterns consistent across launches.",
  },
];

export const LANDING_WORK_PROJECTS: LandingWorkProject[] = [
  {
    slug: "carepotal-core-experience",
    company: "CarePortal",
    title: "CarePortal",
    period: "Jun ’22 – Mar ’25",
    description:
      "I led the largest UX overhaul in CarePortal’s history: 22 features, including 0→1 initiatives. I replaced the legacy UI and rebuilt responder flows so leaders get more capacity and responders more confidence.",
    outcome:
      "Rebuilt CarePortal’s core experience and lifted responder conversion 10%",
  media: {
    alt: "The redesigned CarePortal experience",
    label: "Hero UI · 2400 × 1030",
    ratio: "21/9",
  },
    specs: {
      description:
        "End-to-end product design across responder flows, leader tooling, and the shell that holds 22 shipped features together.",
      years: "Jun ’22 – Mar ’25",
      role: "Lead Product Designer",
      scope: [
        "22 features, including 0→1 initiatives",
        "Legacy UI replacement and responder flow rebuild",
        "Beta (Dec ’24) and GA (Mar ’25) launches",
      ],
    },
    memoriesLabel: "View memories",
    memories: CAREPORTAL_MEMORIES,
    pressLinks: [
      { label: "Mar ’25 GA launch", href: "#" },
      { label: "Dec ’24 beta launch", href: "#" },
    ],
  },
];

/** @deprecated Use LANDING_WORK_PROJECTS[0] — kept for imports during migration. */
export const FEATURED_WORK = LANDING_WORK_PROJECTS[0];