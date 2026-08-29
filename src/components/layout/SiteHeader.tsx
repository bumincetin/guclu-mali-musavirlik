import Link from "next/link";
import { cta, nav, siteConfig } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { MobileNav } from "./MobileNav";
import { HeaderNavLinks } from "./HeaderNavLinks";

/**
 * Restrained sticky header. Server component; only the mobile menu and the
 * active-link highlighter are client islands.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" className="flex items-baseline gap-2 whitespace-nowrap" aria-label={`${siteConfig.name} – ana sayfa`}>
          <span className="font-serif text-[1.35rem] font-medium tracking-tight text-ink lg:text-2xl">Güçlü</span>
          <span className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-ink-3 sm:text-[0.8rem]">
            Mali Müşavirlik
          </span>
        </Link>

        <nav aria-label="Ana gezinme" className="hidden lg:block">
          <HeaderNavLinks items={nav.primary} />
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${siteConfig.contact.phoneE164}`}
            data-track="phone_click"
            data-track-location="header"
            className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-md px-3 text-[0.95rem] font-medium text-ink hover:bg-paper-2 md:inline-flex"
          >
            <Icon name="phone" size={18} className="text-pine" />
            <span className="tabular">{siteConfig.contact.phoneDisplay}</span>
          </a>
          <Link
            href={cta.primaryHref}
            data-track="cta_consultation_click"
            data-track-location="header"
            className="hidden min-h-11 items-center whitespace-nowrap rounded-md border border-pine bg-pine px-4 text-[0.95rem] font-medium text-white hover:bg-pine-2 sm:inline-flex"
          >
            {cta.primaryLabel}
          </Link>
          <MobileNav
            items={nav.primary}
            phoneDisplay={siteConfig.contact.phoneDisplay}
            phoneE164={siteConfig.contact.phoneE164}
            ctaLabel={cta.primaryLabel}
            ctaHref={cta.primaryHref}
          />
        </div>
      </div>
    </header>
  );
}
