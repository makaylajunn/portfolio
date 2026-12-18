/** CarePortal monogram used in the featured work header. */
export function CarePortalMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-control bg-[#e85d04] font-secondary text-sm font-bold tracking-tight text-white ${className}`.trim()}
      aria-hidden
    >
      CP
    </span>
  );
}