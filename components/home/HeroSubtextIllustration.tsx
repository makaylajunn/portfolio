import Image from "next/image";
import { LANDING_HERO } from "@/lib/home/landing";

/** Figma “here’s my work” doodle — desktop bio row, right of subtext (node 2655:16890). */
export function HeroSubtextIllustration({
  touchClass = "",
}: {
  touchClass?: string;
}) {
  const { subtextIllustration } = LANDING_HERO;
  if (!subtextIllustration.src) return null;

  return (
    <figure
      className={`hero-subtext-illustration relative shrink-0 ${touchClass}`.trim()}
      aria-hidden
      data-name="hero-subtext-illustration"
    >
      <Image
        src={subtextIllustration.src}
        alt=""
        width={154}
        height={79}
        className="block h-auto w-full max-w-none"
        priority
      />
    </figure>
  );
}