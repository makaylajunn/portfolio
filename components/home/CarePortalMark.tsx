import Image from "next/image";

/** CarePortal logo used in the featured work header. */
export function CarePortalMark({
  className = "",
  logoSrc = "/images/home/careportal-logo.png",
}: {
  className?: string;
  logoSrc?: string;
}) {
  return (
  <span
    className={`relative inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-control bg-careportal-brand ${className}`.trim()}
    aria-hidden
  >
    <Image
      src={logoSrc}
      alt=""
      width={44}
      height={44}
      className="h-full w-full object-contain p-1.5"
    />
  </span>
  );
}