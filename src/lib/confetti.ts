import confetti from "canvas-confetti";

const colors = ["#C96B65", "#E7BD72", "#315C4C", "#A8BDA8", "#ffffff"];

/** Explosão de confete (não roda para quem ativou "reduzir movimento"). */
export function celebrate() {
  const base = { colors, zIndex: 50, disableForReducedMotion: true };
  confetti({ ...base, particleCount: 120, spread: 80, origin: { y: 0.6 } });
  setTimeout(() => {
    confetti({ ...base, particleCount: 60, angle: 60, spread: 60, origin: { x: 0, y: 0.7 } });
    confetti({ ...base, particleCount: 60, angle: 120, spread: 60, origin: { x: 1, y: 0.7 } });
  }, 250);
}
