import Link from "next/link";
import { nav, pendingFacts, siteConfig, FOUNDED_YEAR } from "@/content/site";
import { services, serviceHref } from "@/content/services";
import { Icon } from "@/components/ui/Icon";
import { CookiePreferencesButton } from "@/components/analytics/ConsentBanner";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-2 pb-24 pt-14 md:pb-14">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity + NAP */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl text-ink">{siteConfig.name}</p>
            <p className="mt-1 text-ink-2">{siteConfig.practitioner.displayName}</p>
            <p className="mt-1 text-sm text-ink-3">
              {siteConfig.practitioner.title} · Ankara · {FOUNDED_YEAR}&apos;ten beri
            </p>
            {pendingFacts.chamberName && pendingFacts.chamberRegistrationNo ? (
              <p className="mt-1 text-sm text-ink-3">
                {pendingFacts.chamberName} – Sicil No: {pendingFacts.chamberRegistrationNo}
              </p>
            ) : null}

            <address className="mt-6 space-y-3 not-italic text-ink-2">
              <p className="flex items-start gap-3">
                <Icon name="pin" size={18} className="mt-1 shrink-0 text-pine" />
                <span>
                  {siteConfig.address.lines[0]}
                  <br />
                  {siteConfig.address.lines[1]}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Icon name="phone" size={18} className="shrink-0 text-pine" />
                <a
                  href={`tel:${siteConfig.contact.phoneE164}`}
                  data-track="phone_click"
                  data-track-location="footer"
                  className="tabular hover:underline underline-offset-4"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Icon name="mail" size={18} className="shrink-0 text-pine" />
                <a
                  href={`mailto:${siteConfig.contact.emailPrimary}`}
                  data-track="email_click"
                  data-track-location="footer"
                  className="break-all hover:underline underline-offset-4"
                >
                  {siteConfig.contact.emailPrimary}
                </a>
              </p>
              <p className="pl-8 text-sm text-ink-3">Faks: {siteConfig.contact.faxDisplay}</p>
              {pendingFacts.businessHours ? (
                <p className="flex items-center gap-3 text-sm">
                  <Icon name="clock" size={18} className="shrink-0 text-pine" />
                  {pendingFacts.businessHours}
                </p>
              ) : null}
            </address>
          </div>

          {/* Services */}
          <nav aria-label="Hizmetler" className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">Hizmetler</p>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className="text-ink-2 hover:text-pine underline-offset-4 hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Site + legal */}
          <nav aria-label="Site ve yasal bağlantılar" className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">Site</p>
            <ul className="mt-4 space-y-2.5">
              {nav.primary.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="text-ink-2 hover:text-pine underline-offset-4 hover:underline">
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">Yasal</p>
            <ul className="mt-4 space-y-2.5">
              {nav.legal.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="text-ink-2 hover:text-pine underline-offset-4 hover:underline">
                    {it.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookiePreferencesButton className="text-ink-2 hover:text-pine underline-offset-4 hover:underline" />
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-sm text-ink-3">
          <p>
            Bu internet sitesi, 3568 sayılı Kanun kapsamında faaliyet gösteren bir meslek mensubunun bilgilendirme
            amaçlı sitesidir; sitede yer alan bilgiler reklam niteliği taşımaz ve mesleki danışmanlık yerine geçmez.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {siteConfig.name}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
