import confetti, { type Options } from "canvas-confetti";

/** Bindery's accent colours: orange, sky, lilac, green, butter, peach. */
const COLORS = ["#ff6b35", "#2f6fdb", "#6a4fd1", "#1f8a4c", "#f2c94c", "#ffb38a"];

const base: Options = {
  colors: COLORS,
  disableForReducedMotion: true,
  zIndex: 60,
  ticks: 280,
  scalar: 1.05,
};

/** Confetti from every side of the screen when a book is finished: sides, bottom, a rain from the top, then the corners. */
export function celebrate() {
  confetti({ ...base, particleCount: 80, angle: 60, spread: 70, startVelocity: 58, origin: { x: 0, y: 0.65 } });
  confetti({ ...base, particleCount: 80, angle: 120, spread: 70, startVelocity: 58, origin: { x: 1, y: 0.65 } });
  confetti({ ...base, particleCount: 70, angle: 90, spread: 110, startVelocity: 62, origin: { x: 0.5, y: 1.05 } });
  confetti({ ...base, particleCount: 90, angle: 270, spread: 170, startVelocity: 22, gravity: 0.7, origin: { x: 0.5, y: -0.1 } });
  window.setTimeout(() => {
    confetti({ ...base, particleCount: 60, angle: 45, spread: 60, startVelocity: 65, origin: { x: 0, y: 1 } });
    confetti({ ...base, particleCount: 60, angle: 135, spread: 60, startVelocity: 65, origin: { x: 1, y: 1 } });
  }, 320);
}
