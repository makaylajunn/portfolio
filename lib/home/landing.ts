/** Copy and metadata for the landing hero + featured work blocks. */

import type { ImageSpec } from "@/lib/case-studies/types";

export type MemorySlide = {
  id: string;
  alt: string;
  placeholderLabel: string;
  caption: string;
};

export type TextSegment = {
  text: string;
  strong?: boolean;
};

export type LandingWorkProject = {
  slug: string;
  caseStudyHref: string;
  company: string;
  headline: string;
  period: string;
  descriptionParagraphs: readonly string[];
  descriptionMetrics?: string;
  descriptionMetricsSegments?: readonly TextSegment[];
  outcomeHeadline: string;
  outcomeLead: string;
  media: ImageSpec;
  specs: {
    duration: string;
    durationDetail?: string;
    role: string;
    scopeTags: readonly string[];
  };
  memoriesLabel: string;
  memoriesIconSrc?: string;
  memories: readonly MemorySlide[];
  headerPressLinks: readonly { label: string; href: string }[];
  footerLinks: readonly { label: string; href: string }[];
  logoSrc?: string;
};

export const LANDING_HERO = {
  headlineLead: "I design",
  headlineItalic: ["emotionally attuned,", "psychology-driven"],
  headlineBridge: "solutions for",
  headlineBold: "complex, trust-driven systems.",
  bio: "I’m a Senior Product Designer with an M.A. in Psychology and 4+ years of experience shipping 0→1 products, legacy redesigns, and accessible design systems for multi-role platforms. As a player-coach designer, I invest in the future of design through mentoring: 6 designers and counting.",
  portrait: {
    src: "/images/landing/hero-portrait.svg",
    alt: "Line illustration portrait of Makayla Jun",
    label: "Hero portrait · 1200 × 1500",
    ratio: "3/4",
  } satisfies ImageSpec,
  subtextIllustration: {
    src: "/images/landing/hero-subtext-illustration.svg",
    alt: "",
    label: "Hero subtext · here's my work doodle",
    ratio: "16/10",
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
    slug: "careportal-core-experience",
    caseStudyHref: "/work/carepotal-core-experience",
    company: "CarePortal",
    logoSrc: "/images/landing/careportal-logo.svg",
    headline:
      "Design modernization of a high-trust, nationwide platform tackling the foster care crisis",
    period: "June 2022 – November 2025",
    descriptionParagraphs: [
      "I led product design for CarePortal, a care-sharing platform connecting child welfare agencies and communities with vetted churches and responders to meet vulnerable families' real-time needs and prevent foster care entry.",
      "Grounded in continuous discovery and research, I operated as a player-coach to lead our design team and ship end-to-end legacy modernizations, 0→1 features, and our first WCAG-accessible design system. I partnered closely with PMs, devs, marketing, data, training, and support from discovery through launch.",
    ],
    descriptionMetrics:
      "Together, we sustained 85% CSAT as annual economic impact scaled from $16.6M in 2022 to $47.5M in 2025.",
    descriptionMetricsSegments: [
      { text: "Together, we sustained " },
      { text: "85% CSAT", strong: true },
      { text: " as annual economic impact scaled from " },
      { text: "$16.6M in 2022", strong: true },
      { text: " to " },
      { text: "$47.5M in 2025", strong: true },
      { text: "." },
    ],
    outcomeHeadline:
      "Designing the “Uber of Foster Care”: A core product redesign that nearly doubled response completion for families in need (30%→58%)",
    outcomeLead:
      "I led the 22-feature core redesign that transformed a confusing, legacy workflow into a modern, user-focused platform. The redesign made it easier for anyone to aid the foster care crisis and enabled CarePortal Network Leaders to focus more on cultivating connections to grow the platform.",
    media: {
      alt: "CarePortal product UI",
      label: "Hero UI · 2400 × 1030",
      ratio: "21/9",
    },
    specs: {
      duration: "July 2022–March 2025",
      durationDetail: "(2 years 9 months)",
      role: "Founding Product Designer → Product Design Manager",
      scopeTags: [
        "Legacy Modernization",
        "0→1",
        "Trust & Safety",
        "Checkout & Payments",
        "Social & Community",
        "Search & Discovery",
        "Multi-Role Workflows",
        "Design Systems",
        "WCAG Accessibility",
      ],
    },
    memoriesLabel: "view memories",
    memoriesIconSrc: "/images/landing/memories-icon.svg",
    memories: CAREPORTAL_MEMORIES,
    headerPressLinks: [
      {
        label: "white house convening",
        href: "https://blog.careportal.org/article/careportal-at-white-house/",
      },
      {
        label: "Wall Street journal feature",
        href: "https://www.wsj.com/opinion/the-uber-of-foster-care-593866cd",
      },
      {
        label: "fox news feature",
        href: "https://www.foxnews.com/video/6347390733112",
      },
    ],
    footerLinks: [
      {
        label: "Browse requests near you",
        href: "https://system.careportal.org/request-engagement/requests?search=",
      },
      {
        label: "Beast philanthropy meeting a request",
        href: "https://system.careportal.org/request-engagement/requests/253524",
      },
      {
        label: "2025 Post-launch impact",
        href: "https://blog.careportal.org/article/2025-impact-report/",
      },
    ],
  },
];

/** @deprecated Use LANDING_WORK_PROJECTS[0] */
export const FEATURED_WORK = LANDING_WORK_PROJECTS[0];