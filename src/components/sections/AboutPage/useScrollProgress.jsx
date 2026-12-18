import { useEffect, useRef } from "react";

/**
 * Writes the element's scroll progress (0 → 1) to the CSS variable --p.
 * No React re-renders: the animation itself lives entirely in CSS.
 * `distance` is the share of the viewport height needed to reach 1.
 */
export default function useScrollProgress(distance = 0.55) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.style.setProperty("--p", "1");
      return undefined;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top } = element.getBoundingClientRect();
      const progress = (window.innerHeight * 0.9 - top) / (window.innerHeight * distance);
      element.style.setProperty("--p", Math.min(1, Math.max(0, progress)).toFixed(3));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true, capture: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request, { capture: true });
      window.removeEventListener("resize", request);
    };
  }, [distance]);

  return ref;
}