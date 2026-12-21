/** Copy and metadata for the landing hero + featured work blocks. */

import type { ImageSpec } from "@/lib/case-studies/types";

export type ScrapbookCallout = {
  id: string;
  label: string;
  /** Semantic anchor slot for positioning the hand-drawn arrow around the photo. */
  position: "top-left" | "bottom-right" | "top-right";
};

export type ScrapbookPhoto = {
  id: string;
  /** Optional real image path under /public; falls back to a tactile placeholder. */
  src?: string;
  alt: string;
  placeholderLabel: string;
  caption?: string;
  callouts?: readonly ScrapbookCallout[];
};

export type ScrapbookPageLayout =
  | "conference-2024"
  | "conference-2025-left"
  | "conference-2025-right"
  | "uxdx-left"
  | "uxdx-right";

export type ScrapbookPageData = {
  id: string;
  pageNumber: number;
  location: string;
  year: string;
  layout: ScrapbookPageLayout;
  groupCaption?: string;
  photos: readonly ScrapbookPhoto[];
};

export type ScrapbookConfig = {
  coverTitle: string;
  coverCtaLabel: string;
  backCoverCtaLabel: string;
  backCoverFooter: string;
  pages: readonly ScrapbookPageData[];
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
  scrapbook: ScrapbookConfig;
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

const CAREPORTAL_SCRAPBOOK: ScrapbookConfig = {
  coverTitle: "my time at CarePortal",
  coverCtaLabel: "Flip Through My Memories",
  backCoverCtaLabel: "Revisit Memories",
  backCoverFooter: "est. 2022",
  pages: [
    {
      id: "cp-conf-2024",
      pageNumber: 1,
      location: "CarePortal Conference",
      year: "2024",
      layout: "conference-2024",
      groupCaption: "CarePortal’s founding designers",
      photos: [
        {
          id: "p1-photo-1",
          alt: "CarePortal’s founding designers at CarePortal Conference 2024",
          placeholderLabel: "Photo 1 · Founding designers",
        },
        {
          id: "p1-photo-2",
          alt: "CarePortal Founder & President beside the redesigned Yes, I Can Help CTA",
          placeholderLabel: "Photo 2 · Conference stage",
          callouts: [
            {
              id: "founder",
              label: "CP’s Founder & President",
              position: "top-left",
            },
            {
              id: "cta",
              label: "Our redesigned ‘Yes, I Can Help!’ CTA",
              position: "bottom-right",
            },
          ],
        },
      ],
    },
    {
      id: "cp-conf-2025-p2",
      pageNumber: 2,
      location: "CarePortal Conference",
      year: "2025",
      layout: "conference-2025-left",
      groupCaption: "platform team! (some of us at least)",
      photos: [
        {
          id: "p2-photo-1",
          alt: "CarePortal platform team photo 1 at CarePortal Conference 2025",
          placeholderLabel: "Photo 1 · Platform team",
        },
        {
          id: "p2-photo-2",
          alt: "CarePortal platform team photo 2 at CarePortal Conference 2025",
          placeholderLabel: "Photo 2 · Platform team",
        },
      ],
    },
    {
      id: "cp-conf-2025-p3",
      pageNumber: 3,
      location: "CarePortal Conference",
      year: "2025",
      layout: "conference-2025-right",
      photos: [
        {
          id: "p3-photo-3",
          alt: "Meeting live needs at the CarePortal Conference 2025 featuring the request page design",
          placeholderLabel: "Photo 3 · Live needs",
          caption:
            "meeting live needs at the conference (ft. request page design)",
        },
        {
          id: "p3-photo-4",
          alt: "Chris Tomlin & his wife (Lauren Bricken Tomlin) at CarePortal Conference 2025",
          placeholderLabel: "Photo 4 · Conference moment",
          callouts: [
            {
              id: "chris-tomlin",
              label: "Chris Tomlin & his wife (Lauren Bricken Tomlin)",
              position: "top-right",
            },
          ],
        },
      ],
    },
    {
      id: "uxdx-ny-2025-p4",
      pageNumber: 4,
      location: "UXDX NY Conference",
      year: "2025",
      layout: "uxdx-left",
      groupCaption: "design team!",
      photos: [
        {
          id: "p4-photo-1",
          alt: "CarePortal design team photo 1 at UXDX NY Conference 2025",
          placeholderLabel: "Photo 1 · Design team",
        },
        {
          id: "p4-photo-2",
          alt: "CarePortal design team photo 2 at UXDX NY Conference 2025",
          placeholderLabel: "Photo 2 · Design team",
        },
        {
          id: "p4-photo-3",
          alt: "CarePortal design team photo 3 at UXDX NY Conference 2025",
          placeholderLabel: "Photo 3 · Design team",
        },
      ],
    },
    {
      id: "uxdx-ny-2025-p5",
      pageNumber: 5,
      location: "UXDX NY Conference",
      year: "2025",
      layout: "uxdx-right",
      photos: [
        {
          id: "p5-photo-2",
          alt: "Trying Vegemite for the first time at Askable's booth at UXDX NY 2025",
          placeholderLabel: "Photo 2 · Askable’s booth",
          caption: "Trying Vegemite for the first time at Askable's booth",
        },
        {
          id: "p5-photo-3",
          alt: "Getting design inspiration from Mercer Labs interactive art museum in New York",
          placeholderLabel: "Photo 3 · Mercer Labs",
          caption:
            "Getting design inspo from Mercer Labs interactive art museum",
        },
      ],
    },
  ],
};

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
    memoriesLabel: "view my memories",
    memoriesIconSrc: "/images/landing/memories-icon.svg",
    scrapbook: CAREPORTAL_SCRAPBOOK,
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