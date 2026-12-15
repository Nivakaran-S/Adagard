/** The visitor's reduce-motion setting, unless this browser opted back in with ?motion=on. */
export const reducedMotion = () =>
  document.documentElement.dataset.motion !== "on" && matchMedia("(prefers-reduced-motion: reduce)").matches;
