# Güçlü Mali Müşavirlik — web sitesi

Ankara'da 1995'ten beri faaliyet gösteren, SMMM Selma Çetin'in sorumluluğundaki mali müşavirlik
bürosunun web sitesi. Amaç: nitelikli ziyaretçilerin büroyla iletişime geçmesi veya ön görüşme talep
etmesi — **TÜRMOB reklam yasağı ve haksız rekabet kurallarına uygun biçimde**.

Yayın öncesi mutlaka okuyun: [COMPLIANCE_REVIEW.md](COMPLIANCE_REVIEW.md) ve [CONTENT_REVIEW.md](CONTENT_REVIEW.md).

## Teknoloji

- Next.js 15 (App Router, React 19, Server Components, Server Actions)
- TypeScript (strict), Tailwind CSS 4 (tema token'ları `src/app/globals.css`)
- `next/font` ile Inter + Source Serif 4 (latin-ext → ç ğ ı İ ö ş ü)
- Harici çalışma zamanı bağımlılığı yok: ikonlar inline SVG, animasyon CSS + IntersectionObserver,
  form doğrulama elle yazıldı, e-posta gönderimi `fetch` ile.
- Sadece 4 küçük client island: mobil menü, aktif link vurgusu, niyet seçici (tab'lar), form, analitik
  dinleyici/çerez bandı. Geri kalan her şey sunucuda render edilir.

## Rotalar

| Rota | Amaç |
| --- | --- |
| `/` | Ana sayfa: problem → netlik → hizmet → kanıt → süreç → itirazlar → iletişim |
| `/hizmetler` | Hizmet dizini |
| `/hizmetler/[slug]` | 6 hizmet sayfası: `muhasebe`, `vergi-ve-beyannameler`, `personel-ve-sgk`, `sirket-kurulus-ve-kapanis`, `resmi-kurum-islemleri`, `mali-danismanlik` |
| `/hakkimizda` | Selma Çetin ve büro |
| `/iletisim` | İletişim bilgileri + ön görüşme formu (`?konu=<service-slug>` konuyu önceden seçer) |
| `/sss` | Genel SSS (FAQPage JSON-LD) |
| `/rehber`, `/rehber/[slug]` | Meslek mensubunun süreç yazıları (Article JSON-LD, yazar + tarih) |
| `/kvkk-aydinlatma-metni`, `/gizlilik-ve-cerez-politikasi` | Yasal şablonlar (hukuki inceleme gerekir) |
| `/hizmetlerimiz` | Eski rota → `/hizmetler` (301, `next.config.ts`) |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Metadata rotaları |

## Yerel geliştirme

```bash
npm install
cp .env.example .env.local   # isteğe bağlı; sağlayıcı yoksa form konsola yazar
npm run dev                  # http://localhost:3000
```

Kontroller:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run build       # production build (lint + type check dahil)
npm run check       # üçü birden
npm run images      # assets/source/*.jpg → public/images/ (sharp)
```

## Ortam değişkenleri

Tam liste ve açıklamalar: [`.env.example`](.env.example).

| Değişken | Zorunlu | Açıklama |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Önerilir | Canonical origin. Sitemap, robots, canonical, OG ve JSON-LD bunu kullanır. |
| `RESEND_API_KEY` + `LEAD_FROM_EMAIL` | Sağlayıcı A | Resend ile e-posta. Gönderici alan adı Resend'de doğrulanmış olmalı. |
| `LEAD_TO_EMAIL` | Hayır | Alıcı(lar), virgülle. Varsayılan `info@guclumalimusavirlik.com`. |
| `LEAD_WEBHOOK_URL` (+ `LEAD_WEBHOOK_SECRET`) | Sağlayıcı B | Resend yoksa JSON webhook (Make/Zapier/n8n/kendi uç noktanız). |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Hayır | Boşsa analitik ve çerez bandı hiç yüklenmez. |

## Form (lead) akışı

`src/components/forms/ConsultationForm.tsx` → Server Action `src/lib/lead/action.ts`:

1. **Honeypot** (`website` alanı) — doluysa sessizce “başarılı” döner.
2. **Zamanlama** — 3 saniyeden hızlı gönderim reddedilir.
3. **Sunucu tarafı doğrulama** (`validate.ts`) — ad, telefon **veya** e-posta, konu, ≥10 karakter açıklama, en fazla 2 bağlantı.
4. **Rate limit** — IP başına 10 dakikada 5 (bellek içi; çoklu instance için KV/Redis'e taşınabilir, çağıran kod değişmez).
5. **Teslimat** (`email.ts`) — Resend → webhook → (yalnızca development) konsol. Production'da sağlayıcı yoksa ziyaretçiye dostça hata + telefon/e-posta alternatifi gösterilir; **asla sessizce başarısız olmaz**.

Durumlar: yükleniyor (`aria-busy`), alan hataları (`role=alert`, `aria-invalid`, `aria-describedby`),
genel hata, başarı (`role=status`, odak taşınır, “sonra ne olur” açıklaması). Yanıt süresi vaadi yok.

Kendi SMTP sunucunuzu kullanmak isterseniz `email.ts` içine `nodemailer` tabanlı bir `sendViaSmtp`
ekleyip `deliverLead` sırasına koymanız yeterlidir.

Turnstile/CAPTCHA bilinçli olarak eklenmedi (tarayıcı ajanları ve erişilebilirlik). Spam artarsa önce
rate limit'i sıkın; gerekirse Cloudflare Turnstile'ı **görünmez** modda ekleyin.

## SEO

- Her sayfada benzersiz `title`, `description`, mutlak `canonical`, `robots`, Open Graph (tr_TR), Twitter card — `src/lib/seo.ts → pageMetadata()`.
- `metadataBase` kök layout'ta; OG görseli `app/opengraph-image.tsx` (ImageResponse, harici font yok).
- Semantik yapı: `header/nav/main/section/article/aside/footer`, sayfa başına tek H1, sıralı başlıklar, breadcrumb (`BreadcrumbList`).
- Tüm önemli içerik sunucuda HTML olarak var; tab panelleri ve `<details>` içerikleri DOM'da (gizli ama crawlable).
- İç bağlantılar açıklayıcı (“Şirket Kuruluş ve Kapanış hizmetini inceleyin”), “daha fazla” yok.
- `app/sitemap.ts`: canonical sayfalar + hizmetler + yayımlanmış rehber yazıları. Taslaklar ve 404 dahil değil.
- `app/robots.ts`: aşağıya bakın.
- `/hizmetlerimiz` → `/hizmetler` 301.
- Yapısal veri (`JsonLd` bileşeni, `@graph`): `ProfessionalService`/`AccountingService` + `Person` + `WebSite` (kök), `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage`, `Service`, `FAQPage`, `Article`, `BreadcrumbList`. Yalnızca sayfada görünen bilgi; puan/yorum/ödül/çalışma saati **yok**.
- Yerel sinyaller: NAP tek kaynaktan (`src/content/site.ts`), her sayfada footer'da; `areaServed: Ankara`.

Search Console: alan adı doğrulaması için DNS TXT (Vercel/Cloudflare) ya da `app/layout.tsx` metadata
`verification.google` alanı kullanılabilir. Doğrulama sonrası `https://<site>/sitemap.xml` gönderin.

## Robots ve yapay zekâ tarayıcı politikası

`app/robots.ts` iki şeyi ayırır:

- **İzinli** — arama/indeksleme ve kullanıcı yönlendirmeli getirme botları (`*` kuralı ile): Googlebot,
  Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Applebot vb.
  Böylece büro klasik aramada ve üretken arama yanıtlarında bulunabilir.
- **Engelli** — toplu **model eğitimi** tarayıcıları: GPTBot, ClaudeBot, anthropic-ai, CCBot,
  Google-Extended, Applebot-Extended, Bytespider, cohere-ai, Amazonbot, meta-externalagent, Omgilibot, Diffbot.

Arama görünürlüğü istemek, model eğitimine izin vermek değildir; iki karar ayrı tutuldu. Bot isimleri
değişir — yayın öncesi Google, Bing, OpenAI ve Anthropic'in güncel tarayıcı belgeleriyle karşılaştırın.
robots.txt yalnızca kurallara uyan botlar için bağlayıcıdır.

`llms.txt` eklenmedi: Google sıralaması için gereklilik değildir ve gerçek SEO'nun yerine geçmez. İstenirse
`public/llms.txt` olarak eklenebilir (isteğe bağlı üçüncü taraf araç kolaylığı).

### Ajan / AI okunabilirliği
Sunucu render, temiz DOM, açıklayıcı buton/link metinleri, gerçek `<label>`'lar, ARIA tab pattern,
hover'a bağımlı hiçbir etkileşim yok, canvas/WebGL yok, CAPTCHA yok, öngörülebilir URL'ler.
JS olmadan da tüm içerik görünür (`html:not(.js) [data-reveal]` kuralı).

## Analitik ve dönüşüm ölçümü

`src/lib/analytics.ts → track(event, {location, label})`. Olaylar:
`cta_consultation_click`, `phone_click`, `email_click`, `directions_click`, `service_view`,
`guide_view`, `form_start`, `form_submit_success`, `form_submit_error`, `intent_select`.

- Sunucu bileşenleri `data-track="phone_click" data-track-location="footer"` ile işaretlenir; tek bir
  client dinleyici (`AnalyticsListener`) tıklamaları toplar. Bileşenler sağlayıcı bilmez.
- `track()` her zaman `window` üzerinde `gmm:track` CustomEvent yayınlar (test/ileride başka sağlayıcı);
  GA4'e yalnızca `NEXT_PUBLIC_GA_MEASUREMENT_ID` tanımlı **ve** çerez onayı “kabul” ise gönderir.
- Olaylarda kişisel veri yok (yalnızca konum ve konu slug'ı).

## KVKK ve çerezler

- `/kvkk-aydinlatma-metni` formun yanında bağlantılıdır; form metninde zorunlu aydınlatma ile isteğe bağlı
  pazarlama izni **birleştirilmemiştir** (pazarlama izni hiç yok).
- Çerez bandı (`ConsentBanner`) yalnızca analitik sağlayıcı tanımlıysa görünür; “Reddet” ve “Kabul et”
  eşit; tercih `gmm_consent` çerezi + localStorage'da 180 gün saklanır; footer'daki “Çerez tercihleri”
  ile yeniden açılır. Analitik kod reddedilirse hiç yüklenmez.
- Harita gömülü değil; “Yol tarifi al” bağlantısı yeni sekmede Google Haritalar açar.
- Yasal metinler şablondur → hukuki inceleme.

## İçerik güncelleme

| Ne | Nerede |
| --- | --- |
| Telefon, adres, e-posta, unvan, fotoğraf yolları | `src/content/site.ts` (tek kaynak) |
| Doğrulanınca gösterilecek bilgiler (oda sicil no, çalışma saatleri, ekip, sosyal) | `src/content/site.ts → pendingFacts` |
| Hizmetler (metin, kapsam, SSS, ilişkili hizmetler) | `src/content/services.ts` |
| Genel SSS | `src/content/faq.ts` (`featured` ana sayfada görünür) |
| Süreç adımları, farklılaştırıcılar, kontrol soruları | `src/content/process.ts` |
| Rehber yazıları | `src/content/guides.ts` (`status: "draft"` → indekslenmez, production'da 404) |
| Navigasyon ve CTA metinleri | `src/content/site.ts → nav, cta` |
| Renk/tipografi token'ları | `src/app/globals.css → @theme` |

Fotoğraf kaynakları `assets/source/` altında; `npm run images` optimize edilmiş türevleri
`public/images/`'a yazar.

## Dağıtım

Vercel (önerilen) veya Node.js barındırma (`npm run build && npm start`). Ortam değişkenlerini barındırma
panelinden girin. `/opengraph-image` Node runtime'da statik üretilir.

## Yayın öncesi kontrol listesi

- [ ] `NEXT_PUBLIC_SITE_URL` gerçek alan adı; www/www'suz yönlendirme barındırmada ayarlı
- [ ] Lead sağlayıcısı (Resend veya webhook) tanımlı ve test e-postası alındı
- [ ] `COMPLIANCE_REVIEW.md` maddeleri Oda ile teyit edildi
- [ ] `CONTENT_REVIEW.md` maddeleri dolduruldu / onaylandı
- [ ] KVKK ve çerez metinleri hukukçu onayından geçti, köşeli parantezler dolduruldu
- [ ] Search Console doğrulandı, sitemap gönderildi
- [ ] `favicon.ico` büronun ikonu ile değiştirildi
- [ ] `npm run check` temiz

## Lisans

MIT — bkz. [LICENSE](LICENSE).
