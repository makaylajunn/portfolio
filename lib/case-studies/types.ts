/* ==========================================================================
   CASE STUDY CONTENT SCHEMA
   Follows the Figma case study architecture (node 2734:50):
   CONTEXT -> PROBLEM -> SOLUTION -> IMPACT -> RETRO
   ========================================================================== */

export type Ratio = "21/9" | "16/9" | "16/10" | "4/3" | "1/1" | "3/4";

/** A slot for an asset. Leave `src` empty to show the Figma placeholder box. */
export type ImageSpec = {
  /** Drop the file in /public/work/<slug>/ and set e.g. "/work/impact-map/desktop-impact-map.jpg". */
  src?: string;
  alt: string;
  /** Descriptive label shown on the placeholder when `src` is not yet provided. */
  label: string;
  ratio?: Ratio;
  /** "cover" (default) crops to fill. "contain" shows the whole image. */
  fit?: "cover" | "contain";
};

export type TextSpan = {
  text: string;
  bold?: boolean;
  italic?: boolean;
  href?: string;
};

export type RichBlock =
  | { type: "paragraph"; spans: TextSpan[]; bold?: boolean }
  | { type: "bullets"; items: TextSpan[][] };

export type ScopeGroup = {
  title: string;
  count: number;
  items: string[];
};

export type CaseStudyScope = {
  heading: string;
  media?: ImageSpec;
  groups: ScopeGroup[];
  footnote?: string;
};

export type CaseStudyContext = {
  heroMedia: ImageSpec;
  description: string;
  duration: {
    range: string;
    detail?: string;
    milestones?: string;
  };
  roles: string[];
  roleSummary?: string;
  links?: { label: string; href: string }[];
  team: string[];
  tools: string;
  scope?: CaseStudyScope;
};

export type CaseStudyProblem = {
  /** Defaults to "PROBLEM". Use "OPPORTUNITY" when the section frames an opportunity. */
  eyebrow?: string;
  heading: string;
  media: ImageSpec;
  blocks: RichBlock[];
};

export type SolutionSubsection = {
  category: string;
  heading: string;
  media: ImageSpec;
  blocks: RichBlock[];
};

export type CaseStudySolution = {
  subsections: SolutionSubsection[];
  foundationNote?: {
    label: string;
    spans: TextSpan[];
  };
};

export type ImpactStatIcon = "completion" | "growth" | "csat";

export type ImpactStat = {
  id: string;
  icon: ImpactStatIcon;
  value: string;
  labelSpans: TextSpan[];
  /** Shown in the interactive preview panel when this stat card is selected. */
  detailTitle: string;
  detailSummary: string;
  detailHighlights?: string[];
  media?: ImageSpec;
};

export type CaseStudyImpact = {
  heading: string;
  stats: ImpactStat[];
  blocks: RichBlock[];
};

export type CaseStudyQuote = {
  text: string;
  attribution: string;
};

export type CaseStudyRetro = {
  heading: string;
  takeaways: { title: string; body: string }[];
  nextMetrics: string;
  quotes: CaseStudyQuote[];
};

export type CaseStudyContent = {
  slug: string;
  next?: string;
  title: string;
  summary: string;
  context: CaseStudyContext;
  problem: CaseStudyProblem;
  solution: CaseStudySolution;
  impact: CaseStudyImpact;
  retro: CaseStudyRetro;
};
