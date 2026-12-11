/** Seconds before the hero animates in: long on first visit (preloader plays), short after. */
export function introDelay(): number {
  if (typeof document === "undefined") return 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  return document.documentElement.classList.contains("seen") ? 0.3 : 2.2;
}
