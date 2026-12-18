/** Small hand-drawn accent beside the hero bio. Decorative only. */
export function HeroDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      aria-hidden
      className={`text-ink-muted-soft ${className}`.trim()}
    >
      <path
        d="M4 22c8-14 20-18 32-14 6 2 10 8 12 14"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M36 8l4 3-5 2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}