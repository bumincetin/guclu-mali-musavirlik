import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { Container, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, graph, pageMetadata, webPageJsonLd } from "@/lib/seo";

const title = "KVKK Aydınlatma Metni";
const description =
  "Güçlü Mali Müşavirlik internet sitesi üzerinden iletilen ön görüşme taleplerinde kişisel verilerin hangi amaçla, hangi hukuki sebeple ve ne süreyle işlendiğine ilişkin aydınlatma metni.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/kvkk-aydinlatma-metni" });

const crumbs = [
  { name: "Ana sayfa", path: "/" },
  { name: "KVKK Aydınlatma Metni", path: "/kvkk-aydinlatma-metni" },
];

/**
 * TEMPLATE – must be reviewed by the responsible professional / legal counsel
 * before production (see COMPLIANCE_REVIEW.md → KVKK). Placeholders in
 * [köşeli parantez] must be filled or removed.
 */
export default function KvkkPage() {
  return (
    <main id="icerik" className="flex-1">
      <Section tone="paper" className="border-b border-line pb-10">
        <Container className="max-w-3xl">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mt-8">Yasal</p>
          <h1 className="mt-4 text-4xl">Kişisel Verilerin Korunması Hakkında Aydınlatma Metni</h1>
          <p className="mt-4 text-ink-2">
            6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, internet sitemiz üzerinden ilettiğiniz
            bilgilerin nasıl işlendiği aşağıda açıklanmaktadır.
          </p>
        </Container>
      </Section>

      <Section tone="white">
        <Container className="max-w-3xl">
          <article className="prose-gmm">
            <h2>1. Veri sorumlusu</h2>
            <p>
              {siteConfig.legalName} – {siteConfig.practitioner.displayName}
              <br />
              {siteConfig.address.lines[0]}, {siteConfig.address.lines[1]}
              <br />
              Telefon: {siteConfig.contact.phoneDisplay} · E-posta: {siteConfig.contact.emailPrimary}
            </p>

            <h2>2. İşlenen kişisel veriler</h2>
            <p>Ön görüşme talep formu aracılığıyla yalnızca aşağıdaki veriler işlenir:</p>
            <ul>
              <li>Kimlik bilgisi: ad ve soyad</li>
              <li>İletişim bilgisi: telefon numarası ve/veya e-posta adresi</li>
              <li>Talep içeriği: seçtiğiniz konu, isteğe bağlı işletme türü ve yazdığınız kısa açıklama</li>
              <li>İşlem güvenliği: talebin alındığı tarih-saat ve talebin gönderildiği sayfa; kötüye kullanımın önlenmesi amacıyla IP adresi ve tarayıcı bilgisi</li>
            </ul>
            <p>
              Formda vergi numarası, şifre, banka bilgisi veya mali belge talep edilmez; bu tür bilgileri form üzerinden
              paylaşmamanızı rica ederiz.
            </p>

            <h2>3. İşleme amaçları</h2>
            <ul>
              <li>Ön görüşme talebinize dönüş yapılması ve görüşmenin planlanması</li>
              <li>Talebinizin konusuna göre ihtiyacınızın anlaşılması</li>
              <li>İnternet sitesi ve formun güvenliğinin sağlanması, kötüye kullanımın önlenmesi</li>
            </ul>
            <p>Verileriniz ticari elektronik ileti gönderimi veya pazarlama amacıyla kullanılmaz.</p>

            <h2>4. Hukuki sebep</h2>
            <p>
              Kişisel verileriniz, KVKK m. 5/2 (c) uyarınca bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya
              ilgili olması kaydıyla sözleşmenin taraflarına ait kişisel verilerin işlenmesinin gerekli olması ve KVKK
              m. 5/2 (f) uyarınca temel hak ve özgürlüklerinize zarar vermemek kaydıyla veri sorumlusunun meşru
              menfaatleri için veri işlenmesinin zorunlu olması hukuki sebeplerine dayanılarak işlenir.
            </p>

            <h2>5. Aktarım</h2>
            <p>
              Form içeriği, talebin büromuza e-posta ile iletilmesi amacıyla e-posta altyapı hizmeti sağlayıcısı
              [hizmet sağlayıcı adı – sunucu konumu] üzerinden aktarılır. İnternet sitesi [barındırma sağlayıcısı –
              sunucu konumu] üzerinde barındırılmaktadır. Bunların dışında verileriniz üçüncü kişilere aktarılmaz;
              yasal bir zorunluluk hâlinde yetkili kamu kurum ve kuruluşlarıyla paylaşılabilir.
            </p>

            <h2>6. Saklama süresi</h2>
            <p>
              Talebiniz sonucunda bir çalışma ilişkisi kurulmazsa form verileri [süre – örn. 6 ay] içinde silinir.
              Çalışma ilişkisi kurulması hâlinde veriler, mesleki mevzuattan doğan saklama yükümlülükleri çerçevesinde
              muhafaza edilir.
            </p>

            <h2>7. Haklarınız</h2>
            <p>
              KVKK m. 11 kapsamında; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme,
              işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı üçüncü kişileri bilme,
              eksik veya yanlış işlenmişse düzeltilmesini isteme, silinmesini veya yok edilmesini isteme, bu işlemlerin
              aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi
              suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara
              uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.
            </p>
            <p>
              Başvurularınızı yukarıdaki adrese yazılı olarak veya {siteConfig.contact.emailPrimary} adresine
              iletebilirsiniz. Başvurular en geç otuz gün içinde sonuçlandırılır.
            </p>

            <h2>8. Çerezler</h2>
            <p>
              Sitede kullanılan çerezler ve tercihleriniz hakkında bilgi için{" "}
              <a href="/gizlilik-ve-cerez-politikasi">Gizlilik ve Çerez Politikası</a> sayfasına bakınız.
            </p>

            <hr />
            <p className="text-sm text-ink-3">
              Bu metin son olarak [tarih] tarihinde güncellenmiştir. Köşeli parantez içindeki alanlar yayın öncesi
              doldurulmalı; metnin tamamı hukuki açıdan gözden geçirilmelidir.
            </p>
          </article>
        </Container>
      </Section>

      <JsonLd
        data={graph(
          webPageJsonLd({ path: "/kvkk-aydinlatma-metni", name: `${title} | ${siteConfig.name}`, description }),
          breadcrumbJsonLd(crumbs),
        )}
      />
    </main>
  );
}
