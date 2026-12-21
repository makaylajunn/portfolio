import cursorSvg from "./cursor.svg";
import emailSvg from "./email.svg";
import frogSvg from "./frog.svg";
import heartSvg from "./heart.svg";
import linkedinSvg from "./linkedin.svg";
import readSvg from "./read.svg";
import restartSvg from "./restart.svg";
import smileySvg from "./smiley.svg";
import sparklesSvg from "./sparkles.svg";
import starSvg from "./star.svg";
import thumbtackSvg from "./thumbtack.svg";
import tulipSvg from "./tulip.svg";

/**
 * Icons from this folder. The exported files use fill="white", which would
 * vanish on the oatmeal background, so each path is drawn with `currentColor`
 * and picks up the ink of the label or control it sits in.
 */

type IconProps = { className?: string };

function asSvgSource(source: unknown): string {
  if (typeof source === "string") return source;
  if (
    source &&
    typeof source === "object" &&
    "default" in source &&
    typeof (source as { default: unknown }).default === "string"
  ) {
    return (source as { default: string }).default;
  }
  const detail =
    source && typeof source === "object"
      ? `${source.constructor?.name}:{${Object.keys(source).join(",")}}`
      : String(source);
  throw new Error(`SVG import was not text (${typeof source} ${detail})`);
}

function readSvgPaths(source: unknown) {
  const text = asSvgSource(source);
  const viewBox = text.match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 21 20";
  const paths = [...text.matchAll(/<path\b[^>]*\sd="([^"]+)"/g)].map(
    (match) => match[1],
  );
  return { viewBox, paths };
}

const cursor = readSvgPaths(cursorSvg);
const email = readSvgPaths(emailSvg);
const frog = readSvgPaths(frogSvg);
const heart = readSvgPaths(heartSvg);
const linkedin = readSvgPaths(linkedinSvg);
const readIconData = readSvgPaths(readSvg);
const restart = readSvgPaths(restartSvg);
const smiley = readSvgPaths(smileySvg);
const sparkles = readSvgPaths(sparklesSvg);
const star = readSvgPaths(starSvg);
const thumbtack = readSvgPaths(thumbtackSvg);
const tulip = readSvgPaths(tulipSvg);

/** Sparkles geometry, shared with the animated logo mark (`LogoSparkle`). */
export const SPARKLES_VIEWBOX = sparkles.viewBox;
export const SPARKLES_PATHS = {
  star: sparkles.paths[0] ?? "",
  plusBottom: sparkles.paths[1] ?? "",
  plusTop: sparkles.paths[2] ?? "",
} as const;

function PixelIcon({
  viewBox,
  paths,
  className = "",
}: IconProps & { viewBox: string; paths: string[] }) {
  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      aria-hidden
      className={className}
    >
      {paths.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  );
}

/** Pointer arrow with a tail. Work. */
export function CursorIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={cursor.viewBox}
      paths={cursor.paths}
      className={className}
    />
  );
}

/** Closed envelope. Contact. */
export function EmailIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={email.viewBox}
      paths={email.paths}
      className={className}
    />
  );
}

/** Pixel smiley. About. */
export function SmileyIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={smiley.viewBox}
      paths={smiley.paths}
      className={className}
    />
  );
}

/** Frog face. Fun. */
export function FrogIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={frog.viewBox}
      paths={frog.paths}
      className={className}
    />
  );
}

/** Four-point star with two small plus accents. */
export function SparklesIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={SPARKLES_VIEWBOX}
      paths={[
        SPARKLES_PATHS.star,
        SPARKLES_PATHS.plusBottom,
        SPARKLES_PATHS.plusTop,
      ]}
      className={className}
    />
  );
}

/** Open book icon (`read.svg`) used for storybook and memories CTAs. */
export function ReadIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={readIconData.viewBox}
      paths={readIconData.paths}
      className={className}
    />
  );
}

/** Counter-clockwise restart arrow icon (`restart.svg`). */
export function RestartIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={restart.viewBox}
      paths={restart.paths}
      className={className}
    />
  );
}

/** Framed portrait icon (`linkedin.svg`) used for the "view my memories" CTA. */
export function MemoriesIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={linkedin.viewBox}
      paths={linkedin.paths}
      className={className}
    />
  );
}

/** Hand-drawn star icon (`star.svg`), used as a decorative scrapbook sticker. */
export function StarDoodleIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={star.viewBox}
      paths={star.paths}
      className={className}
    />
  );
}

/** Hand-drawn heart icon (`heart.svg`), used as a decorative scrapbook sticker. */
export function HeartDoodleIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={heart.viewBox}
      paths={heart.paths}
      className={className}
    />
  );
}

/** Hand-drawn tulip icon (`tulip.svg`), used as a decorative scrapbook sticker. */
export function TulipDoodleIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={tulip.viewBox}
      paths={tulip.paths}
      className={className}
    />
  );
}

/** Hand-drawn thumbtack icon (`thumbtack.svg`), used as a decorative scrapbook sticker. */
export function ThumbtackDoodleIcon({ className = "" }: IconProps) {
  return (
    <PixelIcon
      viewBox={thumbtack.viewBox}
      paths={thumbtack.paths}
      className={className}
    />
  );
}
