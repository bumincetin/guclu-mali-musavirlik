# CONTENT_REVIEW.md — Büro sahibinin doğrulaması gereken içerik

Site, aşağıdaki maddeler doldurulmadan da tutarlı ve yayınlanabilir durumdadır: doğrulanmamış hiçbir
bilgi gösterilmiyor. Her madde için nerede değiştirileceği belirtildi.

## 1. Doğrulanmış ve kullanılan bilgiler (`src/content/site.ts`)

| Bilgi | Kullanılan değer | Kaynak |
| --- | --- | --- |
| Büro adı | Güçlü Mali Müşavirlik | Eski site |
| Sorumlu meslek mensubu | SMMM Selma ÇETİN | Eski site |
| Kuruluş yılı | 1995 (“1995'ten beri” — sayısal yıl hesabı yok) | Eski site |
| Telefon | 0 312 229 01 98 | Eski site |
| Faks | 0 312 230 75 28 | Eski site |
| E-posta | info@… ve cetinselma@… | Eski site |
| Adres | Toros Sokak No: 25B / 17, Sıhhiye, Çankaya / Ankara | Eski site (bkz. 2.1) |
| Hizmet kapsamı | 6 alan, maddeler eski `hizmetlerimiz` listesinden | Eski site |

## 2. Doğrulanması gerekenler

### 2.1 Adres yazımı ve ilçe
Eski sitede “Sıhhıye” yazıyordu; standart yazım **Sıhhiye** kullanıldı. İlçe olarak **Çankaya** eklendi
(Sıhhiye Çankaya sınırlarındadır) — teyit edin. Posta kodu bilinmiyor; eklemek isterseniz
`siteConfig.address` içine `postalCode` ekleyip `src/lib/seo.ts` → `organizationJsonLd` adresine geçirin.
“Yol tarifi al” bağlantısı adresi Google Haritalar'da aratır; doğru konumu gösterdiğini kontrol edin.

### 2.2 Canonical site adresi
`https://www.guclumalimusavirlik.com` varsayıldı (`NEXT_PUBLIC_SITE_URL`). www'lu/www'suz hangisi ise onu
kullanın ve diğerini barındırma tarafında 301 ile yönlendirin.

### 2.3 Oda bilgisi — `pendingFacts.chamberName`, `chamberRegistrationNo`
Örn. “Ankara SMMM Odası”, sicil/ruhsat no. Doldurulduğunda footer, Hakkımızda ve güven şeridinde otomatik görünür.

### 2.4 Çalışma saatleri — `pendingFacts.businessHours`
Bilinmiyor; hiçbir yerde gösterilmiyor ve JSON-LD'de `openingHours` yok. Örn. “Pazartesi–Cuma 09.00–18.00”.

### 2.5 Ankara dışı / uzaktan hizmet — `pendingFacts.servesOutsideAnkara`
SSS'de “büromuz Ankara'da, durumunuzu belirtin” denildi. Türkiye geneli hizmet veriliyorsa SSS cevabı
(`src/content/faq.ts` → `ankara-disi`) ve JSON-LD `areaServed` güncellenmeli.

### 2.6 Ekip — `pendingFacts.teamMembers`
Ekip fotoğrafındaki diğer iki kişinin adı/unvanı yayımlanmadı (dosya adı “selmazeynepesra” ipucu
veriyor ama teyit edilmedi). İsim + rol eklenirse Hakkımızda'da otomatik listelenir. Fotoğraf için
kişilerin izni gerekir.

### 2.7 Selma Çetin biyografisi
Hakkımızda sayfasındaki metin yalnızca bilinen olgulara dayanıyor (SMMM unvanı, 1995, Ankara, mesleki
toplantılara katılım — fotoğraftan). Eklenebilecekler: mezuniyet, ruhsat yılı, uzmanlık alanları,
mesleki kuruluş üyelikleri. `src/app/hakkimizda/page.tsx`.

### 2.8 Çalışma süreci (4 adım) — `src/content/process.ts` → `processSteps`
Tipik bir SMMM başlangıç akışı olarak yazıldı; büronun gerçek akışı teyit edilmedi. Özellikle:
“kapsam yazılı olarak netleştirilir” ifadesi (sözleşme yapılıyor mu?) ve “gerekli belge listesi paylaşılır”.

### 2.9 SSS cevapları — `src/content/faq.ts` (`ownerReview` alanı olanlar)
- Hangi işletmelerle çalışılıyor (sektör/ölçek sınırı var mı?)
- Ankara dışı hizmet
- Talep sonrası dönüş süresi (şu anda süre verilmiyor — bilinçli)
- Ücret cevabı (mesleki tarife çerçevesi)
- Belge teslim yöntemleri (elden / kargo / e-posta / e-belge)

### 2.10 Hizmet metinleri — `src/content/services.ts`
Kapsam maddeleri eski listeden; “intro/sections/checkpoints/faq” açıklayıcı metinlerdir. Kontrol edin:
- Muhasebe: “ön muhasebe personeli eğitimi” hâlâ veriliyor mu?
- Vergi: yalnızca listelenen beyannameler mi (damga, ÖTV vb. yok)?
- Personel-SGK: “emeklilik işlemleri” kapsamı
- Şirket: “kapanış ve tasfiye takibi” fiilen yapılıyor mu (eski listede şube/depo kapanışı vardı, şirket tasfiyesi konumlandırmadan geldi)
- Resmî kurum: hangi kurumlar (Ticaret Odası, vergi dairesi, SGK dışında?)
- Danışmanlık: yalnızca mevcut müşterilere mi, bağımsız da mı?

### 2.11 Rehber yazıları — `src/content/guides.ts`
Üç yazı; yazar “SMMM Selma Çetin”, yayın/gözden geçirme tarihi 2026-08-29. Yayın öncesi okunmalı.
Onaylanmayan yazı için `status: "draft"` yapın (sitemap ve indeks dışında kalır). Yeni yazı eklerken
oran/tutar/son tarih yazmayın ya da yazıyorsanız `reviewedAt` tarihini güncelleyin.

### 2.12 Eski sitedeki iddialar — bilinçli olarak KALDIRILDI
- “1000+ Mutlu Müşteri” → kanıt yok, mesleki kural riski.
- “28+ Yıllık Tecrübe” → bayat sayı; “1995'ten beri” ile değiştirildi.
- “Vergi planlaması, vergi uyuşmazlıkları çözümü ve vergi denetimi”, “Finansal planlama, bütçeleme ve
  yönetim danışmanlığı”, “Limited ve Anonim şirket tasfiye süreçleri” gibi eski kart metinleri → detaylı
  listede karşılığı yoktu; yalnızca detaylı listedeki kapsam kullanıldı. Bunlar fiilen sunuluyorsa
  `services.ts`'e ekleyin.

### 2.13 Ön görüşme koşulları — `pendingFacts.initialConsultationFree`
Ücretli/ücretsiz, süre, yüz yüze/telefon: hiçbiri iddia edilmiyor. Teyit edilirse SSS'ye ekleyin;
“ücretsiz” ifadesi için önce COMPLIANCE_REVIEW.md B-3'e bakın.

### 2.14 Sosyal profiller — `pendingFacts.socialProfiles`
Yok; footer'da ikon gösterilmiyor. Doğrulanmış profil varsa ekleyin (JSON-LD `sameAs` için
`src/lib/seo.ts` içinde alan açılmalı).

### 2.15 Logo
Görsel logo yok; başlıkta tipografik “Güçlü / Mali Müşavirlik” kullanıldı. Logo varsa
`public/images/logo.svg` olarak ekleyip `SiteHeader` ve `organizationJsonLd` → `logo` alanına bağlayın.
`favicon.ico` eski projeden geldi (Next.js varsayılan ikonu olabilir) — kontrol edip değiştirin.

## 3. Yayın sonrası bakım
- Rehber yazılarında `reviewedAt` tarihini her gözden geçirmede güncelleyin.
- Telefon/adres değişirse yalnızca `src/content/site.ts` düzenlenir; tüm sayfalar, footer, JSON-LD ve
  e-posta şablonu oradan beslenir.
