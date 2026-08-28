"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isAnalyticsEvent, track } from "@/lib/analytics";

/**
 * One delegated click listener for the whole site. Any element rendered by a
 * server component can opt in with:
 *   data-track="phone_click" data-track-location="footer" data-track-label="..."
 * No PII is ever read from the DOM.
 */
export function AnalyticsListener() {
  const pathname = usePathname();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      const ev = el.dataset.track;
      if (!ev || !isAnalyticsEvent(ev)) return;
      track(ev, { location: el.dataset.trackLocation, label: el.dataset.trackLabel });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  // Page-type views (service/guide) are reported from a data attribute on <main>.
  useEffect(() => {
    const main = document.querySelector<HTMLElement>("main[data-view]");
    if (!main) return;
    const ev = main.dataset.view;
    if (ev && isAnalyticsEvent(ev)) track(ev, { label: main.dataset.viewLabel, location: pathname });
  }, [pathname]);

  return null;
}
