import type { ImageSpec } from "@/lib/case-studies/types";
import { ImageSlot, ratioClass } from "@/components/case-study/shared";

type MediaPlaceholderProps = {
  image: ImageSpec;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Labeled image slot using the site-wide placeholder gradient (see design-system §9).
 * Parent supplies aspect ratio via `image.ratio` unless `className` sets layout.
 */
export function MediaPlaceholder({
  image,
  className = "",
  sizes,
  priority,
}: MediaPlaceholderProps) {
  const ratio = image.ratio ?? "16/10";
  return (
    <div
      className={`relative overflow-hidden bg-[#e6e3de] ${ratioClass(ratio)} ${className}`.trim()}
    >
      <ImageSlot image={image} sizes={sizes} priority={priority} />
    </div>
  );
}