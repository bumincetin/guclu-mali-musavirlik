import { pendingFacts, siteConfig } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

/** NAP block reused on the contact page and the final CTA. */
export function ContactDetails({ location = "contact", invert = false }: { location?: string; invert?: boolean }) {
  const text = invert ? "text-white" : "text-ink";
  const muted = invert ? "text-white/70" : "text-ink-3";
  const icon = invert ? "text-brass-2" : "text-pine";

  return (
    <address className={`space-y-5 not-italic ${text}`}>
      <div className="flex items-start gap-3">
        <Icon name="phone" size={20} className={`mt-1 shrink-0 ${icon}`} />
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${muted}`}>Telefon</p>
          <a
            href={`tel:${siteConfig.contact.phoneE164}`}
            data-track="phone_click"
            data-track-location={location}
            className="tabular text-xl font-medium underline-offset-4 hover:underline"
          >
            {siteConfig.contact.phoneDisplay}
          </a>
          <p className={`text-sm ${muted}`}>Faks: {siteConfig.contact.faxDisplay}</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Icon name="mail" size={20} className={`mt-1 shrink-0 ${icon}`} />
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${muted}`}>E-posta</p>
          <a
            href={`mailto:${siteConfig.contact.emailPrimary}`}
            data-track="email_click"
            data-track-location={location}
            className="break-all underline-offset-4 hover:underline"
          >
            {siteConfig.contact.emailPrimary}
          </a>
          <br />
          <a
            href={`mailto:${siteConfig.contact.emailPractitioner}`}
            data-track="email_click"
            data-track-location={location}
            className="break-all underline-offset-4 hover:underline"
          >
            {siteConfig.contact.emailPractitioner}
          </a>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Icon name="pin" size={20} className={`mt-1 shrink-0 ${icon}`} />
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${muted}`}>Adres</p>
          <p>
            {siteConfig.address.lines[0]}
            <br />
            {siteConfig.address.lines[1]}
          </p>
          <a
            href={siteConfig.address.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="directions_click"
            data-track-location={location}
            className={`mt-1 inline-flex items-center gap-1 text-sm underline underline-offset-4 ${muted}`}
          >
            Yol tarifi al (Google Haritalar&apos;da açılır)
          </a>
        </div>
      </div>

      {pendingFacts.businessHours ? (
        <div className="flex items-start gap-3">
          <Icon name="clock" size={20} className={`mt-1 shrink-0 ${icon}`} />
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${muted}`}>Çalışma saatleri</p>
            <p>{pendingFacts.businessHours}</p>
          </div>
        </div>
      ) : null}
    </address>
  );
}
