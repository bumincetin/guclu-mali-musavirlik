import type { Metadata } from "next";
import Link from "next/link";
import { services, serviceHref } from "@/content/services";
import { siteConfig } from "@/content/site";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, graph, pageMetadata, webPageJsonLd } from "@/lib/seo";

const title = "Hizmetler – Muhasebe, Vergi, SGK, Şirket ve Resmî Kurum İşlemleri";
const description =
  "Güçlü Mali Müşavirlik'in Ankara'da sunduğu hizmetler: defter tutma, beyannameler, bordro ve SGK, şirket kuruluş-kapanış, resmî kurum işlemleri ve mevzuat danışmanlığı.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/hizmetler" });

const crumbs = [
  { name: "Ana sayfa", path: "/" },
  { name: "Hizmetler", path: "/hizmetler" },
];

export default function ServicesPage() {
  return (
    <main id="icerik" className="flex-1">
      <Section tone="paper" className="border-b border-line pb-10 sm:pb-12">
        <Container>
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            className="mt-8"
            eyebrow="Hizmetler"
            title="İşletmenizin mali yükümlülüklerini birbirine bağlı altı alanda takip ediyoruz"
            lead="Her alan ayrı bir sayfada anlatılıyor: neler yapıldığı, kimin için olduğu, ilk görüşmede neye ihtiyaç duyulduğu ve sık sorulan sorular. Hizmet listesi büronun fiilen yürüttüğü işlerle sınırlıdır."
          />
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <li
                key={s.slug}
                data-reveal
                style={{ "--reveal-delay": `${(i % 2) * 80}ms` } as React.CSSProperties}
                className="flex flex-col rounded-lg border border-line bg-paper p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-white text-pine">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">{s.intent}</p>
                </div>
                <h2 className="mt-4 text-2xl">
                  <Link href={serviceHref(s.slug)} className="hover:text-pine">
                    {s.name}
                  </Link>
                </h2>
                <p className="mt-3 text-ink-2">{s.takeaway}</p>
                <ul className="mt-5 space-y-1.5 text-[0.95rem] text-ink-2">
                  {s.scope.slice(0, 3).map((x) => (
                    <li key={x} className="flex gap-2">
                      <Icon name="check" size={16} className="mt-1 shrink-0 text-pine" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex-1" />
                <Link
                  href={serviceHref(s.slug)}
                  className="group inline-flex items-center gap-1.5 font-medium text-pine underline-offset-4 hover:underline"
                >
                  Bu süreçte neler yapıyoruz
                  <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ProcessSteps compact />
      <FinalCta
        title="Hangi hizmetin size uygun olduğundan emin değil misiniz?"
        lead="Durumunuzu yazın; hangi süreçlerin gerekli olduğunu ilk görüşmede birlikte netleştirelim."
        location="services_index"
      />

      <JsonLd
        data={graph(
          webPageJsonLd({ path: "/hizmetler", name: `${title} | ${siteConfig.name}`, description, type: "CollectionPage" }),
          breadcrumbJsonLd(crumbs),
        )}
      />
    </main>
  );
}
