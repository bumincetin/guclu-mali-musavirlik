import type { Metadata } from "next";
import Link from "next/link";
import { faq } from "@/content/faq";
import { services, serviceHref } from "@/content/services";
import { siteConfig } from "@/content/site";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqList } from "@/components/ui/FaqList";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, graph, pageMetadata, webPageJsonLd } from "@/lib/seo";

const title = "Sık Sorulan Sorular – Mali Müşavirle Çalışmaya Başlamak";
const description =
  "Şirket kuruluşu, mali müşavir değişikliği, ilk görüşme, ücretler ve belge teslimi hakkında işletme sahiplerinin en sık sorduğu sorular ve net cevaplar.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/sss" });

const crumbs = [
  { name: "Ana sayfa", path: "/" },
  { name: "Sık Sorulan Sorular", path: "/sss" },
];

export default function FaqPage() {
  return (
    <main id="icerik" className="flex-1">
      <Section tone="paper" className="border-b border-line pb-10 sm:pb-12">
        <Container>
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            className="mt-8"
            eyebrow="Sık sorulan sorular"
            title="Karar vermeden önce merak edilenler"
            lead="Cevaplar kısa ve nettir. Bilmediğimiz ya da işletmeden işletmeye değişen konularda rakam uydurmak yerine nasıl öğrenebileceğinizi yazdık."
          />
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <FaqList items={faq} as="h2" />
            </div>
            <aside className="lg:col-span-4" aria-labelledby="faq-services-title">
              <div className="rounded-lg border border-line bg-paper p-6">
                <h2 id="faq-services-title" className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                  Hizmete özel sorular
                </h2>
                <p className="mt-3 text-sm text-ink-2">Her hizmet sayfasının sonunda o konuya özel sorular yer alır.</p>
                <ul className="mt-4 space-y-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`${serviceHref(s.slug)}#service-faq-heading`} className="text-pine underline-offset-4 hover:underline">
                        {s.name} soruları
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <FinalCta
        title="Sorunuz listede yok mu?"
        lead="Yazın; cevabı doğrudan size verelim. Genel bir soruysa bu sayfaya da ekleriz."
        location="faq"
      />

      <JsonLd
        data={graph(
          webPageJsonLd({ path: "/sss", name: `${title} | ${siteConfig.name}`, description, type: "FAQPage" }),
          faqJsonLd(faq),
          breadcrumbJsonLd(crumbs),
        )}
      />
    </main>
  );
}
