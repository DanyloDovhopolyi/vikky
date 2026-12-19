"use client";

import { useSyncExternalStore } from "react";

/**
 * True once the page is scrolled past `ratio` of the viewport height (minus
 * `offset` px). Read from the live scroll position, so a browser that
 * restores the scroll on reload gets the right state at once, not only after
 * the next scroll event. Server and hydration render: false.
 */
export function useScrolledPast(ratio: number, offset = 0) {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("scroll", onChange, { passive: true });
      window.addEventListener("resize", onChange);
      return () => {
        window.removeEventListener("scroll", onChange);
        window.removeEventListener("resize", onChange);
      };
    },
    () => window.scrollY > window.innerHeight * ratio - offset,
    () => false,
  );
}
