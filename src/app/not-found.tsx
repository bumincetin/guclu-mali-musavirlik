import type { Metadata } from "next";
import Link from "next/link";
import { services, serviceHref } from "@/content/services";
import { cta, siteConfig } from "@/content/site";
import { Container, Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="icerik" className="flex-1">
      <Section tone="paper">
        <Container className="max-w-3xl">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 text-4xl sm:text-5xl">Aradığınız sayfa burada değil.</h1>
          <p className="mt-5 text-lg text-ink-2">
            Bağlantı eskimiş ya da adres yanlış yazılmış olabilir. Aşağıdaki sayfalardan devam edebilir ya da doğrudan
            bize ulaşabilirsiniz.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/" variant="secondary">
              Ana sayfaya dön
            </ButtonLink>
            <ButtonLink href={cta.primaryHref} arrow data-track="cta_consultation_click" data-track-location="404">
              {cta.primaryLabel}
            </ButtonLink>
          </div>
          <nav aria-label="Hizmetler" className="mt-12 border-t border-line pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">Hizmet sayfaları</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className="text-pine underline-offset-4 hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-3">
              Telefon:{" "}
              <a href={`tel:${siteConfig.contact.phoneE164}`} className="tabular font-medium text-ink underline underline-offset-4">
                {siteConfig.contact.phoneDisplay}
              </a>
            </p>
          </nav>
        </Container>
      </Section>
    </main>
  );
}
