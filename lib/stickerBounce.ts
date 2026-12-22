/**
 * Tactile press-and-bounce spring animation shared by interactive hero stickers
 * (enlarged desktop bunny sticker + desktop/mobile hero portrait).
 *
 * Uses WAAPI so rapid repeated clicks/taps cancel any in-flight bounce and
 * immediately re-squish from the press state without dropping clicks or
 * remounting DOM nodes.
 */

const activeBounces = new WeakMap<HTMLElement, Animation>();

const BOUNCE_KEYFRAMES: Keyframe[] = [
  { transform: "scale(1, 1) translateY(0px)", offset: 0 },
  { transform: "scale(0.91, 0.87) translateY(3px)", offset: 0.16 },
  { transform: "scale(1.06, 1.08) translateY(-4px)", offset: 0.42 },
  { transform: "scale(0.97, 0.98) translateY(1px)", offset: 0.65 },
  { transform: "scale(1.02, 1.015) translateY(-1px)", offset: 0.84 },
  { transform: "scale(1, 1) translateY(0px)", offset: 1 },
];

const BOUNCE_OPTIONS: KeyframeAnimationOptions = {
  duration: 460,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
};

export function playStickerBounce(el: HTMLElement | null) {
  if (!el || typeof el.animate !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  activeBounces.get(el)?.cancel();
  const anim = el.animate(BOUNCE_KEYFRAMES, BOUNCE_OPTIONS);
  activeBounces.set(el, anim);
}
