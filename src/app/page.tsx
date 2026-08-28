import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { services, serviceHref } from "@/content/services";
import { featuredFaq } from "@/content/faq";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { IntentSelector } from "@/components/sections/IntentSelector";
import { Checkpoints } from "@/components/sections/Checkpoints";
import { WhyGuclu } from "@/components/sections/WhyGuclu";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { FaqPreview } from "@/components/sections/FaqPreview";
import { GuidePreview } from "@/components/sections/GuidePreview";
import { FinalCta } from "@/components/sections/FinalCta";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd, graph, pageMetadata, webPageJsonLd } from "@/lib/seo";

const title = "Ankara'da Mali Müşavirlik – Muhasebe, Vergi, SGK ve Şirket İşlemleri";
const description =
  "Güçlü Mali Müşavirlik: SMMM Selma Çetin yönetiminde 1995'ten beri Ankara'da muhasebe, beyanname, personel-SGK, şirket kuruluş ve resmî kurum işlemleri. Ön görüşme talep edin.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/",
});

export default function HomePage() {
  const intents = services.map((s) => ({
    slug: s.slug,
    intent: s.intent,
    name: s.name,
    takeaway: s.takeaway,
    icon: s.icon,
    href: serviceHref(s.slug),
    scopePreview: s.scope.slice(0, 3),
    firstContact: s.firstContact,
  }));

  return (
    <main id="icerik" className="flex-1">
      <Hero />
      <TrustStrip />

      <Section tone="paper" id="konular" aria-labelledby="intent-title" className="scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Size hangi konuda yardımcı olabiliriz?"
            title={<span id="intent-title">Durumunuzu seçin; ne yaptığımızı ve ilk görüşmede neye ihtiyaç duyduğumuzu görün</span>}
            lead="Altı başlık, işletmelerin en sık geldiği altı durumu anlatır. Birden fazlası size uyuyorsa sorun değil; süreçler zaten birlikte yürür."
          />
          <div className="mt-10">
            <IntentSelector items={intents} />
          </div>
        </Container>
      </Section>

      <Checkpoints />
      <WhyGuclu />
      <ProcessSteps />
      <AboutPreview />
      <FaqPreview />
      <GuidePreview />
      <FinalCta />

      <JsonLd
        data={graph(
          webPageJsonLd({ path: "/", name: `${siteConfig.name} – ${title}`, description }),
          faqJsonLd(featuredFaq),
        )}
      />
    </main>
  );
}
