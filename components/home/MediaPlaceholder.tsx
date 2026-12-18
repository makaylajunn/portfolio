import { ImageIcon } from "@/components/case-study/shared";

type MediaPlaceholderProps = {
  label: string;
  /** Accessible name when the label is decorative metadata. */
  alt: string;
  className?: string;
  aspectClassName?: string;
};

/** Token-based media stand-in until real assets ship. */
export function MediaPlaceholder({
  label,
  alt,
  className = "",
  aspectClassName = "min-h-[12rem]",
}: MediaPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-sand text-center ${aspectClassName} ${className}`.trim()}
    >
      <div aria-hidden className="dots absolute inset-0" />
      <ImageIcon className="relative size-8 text-ink-muted-soft" />
      <span className="relative px-4 font-mono text-label uppercase text-ink-muted-soft">
        {label}
      </span>
    </div>
  );
}