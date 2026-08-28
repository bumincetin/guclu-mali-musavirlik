import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { getService } from "@/content/services";
import { faq } from "@/content/faq";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, graph, pageMetadata, webPageJsonLd } from "@/lib/seo";

const title = "İletişim ve Ön Görüşme Talebi – Ankara Sıhhiye";
const description =
  "Güçlü Mali Müşavirlik ile iletişime geçin: telefon, e-posta, Sıhhiye/Ankara adresi ve ön görüşme talep formu. Belge göndermeniz gerekmez.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/iletisim" });

const crumbs = [
  { name: "Ana sayfa", path: "/" },
  { name: "İletişim", path: "/iletisim" },
];

interface Props {
  searchParams: Promise<{ konu?: string }>;
}

export default async function ContactPage({ searchParams }: Props) {
  const { konu } = await searchParams;
  const preselected = konu ? getService(konu) : undefined;
  const defaultTopic = preselected?.topicValue ?? "";
  const afterSubmit = faq.find((f) => f.id === "on-gorusme-ne-olur");

  return (
    <main id="icerik" className="flex-1">
      <Section tone="paper" className="border-b border-line pb-10 sm:pb-12">
        <Container>
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            className="mt-8"
            eyebrow="İletişim"
            title={preselected ? `${preselected.name} için ön görüşme talebi` : "Durumunuzu anlatın; nasıl ilerleyebileceğimizi açıkça söyleyelim"}
            lead="Kısa bir açıklama yeterli. Belge, vergi numarası ya da şifre istemiyoruz. Talep göndermek herhangi bir yükümlülük doğurmaz; isterseniz doğrudan arayabilir ya da e-posta gönderebilirsiniz."
          />
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl">Ön görüşme talebi formu</h2>
              <div className="relative mt-6">
                <ConsultationForm defaultTopic={defaultTopic} location={preselected ? `iletisim:${preselected.slug}` : "iletisim"} />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-line bg-paper p-6 sm:p-8">
                <h2 className="text-2xl">Doğrudan ulaşın</h2>
                <div className="mt-6">
                  <ContactDetails location="contact_page" />
                </div>
              </div>

              {afterSubmit ? (
                <div className="mt-6 rounded-lg border border-line p-6">
                  <h2 className="text-xl">{afterSubmit.q}</h2>
                  <p className="mt-2 text-ink-2">{afterSubmit.a}</p>
                  <p className="mt-3 text-sm">
                    <Link href="/rehber/ilk-gorusmeye-nasil-hazirlanmali" className="text-pine underline underline-offset-4">
                      İlk görüşmeye nasıl hazırlanmalı?
                    </Link>
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={graph(
          webPageJsonLd({ path: "/iletisim", name: `${title} | ${siteConfig.name}`, description, type: "ContactPage" }),
          breadcrumbJsonLd(crumbs),
        )}
      />
    </main>
  );
}
