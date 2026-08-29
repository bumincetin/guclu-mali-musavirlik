import Link from "next/link";
import { cta, siteConfig } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

/**
 * Thumb-reachable actions on phones. Hidden on ≥md where the header shows
 * the same actions. Not a popup: it never covers content permanently because
 * the footer/main reserve bottom padding for it.
 */
export function MobileContactBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-2 gap-2 px-3 py-2">
        <a
          href={`tel:${siteConfig.contact.phoneE164}`}
          data-track="phone_click"
          data-track-location="mobile_bar"
          className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-line-2 bg-white font-medium text-ink"
        >
          <Icon name="phone" size={18} className="text-pine" />
          Ara
        </a>
        <Link
          href={cta.primaryHref}
          data-track="cta_consultation_click"
          data-track-location="mobile_bar"
          className="flex min-h-12 items-center justify-center rounded-md bg-pine font-medium text-white"
        >
          Görüşme Talebi
        </Link>
      </div>
    </div>
  );
}
