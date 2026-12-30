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
};

export type CaseStudySnapshot = {
  id: string;
  /** Case study route when published; omit for placeholder cards. */
  href?: string;
  title: string;
  subtext: string;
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
    company: "CarePortal",
    companySubtitle: "a Global Orphan Project company",
    logoSrc: "/images/landing/careportal-logo.svg",
    headline:
      "Modernizing a nationwide platform solving the foster care crisis",
    period: "June 2022 – November 2025",
    descriptionParagraphs: [
      [
        { text: "Famously labeled “" },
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
      "I worked directly with the Founder & President, VP of Platform operations, PMs, engineering, marketing, training, and support teams from discovery through launch. Together as a platform team, we sustained 85% CSAT as annual economic impact scaled from $16.6M in 2022 to $47.5M in 2025.",
    descriptionMetricsSegments: [
      {
        text: "I worked directly with the Founder & President, VP of Platform operations, PMs, engineering, marketing, training, and support teams from discovery through launch. Together as a platform team, we sustained ",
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
        title:
          "Designing the “Uber of Foster Care”: A Core Experience Redesign That Nearly Doubled Response Completion for Families in Need (30% → 58%)",
        subtext:
          "I led design for 17 features of CarePortal’s 22-feature core experience redesign to modernize the flows where churches, neighbors, and agency caseworkers come together to meet a vulnerable family’s needs. The legacy platform asked people to think like insiders before they could help, so I rebuilt browsing, giving, and church leadership flows around mental models people already trust.",
        media: {
          alt: "CarePortal core experience redesign preview",
          label: "Core experience UI",
          ratio: "16/10",
        },
        topics: [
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
      {
        id: "onboarding-and-responder-dashboard",
        href: "/work/onboarding-responder-dashboard",
        title:
          "Converting Sign-Ups into Active Responders: Lifting Onboarding Completion from ~60% to 74–78%",
        subtext:
          "I led design for CarePortal’s new-responder journey, from account creation to a personal Responder Dashboard. Most new church responders signed up with real intention, then were dropped straight into browsing vulnerable families’ requests with zero guidance, and quietly disappeared. By stripping friction from signup, adding a safety net for people who couldn’t find their church, and building a guided dashboard, I helped convert sign-ups into active responders: onboarding completion rose from ~60% to 74–78%, checklist completers responded within 90 days at 22% versus 4.5% (and were 8× as likely to respond twice), overall 90-day activation rose from 20% to 23% (25% for early cohorts), and first-month mobile app use nearly doubled from 18% to 34% in year-over-year comparisons.",
        media: {
          alt: "CarePortal onboarding revamp and Responder Dashboard preview",
          label: "Onboarding & Responder Dashboard UI",
          ratio: "16/10",
        },
        topics: [
          "Activation & Onboarding",
          "Behavior Change",
          "Friction Reduction",
          "Progressive Disclosure",
          "Trust & Safety",
          "Continuous Discovery",
          "Product Trio",
        ],
      },
      {
        id: "design-system-culture-accessibility",
        href: "/work/design-culture",
        title:
          "Leading CarePortal’s Design Foundations: Building a WCAG 2.1 AA Design System, Research Ops, and Design Culture from Scratch",
        subtext:
          "I joined CarePortal as one of two founding designers, with no design system, no research practice, and no accessibility standard in place. I led building all three from zero: a Figma design system aligned to engineering’s Filament and Tailwind stack, an org-wide WCAG 2.1 AA rollout across Engineering, Marketing, and Training, and a moderated and unmoderated user research practice that ran before kickoff and across prototypes. As a player-coach, I hired and mentored the designers who came next, and I set everything up so future design teams could run and scale it without me.",
        media: {
          alt: "CarePortal WCAG 2.1 AA design system, Research Ops, and design culture preview",
          label: "Design System & Accessibility",
          ratio: "16/10",
        },
        topics: [
          "0→1 Design Systems",
          "WCAG 2.1 AA",
          "Inclusive Design",
          "Research Ops",
          "Continuous Discovery",
          "Design Ops",
          "Player-Coach Leadership",
          "Mentorship",
        ],
      },
      {
        id: "impact-map",
        href: "/work/impact-map",
        title:
          "Visualizing Live Impact for Partner Acquisition: An Interactive Storytelling Map Supporting Growth (2,835 → 7,844 Response Teams, 2022–2025)",
        subtext:
          "I co-designed a 0→1 public Impact Map that turns state and county data into live proof CarePortal leaders and Marketing use to pitch the platform and attract new partners. It supported outreach alongside post-launch growth across active states, counties, churches, and response teams (2,835 → 7,844 from the 2022 pre-launch baseline to 2025), and it now surfaces $215M+ in all-time impact.",
        media: {
          alt: "CarePortal interactive public Impact Map preview",
          label: "Impact Map UI",
          ratio: "16/10",
        },
        topics: [
          "0→1",
          "Partner Acquisition",
          "Data Storytelling",
          "Interactive Maps",
          "Stakeholder Enablement",
          "WCAG 2.1 AA",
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
        width: 601,
        height: 350,
        displayClassName: "h-10 w-[4.3rem] md:h-[3.125rem] md:w-[5.375rem]",
      },
      {
        id: "white-house",
        name: "The White House",
        href: "https://blog.careportal.org/article/careportal-at-white-house/",
        src: "/images/landing/featured/white-house.png",
        width: 2361,
        height: 1455,
        displayClassName: "h-10 w-[5.25rem] md:h-[3.125rem] md:w-[6.5rem]",
      },
      {
        id: "fox-news",
        name: "Fox News",
        href: "https://www.foxnews.com/video/6347390733112",
        src: "/images/landing/featured/fox-news.png",
        width: 1280,
        height: 1280,
        displayClassName: "size-10 md:size-[3.125rem]",
      },
      {
        id: "beast-philanthropy",
        name: "Beast Philanthropy",
        href: "https://system.careportal.org/request-engagement/requests/253524",
        src: "/images/landing/featured/beast-philanthropy.png",
        width: 900,
        height: 208,
        displayClassName: "h-10 w-[10.5rem] md:h-[3.125rem] md:w-[13.125rem]",
      },
    ],
  },
];

/** @deprecated Use LANDING_WORK_PROJECTS[0] */
export const FEATURED_WORK = LANDING_WORK_PROJECTS[0];