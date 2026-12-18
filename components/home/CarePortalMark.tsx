import Image from "next/image";

/** CarePortal logo used in the featured work header. */
export function CarePortalMark({
  className = "",
  logoSrc = "/images/landing/careportal-logo.svg",
}: {
  className?: string;
  logoSrc?: string;
}) {
  return (
    <span
      className={`relative inline-flex size-12 shrink-0 items-center justify-center ${className}`.trim()}
      aria-hidden
    >
      <Image
        src={logoSrc}
        alt=""
        width={48}
        height={48}
        className="h-full w-full object-contain"
      />
    </span>
  );
}