import type { Metadata } from "next";
import Link from "next/link";
import { publishedGuides } from "@/content/guides";
import { siteConfig } from "@/content/site";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowLink } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, graph, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { formatDateTr } from "@/lib/utils";

const title = "Rehber – Mali Müşavirlik Süreçleri Hakkında Yazılar";
const description =
  "SMMM Selma Çetin'in kaleminden şirket kuruluşu, mali müşavir değişikliği ve ilk görüşme gibi süreçleri anlatan kısa, tarihli ve gözden geçirilmiş yazılar.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/rehber" });

const crumbs = [
  { name: "Ana sayfa", path: "/" },
  { name: "Rehber", path: "/rehber" },
];

export default function GuidesIndexPage() {
  return (
    <main id="icerik" className="flex-1">
      <Section tone="paper" className="border-b border-line pb-10 sm:pb-12">
        <Container>
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            className="mt-8"
            eyebrow="Rehber"
            title="Süreçleri anlatan kısa yazılar"
            lead="Bu bölümde oran, tutar ve tarih yerine süreçler anlatılır: bir şey nasıl ilerler, kimden ne beklenir, nerede dikkat gerekir. Her yazının yazarı ve gözden geçirme tarihi bellidir. Genel bilgilendirme amaçlıdır; mesleki danışmanlık yerine geçmez."
          />
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          {publishedGuides.length === 0 ? (
            <p className="text-ink-2">Henüz yayımlanmış yazı yok.</p>
          ) : (
            <ul className="divide-y divide-line border-y border-line">
              {publishedGuides.map((g) => (
                <li key={g.slug} className="grid gap-4 py-8 md:grid-cols-12">
                  <p className="text-sm text-ink-3 md:col-span-3">
                    {g.author}
                    <br />
                    Güncelleme: {formatDateTr(g.reviewedAt)}
                  </p>
                  <div className="md:col-span-9">
                    <h2 className="text-2xl">
                      <Link href={`/rehber/${g.slug}`} className="hover:text-pine">
                        {g.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-ink-2">{g.summary}</p>
                    <div className="mt-4">
                      <ArrowLink href={`/rehber/${g.slug}`}>Yazının tamamını okuyun</ArrowLink>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>

      <FinalCta
        title="Yazılar genel; işletmeniz özel."
        lead="Kendi durumunuzu anlatın; hangi adımların sizin için geçerli olduğunu görüşmede netleştirelim."
        location="guides_index"
      />

      <JsonLd
        data={graph(
          webPageJsonLd({ path: "/rehber", name: `${title} | ${siteConfig.name}`, description, type: "CollectionPage" }),
          breadcrumbJsonLd(crumbs),
        )}
      />
    </main>
  );
}
