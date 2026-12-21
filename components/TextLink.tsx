import Link from "next/link";
import type { ReactNode } from "react";

const TEXT_LINK_CLASS =
  "inline-flex items-center font-mono text-sm font-normal leading-normal uppercase text-link underline decoration-from-font underline-offset-4 transition-colors duration-300 ease-out hover:text-link-hover active:text-slate-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-deep";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  /** Append the trailing arrow used on portfolio text links. Defaults to true. */
  showArrow?: boolean;
  className?: string;
};

/**
 * Standard portfolio text link: DM Mono Regular 14px (`text-sm`), underlined,
 * in design-system link blue (`text-link` / `#0082B2`).
 */
export function TextLink({
  href,
  children,
  showArrow = true,
  className = "",
}: TextLinkProps) {
  const classes = `${TEXT_LINK_CLASS} ${className}`.trim();
  const isExternal = href.startsWith("http");
  const isInternalRoute = href.startsWith("/");

  const content = (
    <>
      {children}
      {showArrow ? " →" : null}
      {isExternal ? (
        <span className="sr-only"> (opens in a new tab)</span>
      ) : null}
    </>
  );

  if (isInternalRoute) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={classes}
    >
      {content}
    </a>
  );
}
