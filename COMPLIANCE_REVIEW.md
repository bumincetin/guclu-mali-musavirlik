# COMPLIANCE_REVIEW.md — TÜRMOB / Ankara SMMMO / KVKK ön kontrol listesi

Bu site bir **3568 sayılı Kanun** kapsamındaki meslek mensubuna (SMMM) aittir. Sıradan yerel işletme
pazarlama kuralları geçerli değildir. Aşağıdaki liste, yayına almadan önce meslek mensubunun
**TÜRMOB “Serbest Muhasebeci Mali Müşavirlik ve Yeminli Mali Müşavirlik Mesleklerine İlişkin
Haksız Rekabet ve Reklam Yasağı Yönetmeliği”** ile **Ankara SMMM Odası** uygulamaları çerçevesinde
doğrulaması gereken unsurları içerir.

> Bu belge hukuki görüş değildir. Yönetmelik metni ve Oda uygulamaları değişebilir; yayın öncesi
> güncel metin ve Oda ile teyit edin.

## A. Tasarımda bilinçli olarak YAPILMAYANLAR (kural gereği)

| Konu | Durum |
| --- | --- |
| “En iyi / en ucuz / #1 / Ankara'nın lideri” gibi üstünlük iddiaları | **Yok.** Hakkımızda sayfasında açıkça “kullanmıyoruz” yazıyor. |
| Müşteri sayısı, referans listesi, müşteri isimleri, logo duvarı | **Yok.** Eski sitedeki “1000+ Mutlu Müşteri” kaldırıldı. |
| Yorum / yıldız / puan / ödül / sertifika iddiası | **Yok.** JSON-LD'de AggregateRating/Review de yok. |
| Ücret, tarife, indirim, kampanya, “ücretsiz danışmanlık” | **Yok.** SSS'de ücretin kapsam sonrası bildirileceği yazıyor. “Ön görüşme” ücretsiz/ücretli olarak nitelenmiyor. |
| Yanıt süresi taahhüdü (“24 saat içinde dönüş”) | **Yok.** |
| Karşılaştırmalı ifade, rakip/meslektaş eleştirisi | **Yok.** |
| Sahte aciliyet, kıtlık, sayaç, canlı bildirim | **Yok.** |
| Arama motoru anahtar kelime reklamı (Google Ads vb.) | **Site tarafında yok.** Yalnızca organik SEO. Ücretli arama reklamı yönetmelikte kısıtlıdır; Oda ile teyit etmeden başlatmayın. |
| `<meta keywords>` yığını, doorway/keyword sayfaları | **Yok.** Her sayfa gerçek bir amaca hizmet ediyor. |

## B. Meslek mensubunun TEYİT ETMESİ GEREKENLER

1. **Alan adı** — `guclumalimusavirlik.com`. Yönetmelik, internet sitesi alan adının meslek mensubunun
   adı-soyadı / unvanı / **tescilli büro unvanı** ile sınırlı olmasını arar. “Güçlü Mali Müşavirlik”in
   Oda'ya bildirilmiş büro unvanı olduğunu teyit edin. Değilse alan adı/isim düzenlemesi gerekir.
2. **Site içeriğinin “bilgilendirme” sınırında kalması** — Yönetmelik, sitede ad, unvan, adres, iletişim,
   meslekî faaliyet alanları ve meslekî bilgilere izin verir; “reklam” niteliğindeki ifadeleri yasaklar.
   Aşağıdaki cümlelerin bu sınıra uygun olduğunu değerlendirin (hepsi olgusal tutuldu, ancak son söz sizin):
   - Ana sayfa başlığı: “İşletmenizin muhasebesi, beyannameleri ve personel işlemleri tek bir düzende yürüsün.”
   - “Neden bu çalışma biçimi” bölümündeki altı madde (`src/content/process.ts` → `differentiators`).
   - “İşletmenizde bu altı süreç kontrol altında mı?” bölümü (`checkpoints`) — soru formunda, ceza/tehdit içermiyor.
3. **CTA dili** — “Ön Görüşme Talep Edin” / “Görüşme Talebimi Gönder”. Bu ifadeler iletişim formu
   niteliğindedir; müşteri kazanmaya yönelik “reklam” sayılıp sayılmayacağını Oda ile teyit edin.
   Alternatif nötr ifadeler: “İletişim Formu”, “Bize Yazın”.
4. **Fotoğraflar** — Meslek mensubunun kürsüde konuşurken çekilmiş fotoğrafı (`public/images/selma-cetin.jpg`)
   ve ekip fotoğrafı (`public/images/ekip.jpg`). Fotoğrafta bayraklar/etkinlik ortamı var; etkinliğin
   ve diğer kişilerin (ekip fotoğrafındaki iki kişi) yayın izni olduğunu teyit edin. Ekip üyelerinin
   isimleri bilinçli olarak yayımlanmadı.
5. **“Rehber” bölümü** — Üç adet süreç anlatan yazı (`src/content/guides.ts`). Yönetmelik “meslekî
   bilgi” paylaşımına izin verir; yazılar oran/tutar/tarih içermez ve “genel bilgilendirme” notu taşır.
   Yayın öncesi meslek mensubu tarafından okunmalı; yazar adı olarak “SMMM Selma Çetin” yazıldı — onaylayın.
6. **Oda sicil bilgisi** — Footer ve Hakkımızda'da gösterilmek üzere `src/content/site.ts` →
   `pendingFacts.chamberName` / `chamberRegistrationNo` alanları hazır, şu anda boş. Oda, sitede sicil
   numarasının bulunmasını isteyebilir; doldurun.
7. **Yasal ibare** — Footer'daki “Bu internet sitesi 3568 sayılı Kanun kapsamında… reklam niteliği
   taşımaz” cümlesi öneridir; Oda'nın tercih ettiği bir ibare varsa onunla değiştirin.
8. **Hizmet kapsamı** — `src/content/services.ts` içindeki tüm maddeler eski sitedeki listeden
   türetildi. Meslek mensubunun **yetki alanı dışına** çıkan bir ifade olmadığını (örn. hukuki danışmanlık
   izlenimi veren cümleler) kontrol edin. Özellikle: “ana sözleşme hazırlanması”, “kıdem ve ihbar
   tazminatı hesaplanması”, “emeklilik işlemleri hakkında bilgilendirme”.
9. **Structured data (JSON-LD)** — `ProfessionalService` + `AccountingService` tipleri, `Person`,
   `Service`, `FAQPage`, `Article`. Hepsi sayfada görünen bilgiyle sınırlı. Ekstra iddia yok. Oda'nın
   yapısal veriye özel bir kuralı yok; ancak `areaServed: Ankara` ifadesinin doğru olduğunu teyit edin.
10. **Sosyal medya** — Doğrulanmış profil yok, footer'da ikon yok. Eklenecekse `pendingFacts.socialProfiles`.

## C. KVKK / gizlilik — hukuki gözden geçirme gerektirenler

- `/kvkk-aydinlatma-metni` ve `/gizlilik-ve-cerez-politikasi` **şablondur**. Köşeli parantez içindeki
  alanlar (e-posta altyapı sağlayıcısı ve sunucu konumu, barındırma sağlayıcısı, saklama süresi, güncelleme
  tarihi) doldurulmalı; metin bir hukukçu / KVKK danışmanı tarafından onaylanmalıdır.
- Aydınlatma metninde dayanılan hukuki sebepler (KVKK m. 5/2-c ve 5/2-f) öneridir; teyit edin.
- Form yalnızca ad, telefon/e-posta, konu, isteğe bağlı işletme türü ve kısa açıklama alır. IP ve
  tarayıcı bilgisi yalnızca kötüye kullanım önleme için sunucu tarafında loglanabilir — aydınlatma
  metninde yazıyor.
- Pazarlama izni **istenmiyor**; dolayısıyla ticari elektronik ileti (İYS) onayı toplanmıyor. İleride
  bülten vb. eklenirse ayrı, işaretsiz bir onay kutusu gerekir.
- Çerez: Analitik sağlayıcı (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) tanımlı değilse hiçbir isteğe bağlı çerez
  yüklenmez ve banner çıkmaz. Tanımlıysa GA4 yalnızca “Kabul et” sonrası yüklenir; “Reddet” eşit ağırlıkta.
  Google Analytics kullanımı yurt dışına veri aktarımı sayılabilir — KVKK m. 9 açısından değerlendirin.
- Lead e-postası Resend gibi yurt dışı bir sağlayıcı üzerinden gidiyorsa aydınlatma metnindeki aktarım
  bölümü buna göre yazılmalı (veya yurt içi SMTP / webhook tercih edilmeli).
- Yurt dışı e-posta sağlayıcısı yerine kendi kurumsal SMTP'niz kullanılacaksa `src/lib/lead/email.ts`
  içine SMTP adaptörü eklenmeli (README'de anlatıldı).

## D. Yayın öncesi son kontrol

- [ ] Alan adı / büro unvanı uyumu teyit edildi
- [ ] Oda sicil no eklendi (`pendingFacts`)
- [ ] Ana sayfa ve hizmet metinleri meslek mensubu tarafından okundu
- [ ] Rehber yazıları onaylandı veya `status: "draft"` yapıldı
- [ ] Fotoğraf yayın izinleri alındı
- [ ] KVKK / çerez metinleri hukukçu tarafından onaylandı
- [ ] Ücretli arama reklamı **başlatılmadı** (veya Oda onayı alındı)
