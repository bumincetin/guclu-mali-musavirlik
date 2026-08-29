"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/analytics";
import type { IconName } from "@/content/services";

export interface IntentItem {
  slug: string;
  intent: string;
  name: string;
  takeaway: string;
  icon: IconName;
  href: string;
  scopePreview: string[];
  firstContact: string[];
}

/**
 * "Size hangi konuda yardımcı olabiliriz?" — visitor self-selection.
 * All panels are rendered in the HTML (crawlable); JS only toggles which
 * one is visible. Tabs follow the WAI-ARIA tabs pattern with arrow keys.
 */
export function IntentSelector({ items }: { items: IntentItem[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();

  function select(i: number) {
    setActive(i);
    track("intent_select", { label: items[i]?.slug, location: "home" });
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    const n = items.length;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      select(next);
      document.getElementById(`${baseId}-tab-${next}`)?.focus();
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div role="tablist" aria-orientation="vertical" aria-label="Durumunuzu seçin" className="lg:col-span-5">
        <ul className="divide-y divide-line border-y border-line">
          {items.map((it, i) => {
            const selected = i === active;
            return (
              <li key={it.slug}>
                <button
                  id={`${baseId}-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${i}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    "flex w-full items-center gap-3 px-2 py-4 text-left transition-colors min-h-14",
                    selected ? "text-pine" : "text-ink-2 hover:text-ink",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border",
                      selected ? "border-pine bg-pine text-white" : "border-line bg-white text-ink-3",
                    )}
                  >
                    <Icon name={it.icon} size={18} />
                  </span>
                  <span className="flex-1 text-[1.02rem] leading-snug">{it.intent}</span>
                  <Icon
                    name="chevron"
                    size={18}
                    className={cn("shrink-0 -rotate-90 transition-opacity", selected ? "opacity-100" : "opacity-30")}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="lg:col-span-7">
        {items.map((it, i) => (
          <div
            key={it.slug}
            id={`${baseId}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${i}`}
            hidden={i !== active}
            className="rounded-lg border border-line bg-white p-6 shadow-soft sm:p-8"
          >
            <p className="eyebrow">{it.name}</p>
            <h3 className="mt-3 text-2xl">{it.takeaway}</h3>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">Bu süreçte neler yapıyoruz</p>
                <ul className="mt-3 space-y-2">
                  {it.scopePreview.map((s) => (
                    <li key={s} className="flex gap-2 text-[0.95rem] text-ink-2">
                      <Icon name="check" size={16} className="mt-1 shrink-0 text-pine" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">İlk görüşmede bilmemiz yeterli</p>
                <ul className="mt-3 space-y-2">
                  {it.firstContact.map((s) => (
                    <li key={s} className="flex gap-2 text-[0.95rem] text-ink-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" aria-hidden="true" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={it.href}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-pine/50 px-4 font-medium text-pine hover:bg-pine-soft/60"
              >
                Bu süreçte neler yapıyoruz <Icon name="arrow" size={16} />
              </Link>
              <Link
                href={`/iletisim?konu=${encodeURIComponent(it.slug)}`}
                data-track="cta_consultation_click"
                data-track-location={`intent:${it.slug}`}
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-pine px-4 font-medium text-white hover:bg-pine-2"
              >
                Bu konuda görüşme talep et
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
