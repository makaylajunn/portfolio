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
  semibold?: boolean;
  italic?: boolean;
  href?: string;
};

export type FeaturedPressLogo = {
  id: string;
  name: string;
  href: string;
  src: string;
  width: number;
  height: number;
  displayClassName: string;
  /** When true, renders as a tinted CSS alpha mask to match Figma's monochrome treatment. */
  mask?: boolean;
};

export type CaseStudySnapshot = {
  id: string;
  /** Case study route when published; omit for placeholder cards. */
  href?: string;
  title: string;
  subtext: string | readonly string[];
  media: ImageSpec;
  topics: readonly string[];
  /** Marks an upcoming placeholder card slot. */
  placeholder?: boolean;
};

export type LandingWorkProject = {
  slug: string;
  company: string;
  companySubtitle?: string;
  headline: string;
  period: string;
  descriptionParagraphs: readonly (string | readonly TextSegment[])[];
  descriptionMetrics?: string;
  descriptionMetricsSegments?: readonly TextSegment[];
  snapshots: readonly CaseStudySnapshot[];
  memoriesLabel: string;
  memoriesIconSrc?: string;
  scrapbook: ScrapbookConfig;
  headerPressLinks: readonly { label: string; href: string }[];
  featuredIn?: readonly FeaturedPressLogo[];
  logoSrc?: string;
};

export const LANDING_HERO = {
  headlineLead: "I design",
  headlineItalic: ["psychology-driven"],
  headlineBridge: "solutions for",
  headlineBold: "complex, regulated systems.",
  bio: "I’m a Senior Product Designer with an M.A. in Psychology, 7+ years of professional experience in high-stakes, regulated environments, and 4+ years of experience shipping 0→1 products, legacy redesigns, and WCAG 2.1 AA design systems for multi-sided business models.",
  bioSegments: [
    { text: "I’m a " },
    { text: "Senior Product Designer", strong: true },
    { text: " with an " },
    { text: "M.A. in Psychology", strong: true },
    { text: ", " },
    { text: "7+ years", strong: true },
    {
      text: " of professional experience in high-stakes, regulated environments, and ",
    },
    { text: "4+ years", strong: true },
    { text: " of experience shipping " },
    { text: "0→1", strong: true },
    { text: " products, " },
    { text: "legacy redesigns", strong: true },
    { text: ", and " },
    { text: "WCAG 2.1 AA design systems", strong: true },
    { text: " for multi-sided business models." },
  ] satisfies readonly TextSegment[],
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
  coverCtaLabel: "flip through my memories",
  backCoverCtaLabel: "revisit memories",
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
          src: "/images/landing/scrapbook/cp-2024-founding-designers.webp",
          alt: "CarePortal’s founding designers smiling in front of the neon CarePortal tassel backdrop at CarePortal Conference 2024",
          placeholderLabel: "Photo 1 · Founding designers",
        },
        {
          id: "p1-photo-2",
          src: "/images/landing/scrapbook/cp-2024-founder-president.webp",
          alt: "CarePortal’s Founder & President on stage pointing up at the redesigned Yes, I Can Help CTA button",
          placeholderLabel: "Photo 2 · Conference stage",
          callouts: [
            {
              id: "cta",
              label: "Our redesigned ‘Yes, I Can Help!’ CTA",
              position: "top-left",
            },
            {
              id: "founder",
              label: "CP’s Founder & President",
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
          src: "/images/landing/scrapbook/cp-2025-platform-team.webp",
          alt: "CarePortal platform team gathered together at CarePortal Conference 2025",
          placeholderLabel: "Photo 1 · Platform team",
        },
        {
          id: "p2-photo-2",
          src: "/images/landing/scrapbook/cp-2025-design-team.webp",
          alt: "CarePortal design teammates smiling in matching teal Caring Reimagined shirts at CarePortal Conference 2025",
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
          src: "/images/landing/scrapbook/cp-2025-live-needs.webp",
          alt: "Hosts on stage meeting live needs at CarePortal Conference 2025 with the redesigned request page projected behind them",
          placeholderLabel: "Photo 3 · Live needs",
          caption:
            "meeting live needs at the conference\n(ft. request page design)",
        },
        {
          id: "p3-photo-4",
          src: "/images/landing/scrapbook/cp-2025-chris-tomlin-stage.webp",
          alt: "Chris Tomlin & his wife (Lauren Bricken Tomlin) on stage beside the CarePortal request screen at CarePortal Conference 2025",
          placeholderLabel: "Photo 4 · Conference moment",
          callouts: [
            {
              id: "chris-tomlin",
              label: "Chris Tomlin & his wife\n(Lauren Bricken Tomlin)",
              position: "bottom-right",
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
          src: "/images/landing/scrapbook/uxdx-2025-design-team-1.webp",
          alt: "CarePortal design team smiling with coffee in the venue hallway at UXDX NY Conference 2025",
          placeholderLabel: "Photo 1 · Design team",
        },
        {
          id: "p4-photo-2",
          src: "/images/landing/scrapbook/uxdx-2025-design-team-2.webp",
          alt: "CarePortal design team laughing together in the auditorium at UXDX NY Conference 2025",
          placeholderLabel: "Photo 2 · Design team",
        },
        {
          id: "p4-photo-3",
          src: "/images/landing/scrapbook/uxdx-2025-design-team-3.webp",
          alt: "CarePortal design team street selfie in New York during UXDX NY Conference 2025",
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
      groupCaption:
        "Getting design inspo from\nMercer Labs interactive art museum",
      photos: [
        {
          id: "p5-photo-1",
          src: "/images/landing/scrapbook/uxdx-2025-askable.webp",
          alt: "Trying Vegemite for the first time at Askable's booth during UXDX NY 2025",
          placeholderLabel: "Photo 1 · Askable’s booth",
          caption: "Trying Vegemite for the first time\nat Askable's booth",
        },
        {
          id: "p5-photo-2",
          src: "/images/landing/scrapbook/uxdx-2025-mercer-labs-1.webp",
          alt: "Teammates smiling inside the immersive botanical projection room at Mercer Labs interactive art museum",
          placeholderLabel: "Photo 2 · Mercer Labs",
        },
        {
          id: "p5-photo-3",
          src: "/images/landing/scrapbook/uxdx-2025-mercer-labs-2.webp",
          alt: "Exploring the illuminated floral Taste Lab installation at Mercer Labs interactive art museum",
          placeholderLabel: "Photo 3 · Mercer Labs",
        },
      ],
    },
  ],
};

export const LANDING_WORK_PROJECTS: LandingWorkProject[] = [
  {
    slug: "careportal-core-experience",
    company: "CarePortal",
    companySubtitle: "a Global Orphan Project company",
    logoSrc: "/images/landing/careportal-logo.svg",
    headline:
      "Modernizing a nationwide platform solving the foster care crisis",
    period: "June 2022 – November 2025",
    descriptionParagraphs: [
      [
        { text: "Iconically labeled “" },
        { text: "The Uber of Foster Care", semibold: true },
        { text: "” by " },
        { text: "The Wall Street Journal", italic: true },
        {
          text: ", CarePortal is a regulated digital platform that bridges vetted government child welfare agencies with local churches, community organizations, and everyday neighbors to meet real-time requests of families in need.",
        },
      ],
      "CarePortal’s mission is to keep children in the care of healthy, loving families. As a non-profit, their North Star metric focuses on family needs being met and number of children served.",
      [
        { text: "From a " },
        { text: "Founding Designer", semibold: true },
        { text: " to " },
        { text: "Product Design Manager", semibold: true },
        {
          text: ", I led design as a player-coach and partnered across the entire organization to build CarePortal's modern product experience and design infrastructure from the ground up.",
        },
      ],
    ],
    descriptionMetrics:
      "I worked directly with the Founder & President, VP of Platform Operations, PMs, engineering, marketing, training, and support teams from discovery through launch. Together as a platform team, we sustained 85% CSAT as annual economic impact scaled from $16.6M in 2022 to $47.5M in 2025.",
    descriptionMetricsSegments: [
      {
        text: "I worked directly with the Founder & President, VP of Platform Operations, PMs, engineering, marketing, training, and support teams from discovery through launch. Together as a platform team, we sustained ",
      },
      { text: "85% CSAT", strong: true },
      { text: " as annual economic impact scaled from " },
      {
        text: "$16.6M in 2022",
        strong: true,
        href: "https://drive.google.com/file/d/19zH-oF-ckEYINoa7uRZq72iL_Nwsk_k4/view",
      },
      { text: " to " },
      {
        text: "$47.5M in 2025",
        strong: true,
        href: "https://heyzine.com/flip-book/9944ba5655.html#page/26",
      },
      { text: ".", strong: true },
    ],
    snapshots: [
      {
        id: "redesigning-core-experience",
        href: "/work/carepotal-core-experience",
        title: "Core Experience Redesign",
        subtext:
          "A 22-feature redesign I led to modernize the flows where churches, neighbors, and agency caseworkers come together to meet a vulnerable family’s needs. I rebuilt browsing, giving, and church leadership flows around mental models people already understand and trust.",
        media: {
          alt: "CarePortal core experience redesign preview",
          label: "Core experience UI",
          ratio: "16/10",
        },
        topics: [
          "Legacy Modernization",
          "0→1",
          "Trust & Safety",
          "Search & Discovery",
          "Checkout & Payments",
          "Social & Community",
          "Multi-Role Workflows",
          "Design Systems",
          "WCAG Accessibility",
        ],
      },
      {
        id: "onboarding-and-responder-dashboard",
        href: "/work/onboarding-responder-dashboard",
        title: "Onboarding & User Dashboards",
        subtext:
          "I operated as a player-coach and led the design direction to increase confidence of new church responders by modernizing sign-up flows and decreasing learning curves.",
        media: {
          alt: "CarePortal onboarding revamp and Responder Dashboard preview",
          label: "Onboarding & Responder Dashboard UI",
          ratio: "16/10",
        },
        topics: [
          "0→1",
          "Legacy Modernization",
          "Personalization & Adaptive UX",
          "Onboarding & Activation",
          "Security & Verification",
          "Auth & Social SSO",
          "Email & Push Notifications",
          "Permissions & Roles",
        ],
      },
      {
        id: "design-system-culture-accessibility",
        href: "/work/design-culture",
        title: "Design Leadership",
        subtext:
          "As a Founding Product Designer turned Product Design Manager, I led the creation & platform-wide adoption of CarePortal’s first WCAG 2.1AA design system, user research practices, and design team operations.",
        media: {
          alt: "CarePortal WCAG 2.1 AA design system, Research Ops, and design culture preview",
          label: "Design System & Accessibility",
          ratio: "16/10",
        },
        topics: [
          "Design Systems",
          "WCAG Accessibility",
          "Research Ops",
          "Design Ops",
          "Player-Coach Leadership",
          "Mentorship",
        ],
      },
      {
        id: "impact-map",
        href: "/work/impact-map",
        title: "Data Visualization",
        subtext:
          "I co-designed an impact map that turned state and county data into live proof that CarePortal Leaders could use to pitch the platform and attract new partners.",
        media: {
          alt: "CarePortal interactive public Impact Map preview",
          label: "Impact Map UI",
          ratio: "16/10",
        },
        topics: [
          "0→1",
          "Data Visualization",
          "Interactive Maps",
          "Partner Acquisition",
          "Top-of-Funnel Acquisition",
          "Search & Filtering",
          "Geolocation",
        ],
      },
    ],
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
    featuredIn: [
      {
        id: "wsj",
        name: "The Wall Street Journal",
        href: "https://www.wsj.com/opinion/the-uber-of-foster-care-593866cd",
        src: "/images/landing/featured/wsj.png",
        width: 1536,
        height: 864,
        displayClassName: "h-10 w-[4.45rem] md:h-[3.1875rem] md:w-[5.5625rem]",
        mask: true,
      },
      {
        id: "white-house",
        name: "The White House",
        href: "https://blog.careportal.org/article/careportal-at-white-house/",
        src: "/images/landing/featured/white-house.png",
        width: 282,
        height: 150,
        displayClassName: "h-10 w-[4.7rem] md:h-[3.125rem] md:w-[5.875rem]",
        mask: true,
      },
      {
        id: "fox-news",
        name: "Fox News",
        href: "https://www.foxnews.com/video/6347390733112",
        src: "/images/landing/featured/fox-news-mask.png",
        width: 106,
        height: 100,
        displayClassName: "h-10 w-[2.65rem] md:h-[3.125rem] md:w-[3.3125rem]",
        mask: true,
      },
      {
        id: "beast-philanthropy",
        name: "Beast Philanthropy",
        href: "https://www.beastphilanthropy.org/our-partners",
        src: "/images/landing/featured/beast-philanthropy.svg",
        width: 210,
        height: 50,
        displayClassName: "h-10 w-[10.5rem] md:h-[3.125rem] md:w-[13.125rem]",
      },
    ],
  },
];

/** @deprecated Use LANDING_WORK_PROJECTS[0] */
export const FEATURED_WORK = LANDING_WORK_PROJECTS[0];

export type LandingExperiencePlaceholder = {
  id: string;
  monogram: string;
  organization: string;
  title: string;
  period: string;
  role: string;
  placeholderNote: string;
};

export const LANDING_EXPERIENCE_PLACEHOLDERS: readonly LandingExperiencePlaceholder[] =
  [
    {
      id: "bubble-meets",
      monogram: "BM",
      organization: "Bubble Meets",
      title: "My Time at Bubble Meets",
      period: "August 2021 – February 2022",
      role: "Product Designer",
      placeholderNote:
        "Placeholder for Bubble Meets role overview, highlights, and project snapshots.",
    },
    {
      id: "speed-laboratory",
      monogram: "SL",
      organization: "Speed Laboratory",
      title: "My Time at Speed Laboratory",
      period: "August 2019 – September 2020",
      role: "Lead Microbiologist",
      placeholderNote:
        "Placeholder for Speed Laboratory role overview, highlights, and reflections.",
    },
    {
      id: "georgia-gwinnett-college",
      monogram: "GGC",
      organization: "Georgia Gwinnett College",
      title: "My Time at Georgia Gwinnett College",
      period: "February 2017 – May 2019",
      role: "Lab Assistant & Undergraduate Researcher",
      placeholderNote:
        "Placeholder for Georgia Gwinnett College research, lab work, and campus design highlights.",
    },
  ];