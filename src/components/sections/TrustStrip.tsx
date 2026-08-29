import { pendingFacts, siteConfig, FOUNDED_YEAR } from "@/content/site";

/**
 * Verified facts only. No client counts, ratings or awards – see
 * CONTENT_REVIEW.md for what could be added once confirmed.
 */
export function TrustStrip() {
  const facts: { k: string; v: string }[] = [
    { k: "Kuruluş", v: `${FOUNDED_YEAR}` },
    { k: "Sorumlu meslek mensubu", v: siteConfig.practitioner.displayName },
    { k: "Büro", v: `${siteConfig.address.neighbourhood}, ${siteConfig.address.city}` },
    { k: "Çalışma alanı", v: "Muhasebe · Vergi · SGK · Şirket işlemleri" },
  ];
  if (pendingFacts.chamberName && pendingFacts.chamberRegistrationNo) {
    facts.push({ k: pendingFacts.chamberName, v: `Sicil No ${pendingFacts.chamberRegistrationNo}` });
  }

  return (
    <section aria-label="Büro bilgileri" className="border-b border-line bg-white">
      <div className="container-x">
        <dl className="grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
          {facts.map((f) => (
            <div key={f.k} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-3">{f.k}</dt>
              <dd className="mt-1 font-serif text-lg leading-snug text-ink sm:text-xl">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
