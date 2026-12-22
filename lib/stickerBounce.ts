/**
 * Smooth, single soft press-and-bounce spring shared by interactive hero
 * stickers (enlarged desktop bunny sticker + desktop/mobile hero portrait).
 *
 * Uses a continuous damped spring driven by requestAnimationFrame so a single
 * click produces one gentle, non-abrasive cushion bounce, while rapid clicks
 * smoothly compound momentum without snapping or resetting mid-flight.
 */

type SpringState = {
  disp: number;
  vel: number;
  lastTime: number;
  lastClick: number;
  combo: number;
  rafId: number | null;
};

const springs = new WeakMap<HTMLElement, SpringState>();

const STIFFNESS = 190;
const DAMPING = 11.5;
const BASE_IMPULSE = 1.05;
const COMBO_WINDOW_MS = 380;
const MAX_COMBO = 5;
const COMBO_STEP = 0.24;
const MAX_PRESS = 0.14;
const MAX_LIFT = 0.06;
const SETTLE_EPS = 0.0004;

function applyTransform(el: HTMLElement, disp: number) {
  const clamped = Math.max(-MAX_LIFT, Math.min(MAX_PRESS, disp));
  const scaleX = 1 - clamped * 0.72;
  const scaleY = 1 - clamped;
  const translateY = clamped * 36;
  el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;
}

export function playStickerBounce(el: HTMLElement | null) {
  if (!el || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const now = performance.now();
  let state = springs.get(el);
  if (!state) {
    state = {
      disp: 0,
      vel: 0,
      lastTime: now,
      lastClick: -Infinity,
      combo: 0,
      rafId: null,
    };
    springs.set(el, state);
  }

  state.combo =
    now - state.lastClick < COMBO_WINDOW_MS
      ? Math.min(state.combo + 1, MAX_COMBO)
      : 0;
  state.lastClick = now;

  const multiplier = 1 + state.combo * COMBO_STEP;
  state.vel = Math.max(state.vel * 0.4, 0) + BASE_IMPULSE * multiplier;
  state.lastTime = now;

  if (state.rafId !== null) return;

  const tick = (frameTime: number) => {
    if (!state) return;
    const dt = Math.min((frameTime - state.lastTime) / 1000, 0.032);
    state.lastTime = frameTime;

    // Two sub-steps keep spring integration rock-solid even on 60Hz displays.
    const halfDt = dt * 0.5;
    for (let i = 0; i < 2; i++) {
      const accel = -STIFFNESS * state.disp - DAMPING * state.vel;
      state.vel += accel * halfDt;
      state.disp += state.vel * halfDt;
    }

    if (
      Math.abs(state.disp) < SETTLE_EPS &&
      Math.abs(state.vel) < SETTLE_EPS
    ) {
      state.disp = 0;
      state.vel = 0;
      state.rafId = null;
      el.style.transform = "";
      return;
    }

    applyTransform(el, state.disp);
    state.rafId = requestAnimationFrame(tick);
  };

  state.rafId = requestAnimationFrame(tick);
}
