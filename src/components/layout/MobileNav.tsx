"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
}

interface MobileNavProps {
  items: readonly NavItem[];
  phoneDisplay: string;
  phoneE164: string;
  ctaLabel: string;
  ctaHref: string;
}

/**
 * Accessible mobile menu: button with aria-expanded/controls, Escape closes,
 * focus moves into the panel on open and back to the button on close, body
 * scroll locked while open, closes on route change. Uses a native <dialog>
 * for focus containment.
 */
export function MobileNav({ items, phoneDisplay, phoneE164, ctaLabel, ctaHref }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
      document.body.style.overflow = "";
      buttonRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-ink hover:bg-paper-2 lg:hidden"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name={open ? "close" : "menu"} size={24} />
      </button>

      <dialog
        ref={dialogRef}
        id={id}
        aria-label="Site menüsü"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // Click on the backdrop (outside the inner panel) closes.
          if (e.target === dialogRef.current) setOpen(false);
        }}
        className={cn(
          "m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/40 lg:hidden",
        )}
      >
        <div className="ml-auto flex h-full w-[min(22rem,88vw)] flex-col bg-paper shadow-soft">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="font-serif text-lg text-ink">Menü</span>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md hover:bg-paper-2"
              aria-label="Menüyü kapat"
              onClick={() => setOpen(false)}
              autoFocus
            >
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav aria-label="Mobil gezinme" className="flex-1 overflow-y-auto px-2 py-2">
            <ul>
              {items.map((it) => {
                const active = pathname === it.href || (it.href !== "/" && pathname.startsWith(it.href));
                return (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center rounded-md px-3 text-[1.05rem] text-ink hover:bg-paper-2",
                        active && "bg-pine-soft text-pine font-medium",
                      )}
                    >
                      {it.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="space-y-2 border-t border-line p-4">
            <Link
              href={ctaHref}
              data-track="cta_consultation_click"
              data-track-location="mobile_menu"
              className="flex min-h-12 items-center justify-center rounded-md bg-pine px-4 font-medium text-white hover:bg-pine-2"
            >
              {ctaLabel}
            </Link>
            <a
              href={`tel:${phoneE164}`}
              data-track="phone_click"
              data-track-location="mobile_menu"
              className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-line-2 px-4 font-medium text-ink hover:bg-paper-2"
            >
              <Icon name="phone" size={18} />
              {phoneDisplay}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
