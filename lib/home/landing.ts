/** Copy and metadata for the landing hero + featured work block. */

export const LANDING_HERO = {
  bio: "Systems and player-coach designer with an M.A. in Psychology. 4+ years specializing in 0→1 SaaS solutions, design systems, and accessibility.",
  illustration: {
    alt: "Three expressive faces representing emotionally attuned design",
    label: "Hero illustration · drop asset in /public/images/home/",
  },
};

export const FEATURED_WORK = {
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
  pressLinks: [
    { label: "Mar ’25 GA launch", href: "#" },
    { label: "Dec ’24 beta launch", href: "#" },
  ],
} as const;