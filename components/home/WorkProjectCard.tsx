"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ImageSlot,
  MONO_LABEL,
  ratioClass,
} from "@/components/case-study/shared";
import { CarePortalMark } from "@/components/home/CarePortalMark";
import { MemoriesCarouselDialog } from "@/components/home/MemoriesCarouselDialog";
import type { LandingWorkProject } from "@/lib/home/landing";

function MemoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
    >
      <path
        d="M12.5618 12.4881C12.7016 12.4881 12.9079 12.6842 12.9157 11.9483C12.9259 11.1522 12.7095 11.3764 12.5774 11.3663C10.9251 11.2506 9.27125 11.5444 7.62125 10.9983C7.42907 10.9342 7.14939 10.8584 7.15562 11.8584C7.16187 12.6788 7.42359 12.5866 7.60172 12.5905C8.40954 12.6061 9.21735 12.4928 10.0259 12.4928C10.8337 12.4928 11.7157 12.4967 12.5602 12.4889L12.5618 12.4881Z"
        fill="currentColor"
      />
      <path
        d="M12.5782 6.75786C10.9258 6.64223 9.27199 6.93599 7.62199 6.38989C7.4298 6.32583 7.15012 6.25005 7.15635 7.25004C7.1626 8.07036 7.42432 7.97818 7.60245 7.98208C8.41027 7.9977 9.21809 7.88442 10.0266 7.88442C10.8344 7.88442 11.7165 7.88832 12.561 7.88051C12.7008 7.88051 12.9071 8.07661 12.9149 7.34066C12.925 6.54456 12.7086 6.7688 12.5766 6.75863L12.5782 6.75786Z"
        fill="currentColor"
      />
      <path
        d="M2.18816 15.7204C2.26238 16.0461 2.39441 16.3602 2.57253 16.6446C2.66081 16.7868 2.76238 16.9204 2.87253 17.0446C2.9944 17.1805 3.08035 17.2602 3.17018 17.3508L3.71236 17.8891L3.8483 18.0235L3.92017 18.0938L4.01627 18.1836C4.1483 18.2993 4.29205 18.404 4.44595 18.4915C5.06392 18.8477 5.81627 18.9258 6.49195 18.7094C6.72398 18.6375 6.9443 18.5297 7.14585 18.3954C7.3396 18.2696 7.54585 18.0672 7.64585 17.9633L7.88022 17.729L8.08022 17.929C8.1599 18.0071 8.22397 18.079 8.35208 18.193C8.8099 18.6032 9.43022 18.8313 10.0404 18.829C10.6506 18.8313 11.2725 18.6032 11.7288 18.193C11.8545 18.079 11.9209 18.0071 12.0006 17.929L12.2006 17.729L12.4967 18.0251L12.617 18.1407C12.6647 18.1844 12.7131 18.229 12.7647 18.2688C12.867 18.3508 12.9764 18.4251 13.0889 18.4891C13.317 18.6212 13.5647 18.7149 13.8209 18.7688C14.3327 18.879 14.8733 18.8305 15.3592 18.6251C15.6014 18.5227 15.8272 18.3829 16.0249 18.211C16.0749 18.1688 16.1209 18.1251 16.1686 18.079L17.071 17.1766C17.1569 17.0883 17.2413 16.9985 17.3147 16.8985C17.621 16.5102 17.8288 16.0407 17.9108 15.5524C17.9569 15.318 17.9569 15.0305 17.9546 14.868V8.63835L17.9522 6.37268V4.53285L17.9444 4.35471C17.9421 4.2344 17.9264 4.11486 17.9061 3.99456C17.8342 3.55238 17.6678 3.06488 17.3764 2.64846C17.0905 2.2305 16.6983 1.88675 16.2921 1.6844C15.8858 1.47815 15.478 1.41876 15.1897 1.46018C14.8975 1.49612 14.728 1.63831 14.7053 1.81408C14.671 2.2219 15.1514 2.32033 15.6475 2.62423C15.8975 2.77189 16.1616 2.97188 16.3632 3.22813C16.5694 3.47813 16.7155 3.77423 16.7733 4.04845C16.8093 4.2047 16.821 4.36251 16.8257 4.52266L16.8218 5.09298L16.8155 6.23516L16.8077 8.52116L16.7999 13.0915V15.0813C16.7999 15.1595 16.7897 15.2352 16.7796 15.311C16.7358 15.6173 16.6155 15.9071 16.4319 16.1548C16.3843 16.2149 16.3358 16.2766 16.2819 16.3305L16.0882 16.5266L15.4819 17.1329C15.4139 17.2009 15.3436 17.2727 15.296 17.3149C15.1858 17.411 15.0639 17.4931 14.9319 17.5509C14.6702 17.6688 14.3639 17.7009 14.078 17.643C13.7882 17.5813 13.5421 17.4493 13.3179 17.2134L12.5077 16.4055C12.3374 16.2352 12.0616 16.2352 11.8921 16.4055L11.4218 16.8759L11.1874 17.1118C11.1093 17.1899 11.0257 17.2759 10.9694 17.3235C10.7155 17.5516 10.3811 17.6735 10.0397 17.6735C9.69756 17.6735 9.36396 17.5516 9.10771 17.3235C9.05146 17.2735 8.96787 17.1876 8.88975 17.1118L8.65538 16.8759L8.18506 16.4055C8.01475 16.2376 7.74131 16.2352 7.57335 16.4055L6.99131 16.9876L6.70303 17.2735C6.62725 17.3477 6.54287 17.4118 6.45538 17.4673C6.10148 17.6876 5.63741 17.7313 5.24523 17.5891C5.04913 17.5173 4.87101 17.4032 4.72101 17.2509L3.85148 16.3743C3.76554 16.286 3.69757 16.2087 3.63116 16.1165C3.50304 15.9368 3.40695 15.7321 3.35303 15.5204C3.32491 15.4141 3.30694 15.3047 3.29912 15.1946C3.29522 15.1383 3.29287 15.0868 3.29287 15.0266V14.8204L3.29912 13.9962L3.31084 12.3501L3.34288 9.05789L3.38663 5.76572L3.40069 4.94386L3.4085 4.53214C3.41866 4.41808 3.41866 4.31651 3.44288 4.21182C3.51319 3.79386 3.73506 3.40947 4.04288 3.12589C4.35303 2.84152 4.75069 2.66969 5.15851 2.63371C5.20851 2.62589 5.26085 2.63136 5.31242 2.62746H5.49288L5.9046 2.63761L6.72647 2.65949L10.0146 2.75715C11.953 2.82121 14.767 2.89699 14.7028 1.897C14.6505 1.07668 11.9926 1.16886 10.2005 1.16496H7.14813L5.62235 1.16887C4.40438 1.16496 5.01453 1.17512 4.69813 1.24309C4.37 1.31496 4.05438 1.43527 3.75985 1.59699C3.17782 1.92667 2.69578 2.42902 2.40203 3.02902C2.24969 3.32667 2.15203 3.65089 2.09968 3.98137C2.07 4.14543 2.0614 4.3134 2.0575 4.47902V4.86887L2.07781 7.92287L2.11609 14.029L2.12 14.7931C2.12 15.0111 2.11765 15.397 2.19968 15.7134L2.18816 15.7204Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PressLink({
  label,
  href,
  className = "",
  footer = false,
}: {
  label: string;
  href: string;
  className?: string;
  footer?: boolean;
}) {
  const isExternal = href.startsWith("http");
  const footerClass = footer
    ? "font-mono text-sm sm:text-base font-medium uppercase text-ink decoration-ink/35"
    : "font-mono text-label uppercase text-ink decoration-ink/30";

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={`inline-flex max-w-full items-center gap-1.5 rounded-xs underline underline-offset-4 transition-colors hover:text-slate-deep hover:decoration-slate-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep ${footerClass} ${className}`.trim()}
    >
      {label}
      {!footer ? <ArrowUpRight className="size-icon-sm shrink-0" /> : null}
      {isExternal ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

function CompanyMark({
  company,
  logoSrc,
}: {
  company: string;
  logoSrc?: string;
}) {
  if (company === "CarePortal") {
    return <CarePortalMark logoSrc={logoSrc} />;
  }
  return (
    <span
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-control bg-slate-deep font-secondary text-sm font-bold text-white"
      aria-hidden
    >
      {company.slice(0, 2).toUpperCase()}
    </span>
  );
}

function SpecRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="work-project-card__spec-row grid grid-cols-1 gap-3 border-t border-ink/15 py-6 last:pb-0 md:grid-cols-[5.125rem_minmax(0,1fr)] md:items-start md:gap-6">
      <p className={`${MONO_LABEL} md:pt-1`}>{label}</p>
      <div className="min-w-0 font-secondary text-base leading-relaxed text-ink">
        {children}
      </div>
    </div>
  );
}

function ScopeChips({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <span className="work-project-card__scope-chip inline-flex items-center rounded-full bg-sand px-2.5 py-1 font-secondary text-sm leading-normal text-ink">
            {tag}
          </span>
        </li>
      ))}
    </ul>
  );
}

type WorkProjectCardProps = {
  project: LandingWorkProject;
  className?: string;
};

/**
 * Mobile / touch stack: logo → title → dates → description → memories → press.
 * Desktop (lg+): Figma two-column — meta + CTA in col 1, description in col 2.
 * Impact card (Figma 2645:130): bordered card with media → headline + lead →
 * spec rows (Duration, Role, Scope chips, Links).
 */
export function WorkProjectCard({ project, className = "" }: WorkProjectCardProps) {
  const [memoriesOpen, setMemoriesOpen] = useState(false);
  const [memoryIndex, setMemoryIndex] = useState(0);

  function openMemories() {
    setMemoryIndex(0);
    setMemoriesOpen(true);
  }

  return (
    <article
      className={`work-project-card grid grid-cols-1 gap-8 border-t border-ink/10 pt-12 first:border-t-0 first:pt-0 md:gap-10 lg:grid-cols-2 lg:gap-x-12 ${className}`.trim()}
    >
      <div className="work-project-card__logo flex min-w-0 flex-wrap items-center gap-3">
        <CompanyMark company={project.company} logoSrc={project.logoSrc} />
        <p className="work-project-card__company-name hidden font-secondary text-sm font-medium text-ink lg:inline">
          {project.company}
        </p>
      </div>

      <h2 className="work-project-card__title font-primary text-2xl leading-snug text-balance md:text-[2rem] md:leading-[1.35]">
        {project.headline}
      </h2>

      <p className={`work-project-card__period ${MONO_LABEL}`}>{project.period}</p>

      <div className="work-project-card__description min-w-0 space-y-4 font-secondary text-base leading-7 text-ink-muted text-pretty md:text-body-lg md:leading-8 lg:col-start-2 lg:row-span-5 lg:row-start-1 lg:self-start">
        {project.descriptionParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
        {project.descriptionMetrics ? (
          <p className="text-ink">{project.descriptionMetrics}</p>
        ) : null}
      </div>

      <button
        type="button"
        onClick={openMemories}
        aria-haspopup="dialog"
        className="work-project-card__memories inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-full border border-ink bg-transparent px-5 py-2.5 font-secondary text-sm font-medium text-ink transition-colors duration-200 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep"
      >
        <MemoIcon className="size-icon-md shrink-0" />
        {project.memoriesLabel}
      </button>

      <div className="work-project-card__press-links flex flex-col items-start gap-2">
        {project.headerPressLinks.map((link) => (
          <PressLink key={link.label} label={link.label} href={link.href} />
        ))}
      </div>

      <div className="work-project-card__impact flex flex-col gap-6 rounded-2xl border border-ink p-4 sm:p-6 lg:col-span-2">
        <div className="work-project-card__media">
          <div
            className={`relative overflow-hidden rounded-control bg-[#e6e3de] ${ratioClass(project.media.ratio)}`}
          >
            <ImageSlot
              image={project.media}
              sizes="(min-width: 62.5rem) 59.5rem, 100vw"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="work-project-card__outcome flex flex-col gap-4">
            <h3 className="work-project-card__outcome-headline font-primary text-xl leading-snug text-ink text-balance md:text-2xl md:leading-snug">
              {project.outcomeHeadline}
            </h3>
            <p className="font-secondary text-base text-ink text-pretty md:text-body-lg">
              {project.outcomeLead}
            </p>
          </div>

          <div className="work-project-card__specs w-full">
            <SpecRow label="Duration">
              {project.specs.durationDetail ? (
                <>
                  {project.specs.duration}{" "}
                  <span className="text-ink-muted">{project.specs.durationDetail}</span>
                </>
              ) : (
                project.specs.duration
              )}
            </SpecRow>
            <SpecRow label="Role">{project.specs.role}</SpecRow>
            <SpecRow label="Scope">
              <ScopeChips tags={project.specs.scopeTags} />
            </SpecRow>
            <SpecRow label="Links">
              <div className="work-project-card__footer-links flex flex-col items-start gap-2.5">
                {project.footerLinks.map((link) => (
                  <PressLink
                    key={`footer-${link.label}`}
                    label={`${link.label} →`}
                    href={link.href}
                    footer
                  />
                ))}
              </div>
            </SpecRow>
          </div>
        </div>
      </div>

      <MemoriesCarouselDialog
        open={memoriesOpen}
        onClose={() => setMemoriesOpen(false)}
        title={project.headline}
        slides={project.memories}
        index={memoryIndex}
        onIndexChange={setMemoryIndex}
      />
    </article>
  );
}