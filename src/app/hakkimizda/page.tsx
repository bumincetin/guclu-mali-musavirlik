import type { Metadata } from "next";
import Image from "next/image";
import { pendingFacts, siteConfig, FOUNDED_YEAR } from "@/content/site";
import { differentiators } from "@/content/process";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, graph, pageMetadata, webPageJsonLd } from "@/lib/seo";

const title = "Hakkımızda – SMMM Selma Çetin ve Güçlü Mali Müşavirlik";
const description =
  "1995'ten beri Ankara Sıhhiye'de SMMM Selma Çetin'in sorumluluğunda çalışan Güçlü Mali Müşavirlik: kim olduğumuz, nasıl çalıştığımız ve neyi vaat etmediğimiz.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/hakkimizda" });

const crumbs = [
  { name: "Ana sayfa", path: "/" },
  { name: "Hakkımızda", path: "/hakkimizda" },
];

export default function AboutPage() {
  return (
    <main id="icerik" className="flex-1">
      <Section tone="paper" className="border-b border-line pb-10 sm:pb-12">
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                as="h1"
                eyebrow="Hakkımızda"
                title={`${FOUNDED_YEAR}'ten beri Ankara'da, aynı sorumlulukla`}
                lead={`Güçlü Mali Müşavirlik, Serbest Muhasebeci Mali Müşavir Selma Çetin'in sorumluluğunda ${FOUNDED_YEAR}'ten bu yana Ankara'da faaliyet gösteren bir mali müşavirlik bürosudur. Bu sayfa kim olduğumuzu, nasıl çalıştığımızı ve neyi vaat etmediğimizi anlatır.`}
              />
            </div>
            <div className="lg:col-span-5">
              <Image
                src={siteConfig.practitioner.photo.src}
                alt={siteConfig.practitioner.photo.alt}
                width={siteConfig.practitioner.photo.width}
                height={siteConfig.practitioner.photo.height}
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                className="aspect-[4/5] w-full rounded-lg object-cover object-[35%_center] shadow-soft"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <article className="prose-gmm lg:col-span-7">
              <h2 className="!mt-0">SMMM Selma Çetin</h2>
              <p>
                Selma Çetin, 3568 sayılı Kanun kapsamında Serbest Muhasebeci Mali Müşavir unvanıyla çalışan bir meslek
                mensubudur. Büronun {FOUNDED_YEAR}&apos;te kuruluşundan bu yana her dosyanın sorumluluğu ondadır; muhasebe
                kayıtları, beyannameler, personel işlemleri ve resmî kurum başvuruları onun gözetiminde yürütülür.
              </p>
              <p>
                Mesleki toplantı ve eğitimlere katılım, mevzuat takibinin doğal bir parçasıdır. Sayfadaki fotoğraf bir
                mesleki toplantıda çekilmiştir; stok fotoğraf değildir.
              </p>

              <h2>Büro nasıl çalışır?</h2>
              <p>
                Küçük bir ekiple çalışıyoruz ve bunu bilinçli olarak sürdürüyoruz. Büyük bir ofisin anonimliği yerine,
                dosyanızı bilen kişilerle doğrudan konuşabilmeyi tercih eden işletmeler için uygun bir yapı bu. Belge
                akışı işletmenizle birlikte kararlaştırılan bir düzende işler; beyanname ve bildirim takvimi büro
                tarafından takip edilir; sizi ilgilendiren gelişmeler size iletilir.
              </p>

              <h2>Neyi vaat etmiyoruz?</h2>
              <p>
                Mesleki kurallar gereği ve tercihimizle: “en iyi”, “en ucuz”, “garantili” gibi ifadeler kullanmıyoruz;
                müşteri isimleri ve sayıları yayımlamıyoruz; indirim ya da kampanya duyurmuyoruz. Ücret, kapsam
                netleştikten sonra açıkça bildirilir. Yanıt süresi gibi taahhütleri de ancak tutabileceğimizden emin
                olduğumuzda veririz.
              </p>

              {pendingFacts.teamMembers.length > 0 ? (
                <>
                  <h2>Ekip</h2>
                  <ul>
                    {pendingFacts.teamMembers.map((m) => (
                      <li key={m.name}>
                        <strong>{m.name}</strong> – {m.role}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </article>

            <aside className="lg:col-span-5">
              <Image
                src={siteConfig.team.photo.src}
                alt={siteConfig.team.photo.alt}
                width={siteConfig.team.photo.width}
                height={siteConfig.team.photo.height}
                sizes="(min-width: 1024px) 440px, 90vw"
                className="aspect-[3/4] w-full rounded-lg object-cover shadow-soft"
              />
              <dl className="mt-8 divide-y divide-line border-y border-line text-[0.95rem]">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-3">Unvan</dt>
                  <dd className="text-right text-ink">{siteConfig.practitioner.title}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-3">Kuruluş</dt>
                  <dd className="text-right text-ink">{FOUNDED_YEAR}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-3">Büro</dt>
                  <dd className="text-right text-ink">
                    {siteConfig.address.lines[0]}
                    <br />
                    {siteConfig.address.lines[1]}
                  </dd>
                </div>
                {pendingFacts.chamberName && pendingFacts.chamberRegistrationNo ? (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-ink-3">{pendingFacts.chamberName}</dt>
                    <dd className="text-right text-ink">Sicil No {pendingFacts.chamberRegistrationNo}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="paper" aria-labelledby="principles-title">
        <Container>
          <SectionHeading
            eyebrow="Çalışma ilkeleri"
            title={<span id="principles-title">Somut olarak ne fark eder?</span>}
          />
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d) => (
              <li key={d.title} className="border-t border-line-2 pt-5">
                <h3 className="text-xl">{d.title}</h3>
                <p className="mt-3 text-ink-2">{d.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ProcessSteps compact />
      <FinalCta location="about" />

      <JsonLd
        data={graph(
          webPageJsonLd({ path: "/hakkimizda", name: `${title} | ${siteConfig.name}`, description, type: "AboutPage" }),
          breadcrumbJsonLd(crumbs),
        )}
      />
    </main>
  );
}
