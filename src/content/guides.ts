/**
 * Professional guides ("Rehber").
 *
 * Editorial rules (see README → "Content updating"):
 * - Only process-level explanations. No rates, thresholds, deadlines or
 *   penalty amounts unless the responsible professional has reviewed them.
 * - Every guide carries an author, a published date and a reviewed date.
 * - `status: "draft"` keeps a guide out of the sitemap and out of the index
 *   (it still renders locally for review).
 * - Body is a small structured format (headings + paragraphs + lists) so it
 *   stays server-rendered plain HTML – no markdown runtime needed.
 */

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string };

export interface Guide {
  slug: string;
  title: string;
  summary: string;
  metaDescription: string;
  author: string;
  publishedAt: string; // ISO date
  reviewedAt: string; // ISO date
  status: "published" | "draft";
  relatedServices: string[];
  /** One-line insight used on the homepage preview */
  insight: string;
  body: GuideBlock[];
}

export const guides: Guide[] = [
  {
    slug: "sirket-kurarken-mali-musavirin-rolu",
    title: "Şirket kurarken mali müşavirin rolü nedir?",
    summary:
      "Kuruluş sürecinde hangi adımlar mali müşavir tarafından yürütülür, hangileri kurucudan beklenir ve neden kuruluş kararları sonraki yılları etkiler.",
    metaDescription:
      "Şirket kuruluşunda mali müşavirin üstlendiği adımlar, kurucudan beklenenler ve kuruluş kararlarının sonraki yıllara etkisi. Güçlü Mali Müşavirlik, Ankara.",
    author: "SMMM Selma Çetin",
    publishedAt: "2026-08-29",
    reviewedAt: "2026-08-29",
    status: "published",
    relatedServices: ["sirket-kurulus-ve-kapanis", "muhasebe"],
    insight:
      "Kuruluşta verilen tür ve ana sözleşme kararları, şirketin sonraki yıllardaki vergi ve kayıt düzenini belirler; bu yüzden kuruluş yalnızca evrak işi değildir.",
    body: [
      {
        type: "p",
        text: "Şirket kurmak çoğu zaman “ticaret sicilde tescil” olarak düşünülür. Oysa tescil, birbirine bağlı bir dizi kararın ve başvurunun yalnızca bir halkasıdır. Mali müşavirin bu süreçteki rolü, kararların vergisel ve idari sonuçlarını önceden görünür kılmak ve başvuruları doğru sırayla yürütmektir.",
      },
      { type: "h2", text: "Kuruluş öncesi: kararların netleşmesi" },
      {
        type: "p",
        text: "Kuruluştan önce üç konu netleşmelidir: faaliyet alanı, ortaklık yapısı ve personel planı. Bu üçü şirket türünü, ana sözleşmenin içeriğini ve kuruluş sonrasındaki yükümlülük takvimini belirler. Mali müşavir bu aşamada seçeneklerin pratik sonuçlarını anlatır; kararı kurucu verir.",
      },
      { type: "h2", text: "Kuruluş aşamasında mali müşavir ne yapar?" },
      {
        type: "ol",
        items: [
          "Seçilen türe uygun ana sözleşmeyi hazırlar ve faaliyet konusunun ileride planlanan işleri de kapsamasına dikkat eder.",
          "Ticaret Odası ve ticaret sicil başvurularını hazırlar; imza gerektiren aşamaları kurucuya önceden bildirir.",
          "Vergi dairesinde mükellefiyet tesisi için gerekli başvuruları yapar.",
          "Personel çalıştırılacaksa SGK işyeri dosyasının açılmasını sağlar.",
          "Kuruluşla birlikte defter ve belge düzenini kurar; ilk aydan itibaren kayıtların başlamasını sağlar.",
        ],
      },
      { type: "h2", text: "Kurucudan ne beklenir?" },
      {
        type: "ul",
        items: [
          "Faaliyet alanı ve ortaklık yapısı hakkında net bilgi vermesi",
          "İmza ve kimlik gerektiren aşamalarda hazır bulunması",
          "Kuruluş sonrasında belge akışını mali müşavirle kararlaştırılan düzende sürdürmesi",
        ],
      },
      { type: "h2", text: "Kuruluş kararları neden sonraki yılları etkiler?" },
      {
        type: "p",
        text: "Şirket türü, ortaklık yapısı ve faaliyet konusu; vergi mükellefiyetinin biçimini, beyanname takvimini ve ileride yapılacak değişikliklerin maliyetini belirler. Başlangıçta düşünülmeden alınan bir karar, sonradan ana sözleşme değişikliği veya tür değişikliği gibi ek işlemler gerektirebilir. Bu nedenle kuruluş görüşmesinde “bugün” kadar “iki yıl sonrası” da konuşulmalıdır.",
      },
      {
        type: "note",
        text: "Bu yazı genel bilgilendirme amaçlıdır; işletmenizin durumuna özgü değerlendirme için görüşme talep edebilirsiniz.",
      },
    ],
  },
  {
    slug: "mali-musavir-degisikligi-nasil-yapilir",
    title: "Mali müşavir değişikliği nasıl yapılır?",
    summary:
      "Mevcut mali müşavirden ayrılma, defter ve belgelerin devri, kayıtların gözden geçirilmesi ve geçiş zamanlaması hakkında adım adım açıklama.",
    metaDescription:
      "Mali müşavir değişikliğinde izlenen adımlar: devir, belge teslimi, kayıt kontrolü ve zamanlama. Ankara'da 1995'ten beri hizmet veren Güçlü Mali Müşavirlik'ten.",
    author: "SMMM Selma Çetin",
    publishedAt: "2026-08-29",
    reviewedAt: "2026-08-29",
    status: "published",
    relatedServices: ["muhasebe", "vergi-ve-beyannameler"],
    insight:
      "Mali müşavir değişikliğinde en kritik konu geçiş anı değil, devralınan kayıtların gözden geçirilmesidir; sorunlar çoğunlukla bu aşamada görülür.",
    body: [
      {
        type: "p",
        text: "İşletmeler farklı nedenlerle mali müşavir değiştirir: ulaşılabilirlik, iletişim biçimi, büyüyen ihtiyaçlar ya da yalnızca taşınma. Neden ne olursa olsun geçişin sorunsuz olması için izlenmesi gereken belirli adımlar vardır.",
      },
      { type: "h2", text: "1. Mevcut mali müşavirle ilişkinin sonlandırılması" },
      {
        type: "p",
        text: "Sözleşmenizdeki fesih koşullarını gözden geçirin ve ayrılma kararınızı yazılı olarak bildirin. Meslek kuralları gereği yeni mali müşavir, mevcut müşavirle olan ilişkinin usulüne uygun sonlandırılmasını bekler; bu, sürecin karşılıklı nezaket içinde yürümesini sağlar.",
      },
      { type: "h2", text: "2. Defter ve belgelerin devri" },
      {
        type: "ul",
        items: [
          "Yasal defterler ve varsa e-defter kayıtları",
          "Verilmiş beyannameler ve tahakkuk fişleri",
          "Personel özlük dosyaları ve SGK bildirimleri",
          "Mizan ve mali tablolar",
          "Kuruluş belgeleri (ana sözleşme, sicil gazetesi, imza sirküleri)",
        ],
      },
      {
        type: "p",
        text: "Devir sırasında bir teslim tutanağı düzenlenmesi, ileride hangi belgenin kimde olduğuna dair belirsizliği ortadan kaldırır.",
      },
      { type: "h2", text: "3. Devralınan kayıtların gözden geçirilmesi" },
      {
        type: "p",
        text: "Yeni mali müşavir, devraldığı kayıtları vergi mevzuatı ve muhasebe standartları açısından gözden geçirir. Bu aşamada tespit edilen konular işletme sahibine açıkça aktarılır; gerekiyorsa düzeltme adımları birlikte planlanır. Değişikliğin en değerli çıktısı çoğu zaman bu gözden geçirmedir.",
      },
      { type: "h2", text: "4. Zamanlama" },
      {
        type: "p",
        text: "Geçiş için tek doğru tarih yoktur; beyanname dönemleri, personel bildirimleri ve işletmenin yoğunluğu birlikte değerlendirilir. Amaç, hiçbir dönemin iki büro arasında sahipsiz kalmamasıdır.",
      },
      {
        type: "note",
        text: "Bu yazı genel bilgilendirme amaçlıdır; işletmenizin durumuna özgü değerlendirme için görüşme talep edebilirsiniz.",
      },
    ],
  },
  {
    slug: "ilk-gorusmeye-nasil-hazirlanmali",
    title: "Mali müşavirle ilk görüşmeye nasıl hazırlanmalı?",
    summary:
      "İlk görüşmede hangi bilgilerin işe yaradığı, hangi belgelerin gerekmediği ve görüşmeden ne beklenmesi gerektiği hakkında kısa bir rehber.",
    metaDescription:
      "Mali müşavirle ilk görüşme öncesi hazırlık: hangi bilgiler gerekir, hangi belgeler gerekmez, görüşmeden ne beklenmeli. Güçlü Mali Müşavirlik, Ankara.",
    author: "SMMM Selma Çetin",
    publishedAt: "2026-08-29",
    reviewedAt: "2026-08-29",
    status: "published",
    relatedServices: ["mali-danismanlik", "muhasebe"],
    insight:
      "İlk görüşme için belge değil, üç net bilgi yeterlidir: işletme türü, faaliyet alanı ve şu anda çözülmesi gereken konu.",
    body: [
      {
        type: "p",
        text: "İlk görüşmenin amacı, işletmenizin durumunu anlamak ve nasıl çalışılabileceğini netleştirmektir. Belge yığınıyla gelmeniz gerekmez; aksine, birkaç net bilgi görüşmeyi çok daha verimli kılar.",
      },
      { type: "h2", text: "Yanınızda bulunması yeterli bilgiler" },
      {
        type: "ul",
        items: [
          "İşletmenizin türü (şahıs, limited, anonim) ya da kurmayı planladığınız tür",
          "Faaliyet alanınız ve yaklaşık aylık belge hacminiz",
          "Çalışan sayınız ve personel planınız",
          "Şu anda muhasebenizin kim tarafından, nasıl tutulduğu",
          "Çözülmesini istediğiniz somut konu (örneğin bir beyanname sorusu, bir kuruluş kararı, bir personel işlemi)",
        ],
      },
      { type: "h2", text: "Gerekmeyen şeyler" },
      {
        type: "p",
        text: "Vergi numaranızı, şifrelerinizi, banka bilgilerinizi ya da mali belgelerinizi ilk temasta paylaşmanız gerekmez ve önerilmez. Bu tür bilgiler ancak çalışma kararı verildikten sonra güvenli yöntemlerle alınır.",
      },
      { type: "h2", text: "Görüşmeden ne beklemelisiniz?" },
      {
        type: "ul",
        items: [
          "Durumunuzun dinlenmesi ve sorularınızın açıkça cevaplanması",
          "Hangi hizmetlerin gerekli olduğuna dair net bir çerçeve",
          "Devam edilirse hangi belgelerin ne zaman gerekeceğinin listesi",
          "Kapsam netleştikten sonra ücretin açıkça bildirilmesi",
        ],
      },
      {
        type: "note",
        text: "Bu yazı genel bilgilendirme amaçlıdır; işletmenizin durumuna özgü değerlendirme için görüşme talep edebilirsiniz.",
      },
    ],
  },
];

export const publishedGuides = guides.filter((g) => g.status === "published");

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
