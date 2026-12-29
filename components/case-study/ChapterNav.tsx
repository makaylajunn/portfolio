"use client";

import { scrollToSectionId } from "@/lib/smoothScroll";
import { useEffect, useState } from "react";

export type CaseStudyNavItem = {
  id: string;
  label: string;
  iconSrc: string;
};

/**
 * Figma 2739:94 ("Case Studies - Navigation").
 * Desktop (lg+): sticky vertical left rail with 14px icons + 16px DM Mono uppercase labels.
 * Mobile / tablet (< lg): sticky horizontal scrollable bar directly beneath SiteNav.
 */
export function ChapterNav({
  items,
  variant = "desktop",
}: {
  items: CaseStudyNavItem[];
  variant?: "desktop" | "mobile";
}) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "context");

  useEffect(() => {
    const els = items
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );

    els.forEach((el) => io.observe(el));

    const onScroll = () => {
      if (window.scrollY < 160 && items[0]) {
        setActive(items[0].id);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  if (variant === "mobile") {
    return (
      <nav
        aria-label="Case study sections"
        className="sticky top-[4.5rem] z-30 -mx-6 mb-8 border-b border-divider/70 bg-oatmeal/90 px-6 py-3 backdrop-blur-md lg:hidden"
      >
        <ul className="flex items-center gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const isCurrent = active === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(item.id);
                    scrollToSectionId(item.id);
                  }}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`inline-flex min-h-8 items-center gap-2 rounded-lg font-mono text-sm uppercase leading-none whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-deep ${
                    isCurrent
                      ? "font-medium text-ink"
                      : "text-landing-bio hover:text-ink"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.iconSrc}
                    alt=""
                    aria-hidden="true"
                    width={14}
                    height={14}
                    className={`size-3.5 shrink-0 transition-opacity duration-200 ${
                      isCurrent ? "opacity-100" : "opacity-65"
                    }`}
                  />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-32 hidden self-start lg:block"
    >
      <ul className="flex flex-col gap-6">
        {items.map((item) => {
          const isCurrent = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(item.id);
                  scrollToSectionId(item.id);
                }}
                aria-current={isCurrent ? "location" : undefined}
                className={`group inline-flex min-h-7 items-center gap-2 rounded-lg font-mono text-base uppercase leading-none whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep ${
                  isCurrent
                    ? "font-medium text-ink"
                    : "font-normal text-landing-bio hover:text-ink"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.iconSrc}
                  alt=""
                  aria-hidden="true"
                  width={14}
                  height={14}
                  className={`size-3.5 shrink-0 transition-opacity duration-200 ${
                    isCurrent
                      ? "opacity-100"
                      : "opacity-65 group-hover:opacity-100"
                  }`}
                />
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
