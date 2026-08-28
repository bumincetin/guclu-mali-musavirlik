"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Global reveal-on-scroll enhancer. Rendered once in the root layout.
 * Server components opt in with `data-reveal` (+ optional style
 * `--reveal-delay`). Content is always visible without JS (see globals.css).
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.setAttribute("data-reveal", "in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).setAttribute("data-reveal", "in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const vh = window.innerHeight;
    nodes.forEach((n) => {
      if (n.getAttribute("data-reveal") === "in") return;
      // Above-the-fold content never waits for an observer callback.
      if (n.getBoundingClientRect().top < vh) {
        n.setAttribute("data-reveal", "in");
        return;
      }
      io.observe(n);
    });
    // Safety net: whatever happens, nothing stays hidden for long.
    const timer = window.setTimeout(() => {
      nodes.forEach((n) => n.setAttribute("data-reveal", "in"));
      io.disconnect();
    }, 4000);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
