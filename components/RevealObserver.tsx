"use client";

import { useEffect } from "react";

/**
 * Lightweight scroll-reveal: adds .is-visible to [data-reveal] elements as they
 * enter the viewport. Keeps mobile JS work low.
 * Without JS (or with reduced motion) everything is visible by default.
 */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    // Observe first; the initial callback reports what is already in view.
    // (No getBoundingClientRect here: it would force a synchronous layout.)
    for (const el of els) io.observe(el);
    requestAnimationFrame(() => root.classList.add("reveal-ready"));
    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
  return null;
}
