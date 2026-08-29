"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { analyticsConfigured, readConsent, writeConsent, type ConsentState } from "@/lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/**
 * Cookie preference UI + consent-gated GA4 loader.
 *
 * - Renders nothing at all when no analytics provider is configured
 *   (no non-essential cookies → no banner needed).
 * - "Reddet" and "Kabul et" are equal-weight buttons.
 * - GA4 is injected only after "accepted"; rejection loads nothing.
 * - Preferences can be reopened from the footer ("Çerez tercihleri").
 */
export function ConsentBanner() {
  const [state, setState] = useState<ConsentState>("unset");
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const current = readConsent();
    setState(current);
    setOpen(current === "unset");

    function onConsent(e: Event) {
      const s = (e as CustomEvent<ConsentState>).detail;
      setState(s);
      setOpen(s === "unset");
    }
    function onOpen() {
      setOpen(true);
    }
    window.addEventListener("gmm:consent", onConsent);
    window.addEventListener("gmm:open-consent", onOpen);
    return () => {
      window.removeEventListener("gmm:consent", onConsent);
      window.removeEventListener("gmm:open-consent", onOpen);
    };
  }, []);

  if (!analyticsConfigured || !mounted) return null;

  return (
    <>
      {state === "accepted" && GA_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}

      {open ? (
        <div
          role="region"
          aria-label="Çerez tercihleri"
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-2xl rounded-lg border border-line bg-white p-4 shadow-soft sm:inset-x-6 sm:bottom-6 sm:p-5"
        >
          <p className="text-sm text-ink-2">
            Bu site, ziyaret istatistiklerini anlamak için isteğe bağlı analitik çerezler kullanabilir. Bu çerezler
            yalnızca izin verirseniz yüklenir; reddetmeniz sitenin kullanımını etkilemez.{" "}
            <Link href="/gizlilik-ve-cerez-politikasi" className="underline underline-offset-2">
              Çerez politikası
            </Link>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => writeConsent("rejected")}
              className="min-h-11 rounded-md border border-line-2 bg-white px-4 text-sm font-medium text-ink hover:bg-paper-2"
            >
              Reddet
            </button>
            <button
              type="button"
              onClick={() => writeConsent("accepted")}
              className="min-h-11 rounded-md border border-pine bg-pine px-4 text-sm font-medium text-white hover:bg-pine-2"
            >
              Kabul et
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

/** Footer trigger – reopens the banner. */
export function CookiePreferencesButton({ className }: { className?: string }) {
  if (!analyticsConfigured) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("gmm:open-consent"))}
    >
      Çerez tercihleri
    </button>
  );
}
