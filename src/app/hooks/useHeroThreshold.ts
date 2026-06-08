"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Measures the bottom edge of a hero section element and returns a stable ref
 * with the threshold value. Updates on window resize without causing re-renders.
 */
export default function useHeroThreshold(
  heroRef: RefObject<HTMLElement | null>
) {
  const thresholdRef = useRef(600);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const measure = () => {
      thresholdRef.current = el.offsetTop + el.offsetHeight;
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [heroRef]);

  return thresholdRef;
}
