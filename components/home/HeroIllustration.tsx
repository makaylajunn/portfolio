import happySvg from "./happy.svg";
import nervousSvg from "./nervous.svg";
import sadSvg from "./sad.svg";
import type { CSSProperties } from "react";

function staticAssetSrc(imported: string | { src: string }): string {
  return typeof imported === "string" ? imported : imported.src;
}

const FACES = [
  {
    src: staticAssetSrc(happySvg),
    className: "size-[clamp(4.5rem,14vw,7.5rem)] -rotate-6",
    style: { "--d": "120ms" } as CSSProperties,
  },
  {
    src: staticAssetSrc(nervousSvg),
    className: "size-[clamp(3.75rem,11vw,6.25rem)] z-10 -mt-6 rotate-3",
    style: { "--d": "220ms" } as CSSProperties,
  },
  {
    src: staticAssetSrc(sadSvg),
    className: "size-[clamp(3.25rem,9vw,5.5rem)] -mt-4 -rotate-12",
    style: { "--d": "320ms" } as CSSProperties,
  },
];

type HeroIllustrationProps = {
  alt: string;
};

export function HeroIllustration({ alt }: HeroIllustrationProps) {
  return (
    <figure
      className="relative mx-auto flex max-w-[min(100%,520px)] items-end justify-center gap-1 pb-2 md:max-w-none md:pb-4"
      aria-label={alt}
    >
      {FACES.map((face) => (
        <img
          key={face.src}
          src={face.src}
          alt=""
          draggable={false}
          className={`rise block shrink-0 object-contain drop-shadow-sm ${face.className}`}
          style={face.style}
        />
      ))}
    </figure>
  );
}