/**
 * Conversion-event abstraction.
 *
 * Components never talk to a vendor directly. Server components mark
 * elements with `data-track="<event>"` (+ optional `data-track-label`);
 * a single client listener (AnalyticsListener) forwards clicks to `track()`.
 * Forms call `track()` directly.
 *
 * `track()` is a no-op unless (a) a provider is configured and (b) the visitor
 * has accepted analytics cookies. It also always dispatches a DOM CustomEvent
 * so future providers (or tests) can subscribe without touching components.
 *
 * NEVER pass personally identifiable values (name, phone, email, message).
 */
import { analyticsConfigured, readConsent } from "./consent";

export type AnalyticsEvent =
  | "cta_consultation_click"
  | "phone_click"
  | "email_click"
  | "directions_click"
  | "service_view"
  | "guide_view"
  | "form_start"
  | "form_submit_success"
  | "form_submit_error"
  | "intent_select";

export interface AnalyticsProps {
  /** Where the interaction happened (e.g. "hero", "footer", "service:muhasebe") */
  location?: string;
  /** Non-PII label (e.g. topic slug) */
  label?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: AnalyticsEvent, props: AnalyticsProps = {}) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new CustomEvent("gmm:track", { detail: { event, ...props } }));

  if (!analyticsConfigured || readConsent() !== "accepted") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", event, {
      event_category: "conversion",
      event_label: props.label,
      location: props.location,
    });
  }
}

export function isAnalyticsEvent(v: string): v is AnalyticsEvent {
  return [
    "cta_consultation_click",
    "phone_click",
    "email_click",
    "directions_click",
    "service_view",
    "guide_view",
    "form_start",
    "form_submit_success",
    "form_submit_error",
    "intent_select",
  ].includes(v);
}
