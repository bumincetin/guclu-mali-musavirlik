import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { Container, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CookiePreferencesButton } from "@/components/analytics/ConsentBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, graph, pageMetadata, webPageJsonLd } from "@/lib/seo";

const title = "Gizlilik ve Çerez Politikası";
const description =
  "Güçlü Mali Müşavirlik internet sitesinde hangi çerezlerin kullanıldığı, isteğe bağlı analitik çerezlerin yalnızca izinle yüklendiği ve tercihlerin nasıl değiştirileceği.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/gizlilik-ve-cerez-politikasi" });

const crumbs = [
  { name: "Ana sayfa", path: "/" },
  { name: "Gizlilik ve Çerez Politikası", path: "/gizlilik-ve-cerez-politikasi" },
];

const analyticsConfigured = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

/** TEMPLATE – review before production (COMPLIANCE_REVIEW.md → KVKK / çerez). */
export default function PrivacyPage() {
  return (
    <main id="icerik" className="flex-1">
      <Section tone="paper" className="border-b border-line pb-10">
        <Container className="max-w-3xl">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mt-8">Yasal</p>
          <h1 className="mt-4 text-4xl">Gizlilik ve Çerez Politikası</h1>
          <p className="mt-4 text-ink-2">
            Bu sayfa, {siteConfig.name} internet sitesinin ziyaretçi verilerine ve çerezlere ilişkin uygulamalarını
            açıklar.
          </p>
        </Container>
      </Section>

      <Section tone="white">
        <Container className="max-w-3xl">
          <article className="prose-gmm">
            <h2>Hangi veriler toplanır?</h2>
            <p>
              Siteyi yalnızca gezdiğinizde tarafımızca kişisel veri toplanmaz. Ön görüşme formunu doldurduğunuzda
              paylaştığınız bilgiler <a href="/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</a>&apos;nde açıklanan
              amaç ve sürelerle işlenir. Barındırma sağlayıcısı, sitenin çalışması ve güvenliği için standart sunucu
              günlükleri (IP adresi, istek zamanı, istenen sayfa) tutabilir.
            </p>

            <h2>Çerezler</h2>
            <h3>Zorunlu çerezler</h3>
            <p>
              Sitenin çalışması için gerekli olan çerezlerdir. Çerez tercihinizi hatırlamak için tarayıcınızda{" "}
              <code>gmm_consent</code> adlı bir kayıt tutulur; bu kayıt yalnızca “kabul” veya “ret” bilgisini içerir ve
              sizi tanımlamaz.
            </p>
            <h3>İsteğe bağlı analitik çerezler</h3>
            {analyticsConfigured ? (
              <p>
                Ziyaret istatistiklerini anlamak için Google Analytics 4 kullanılmaktadır. Bu araç yalnızca çerez
                bildirimini “Kabul et” ile onayladığınızda yüklenir; “Reddet” seçildiğinde hiçbir analitik kod
                çalışmaz. IP adresi anonimleştirme etkindir. Analitik olaylarda ad, telefon, e-posta veya mesaj
                içeriği gibi kişisel veriler gönderilmez.
              </p>
            ) : (
              <p>
                Şu anda sitede isteğe bağlı analitik veya pazarlama çerezi kullanılmamaktadır. İleride bir analitik
                aracı eklenirse, yalnızca açık onayınızla yüklenecek ve bu sayfa güncellenecektir.
              </p>
            )}

            <h2>Tercihlerinizi değiştirme</h2>
            <p>
              {analyticsConfigured ? (
                <>
                  Çerez tercihinizi istediğiniz zaman değiştirebilirsiniz:{" "}
                  <CookiePreferencesButton className="text-pine underline underline-offset-4" />. Ayrıca tarayıcınızın
                  ayarlarından çerezleri silebilir veya engelleyebilirsiniz.
                </>
              ) : (
                <>Tarayıcınızın ayarlarından çerezleri istediğiniz zaman silebilir veya engelleyebilirsiniz.</>
              )}
            </p>

            <h2>Üçüncü taraf bağlantılar</h2>
            <p>
              Adres bölümündeki “Yol tarifi al” bağlantısı Google Haritalar&apos;ı yeni sekmede açar. Sitemizde harita
              gömülü olarak yüklenmez; bağlantıya tıklamadığınız sürece Google ile veri paylaşılmaz.
            </p>

            <h2>İletişim</h2>
            <p>
              Gizlilikle ilgili sorularınız için: {siteConfig.contact.emailPrimary} · {siteConfig.contact.phoneDisplay}
            </p>

            <hr />
            <p className="text-sm text-ink-3">
              Bu metin son olarak [tarih] tarihinde güncellenmiştir ve yayın öncesi hukuki açıdan gözden geçirilmelidir.
            </p>
          </article>
        </Container>
      </Section>

      <JsonLd
        data={graph(
          webPageJsonLd({ path: "/gizlilik-ve-cerez-politikasi", name: `${title} | ${siteConfig.name}`, description }),
          breadcrumbJsonLd(crumbs),
        )}
      />
    </main>
  );
}
