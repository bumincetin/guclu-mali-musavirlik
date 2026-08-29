/**
 * Cookie / analytics consent (client-side helpers).
 *
 * - Strictly necessary cookies: none are set by the site itself today.
 * - Non-essential analytics (GA4) loads ONLY after explicit "accept".
 * - "Reject" is stored just like "accept" so the banner does not nag.
 * - The preference lives in a first-party cookie + localStorage mirror.
 */

export type ConsentState = "accepted" | "rejected" | "unset";

export const CONSENT_COOKIE = "gmm_consent";
const CONSENT_MAX_AGE_DAYS = 180;

export function readConsent(): ConsentState {
  if (typeof document === "undefined") return "unset";
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=(accepted|rejected)`));
  if (m) return m[1] as ConsentState;
  try {
    const ls = window.localStorage.getItem(CONSENT_COOKIE);
    if (ls === "accepted" || ls === "rejected") return ls;
  } catch {
    /* storage may be unavailable */
  }
  return "unset";
}

export function writeConsent(state: Exclude<ConsentState, "unset">) {
  if (typeof document === "undefined") return;
  const maxAge = CONSENT_MAX_AGE_DAYS * 24 * 60 * 60;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${state}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
  try {
    window.localStorage.setItem(CONSENT_COOKIE, state);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent<ConsentState>("gmm:consent", { detail: state }));
}

export function clearConsent() {
  if (typeof document === "undefined") return;
  document.cookie = `${CONSENT_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax`;
  try {
    window.localStorage.removeItem(CONSENT_COOKIE);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent<ConsentState>("gmm:consent", { detail: "unset" }));
}

/** True when a non-essential analytics provider is configured at build time. */
export const analyticsConfigured = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
