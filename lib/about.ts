/* ==========================================================================
   About page content. Edit copy here.
   ========================================================================== */

import type { ReactNode } from "react";
import { createElement } from "react";
import type { ImageSpec } from "@/lib/case-studies/types";

/**
 * Shortened About intro: creative voice, science/psychology systems thinking,
 * and product storytelling philosophy, leading directly into the storybook.
 */
export const ABOUT_HERO = {
  eyebrow: "About me",
  titleStart: "I love creating something",
  titleEm: "out of nothing.",
  creativeBlurb:
    "I love creating experiences that make a person feel seen and understood. Whether I'm designing a product, drawing, painting, singing, or writing, I invest emotionally in the work and keep the person receiving it at the forefront, so it resonates. I create emotionally resonant spaces that bring clarity, warmth, and structure to products and people, something I also model when mentoring other designers.",
  storyBlurb:
    "I pivoted into design from science, and my M.A. in Psychology still shapes how I work. Together, they taught me to think in systems, solve complex problems analytically, and understand the person before the screen. When I focus on someone's psychological and UX experience, trust in the product follows, and that trust drives business outcomes and economic impact. At CarePortal, designing for families in crisis and the neighbors who help them, that focus nearly doubled completed responses.",
  beliefBlurb:
    "I believe that when we lead with empathy, that personal connection turns everyday usability into deep trust, loyalty, and business growth.",
  photo: {
    src: "/images/about/portrait.jpg",
    alt: "Portrait of Makayla Jun smiling outdoors in a light blazer",
    label: "Pro portrait · 1200 × 1500",
  },
  photoSecondary: {
    src: "/images/about/candid.jpg",
    alt: "Candid portrait of Makayla Jun smiling in a denim jacket",
    label: "Candid · 1:1",
  },
};

export type StorybookPageLayout = "image-first" | "text-first";

export type StorybookPage = {
  id: string;
  pageNumber: number;
  era: string;
  layout: StorybookPageLayout;
  body: ReactNode;
  image: ImageSpec;
  /** Placeholder gradient when `image.src` is empty. */
  imageTone: string;
};

export const ABOUT_STORYBOOK = {
  sectionEyebrow: "Storybook",
  sectionTitle: "Read my story",
  sectionSubtext: "How I transitioned from microbiology to product design.",
  runningHeader: "My Journey into Product Design",
  coverTitle: "My Journey into Product Design",
  coverSubtitleLines: [
    "How I went from a Microbiologist",
    "to Product Design Manager",
  ] as const,
  coverCta: "read",
  backCoverCta: "read again",
  pages: [
    {
      id: "page-1-powerpoint",
      pageNumber: 1,
      era: "Age 8 · First stories",
      layout: "image-first",
      body: "I've been visualizing stories since I was 8, first in PowerPoint. I believe all products tell a story through the experience they create. The more people connect with a product's story, the more they love using that product. When I was 8, I'd use Microsoft PowerPoint to create stories using slide animations to move clipart characters across the screen.",
      imageTone: "from-[#f8dccb] to-[#f1bfa4]",
      image: {
        src: undefined,
        alt: "Childhood PowerPoint clipart stories and animations",
        label: "Age 8 · 16:10 · PowerPoint story still or childhood sketch",
        ratio: "16/10",
      },
    },
    {
      id: "page-2-web-design",
      pageNumber: 2,
      era: "2015 · High school",
      layout: "text-first",
      body: "My journey into Product Design had unexpected moments. I discovered my love for coding and design when I learned HTML, CSS, and got exposed to the Adobe Suite products in high school Web Design classes. I got to mentor underclassmen to build websites and won 2nd place in a national FBLA competition for web design in 2015.",
      imageTone: "from-[#f6e4c8] to-[#ebd0a7]",
      image: {
        src: undefined,
        alt: "Early visual storytelling — decks, websites, or FBLA competition work",
        label: "High school web design · 16:10 · FBLA or early site",
        ratio: "16/10",
      },
    },
    {
      id: "page-3-microbiology",
      pageNumber: 3,
      era: "2019 · The science detour",
      layout: "image-first",
      body: [
        "After high school, I pivoted to the sciences to, ",
        createElement("em", { key: "yes" }, "yes"),
        ", become a doctor. I studied biochemistry, did undergraduate research on parasites, and worked as a Lead Microbiologist after graduating college in 2019. However, my love for design always stuck with me.",
      ],
      imageTone: "from-[#dfe8f4] to-[#c5d4e8]",
      image: {
        src: undefined,
        alt: "Biochemistry research and microbiology lab work",
        label: "Science path · 16:10 · lab or research photo",
        ratio: "16/10",
      },
    },
    {
      id: "page-4-the-leap",
      pageNumber: 4,
      era: "2021–2022 · The leap",
      layout: "text-first",
      body: "I eventually decided to take a leap and fully embrace my calling as a designer. I started my journey through freelance work. I designed video conferencing platforms and AR/AI enabled products. I completed my Google UX Design Certification and got a M.A. in Psychology in 2022.",
      imageTone: "from-[#dfe8d6] to-[#c5d6b8]",
      image: {
        src: undefined,
        alt: "Freelance product design — conferencing and AR/AI work",
        label: "Freelance era · 16:10 · product UI or work setup",
        ratio: "16/10",
      },
    },
    {
      id: "page-5-careportal",
      pageNumber: 5,
      era: "2022–2025 · CarePortal",
      layout: "image-first",
      body: "Then, I got the most amazing opportunity to work for CarePortal in 2022. I was one of the founding designers and became a Product Design Manager. The designs and systems I created continue to fuel their mission of meeting needs of kids and families in crisis.",
      imageTone: "from-[#dfe8f4] to-[#c5d4e8]",
      image: {
        src: undefined,
        alt: "CarePortal product and team leadership",
        label: "CarePortal era · 16:10 · product UI or team photo",
        ratio: "16/10",
      },
    },
    {
      id: "page-6-full-circle",
      pageNumber: 6,
      era: "2025–Now · Full circle",
      layout: "text-first",
      body: "After successfully completing the projects I started at CarePortal, I was ready to take care of my family and develop myself further. I built systems for toddlerhood, reconnected with 2D art and singing, mentored aspiring designers, completed certifications, and went back full circle to my love of design and code through vibe coding.",
      imageTone: "from-[#dfe8d6] to-[#c5d6b8]",
      image: {
        src: undefined,
        alt: "Family, art, mentoring, and building in the present",
        label: "Now · 16:10 · art, family, or candid",
        ratio: "16/10",
      },
    },
    {
      id: "page-7-next-chapter",
      pageNumber: 7,
      era: "Next chapter",
      layout: "image-first",
      body: "My story is still being written, but I want my next chapter to continue being about building complex care systems. I'm passionate about designing solutions that emotionally resonate, people actually enjoy using, and leave an impact bigger than I can imagine.",
      imageTone: "from-[#f8dccb] to-[#dfe8f4]",
      image: {
        src: undefined,
        alt: "What's next — care systems and human-centered product work",
        label: "Next chapter · 16:10 · mood or work-in-progress",
        ratio: "16/10",
      },
    },
    {
      id: "page-8-to-be-continued",
      pageNumber: 8,
      era: "To be continued",
      layout: "text-first",
      body: "Whether it's untangling a legacy platform, shaping a 0→1 product, or mentoring the next wave of designers, I'd love to build what comes next together.",
      imageTone: "from-[#f1ece4] to-[#e4dad0]",
      image: {
        src: undefined,
        alt: "Candid portrait or personal doodle closing the storybook",
        label: "Closing vignette · 16:10 · candid photo or doodle",
        ratio: "16/10",
      },
    },
  ] satisfies StorybookPage[],
};
