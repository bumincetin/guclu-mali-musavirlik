/**
 * General (non-service-specific) frequently asked questions.
 *
 * Answers are limited to what is known about the office. Where a fact is not
 * confirmed (business hours, remote service, fees, response time) the answer
 * deliberately explains *how the visitor finds out* instead of inventing a
 * figure. Items marked `ownerReview` are listed in CONTENT_REVIEW.md.
 */

export interface FaqItem {
  id: string;
  q: string;
  a: string;
  /** Show on the homepage preview */
  featured?: boolean;
  /** Needs owner confirmation before/after launch */
  ownerReview?: string;
}

export const faq: FaqItem[] = [
  {
    id: "yeni-sirket",
    q: "Yeni şirket kurarken nereden başlamalıyım?",
    a: "Önce faaliyet alanınızı, ortak sayısını ve personel çalıştırıp çalıştırmayacağınızı netleştirin; şirket türü bu bilgilere göre belirlenir. Kararsızsanız ilk görüşmede seçenekleri birlikte değerlendiririz. Sonrasında ana sözleşme, ticaret sicil, vergi dairesi ve SGK adımları sırasıyla yürütülür.",
    featured: true,
  },
  {
    id: "musavir-degisikligi",
    q: "Mali müşavir değişikliği nasıl ilerler?",
    a: "Mevcut mali müşavirinizden defter, belge ve beyanname kayıtlarınız teslim alınır; kayıtlar gözden geçirilir ve tespit edilen konular size açıkça aktarılır. Geçiş için en az aksama yaratacak zamanlamayı birlikte belirleriz. Mevcut müşavirinizle olan ilişkiniz mesleki kurallara uygun biçimde ve karşılıklı nezaket içinde sonlandırılır.",
    featured: true,
  },
  {
    id: "hangi-isletmeler",
    q: "Hangi işletmelerle çalışıyorsunuz?",
    a: "Şahıs işletmelerinden limited ve anonim şirketlere kadar farklı ölçeklerde işletmelerle çalışıyoruz. Hizmet kapsamımız muhasebe, vergi ve beyannameler, personel ve SGK, şirket kuruluş-kapanış ve resmî kurum işlemleridir. İşletmenizin durumuna uygun olup olmadığımızı ilk görüşmede açıkça söyleriz.",
    featured: true,
    ownerReview:
      "Sektör veya ölçek sınırı varsa (örneğin belirli sektörlerle çalışılmıyorsa) buraya eklenmeli.",
  },
  {
    id: "ilk-gorusme-bilgiler",
    q: "İlk görüşmede hangi bilgiler gerekir?",
    a: "İlk görüşme için belge getirmeniz gerekmez. İşletmenizin türü, faaliyet alanı, çalışan sayısı ve şu anda hangi konuda desteğe ihtiyaç duyduğunuz yeterlidir. Görüşmede hangi belgelerin gerekeceği durumunuza göre size iletilir.",
    featured: true,
  },
  {
    id: "ankara-disi",
    q: "Ankara dışındaki işletmelere hizmet veriyor musunuz?",
    a: "Büromuz Ankara Sıhhiye'dedir ve çalışmalarımız ağırlıklı olarak Ankara'daki işletmelerle yürümektedir. Ankara dışındaysanız durumunuzu görüşme talebinizde belirtin; nasıl ilerlenebileceğini size açıkça bildiririz.",
    featured: true,
    ownerReview:
      "Uzaktan / Türkiye geneli hizmet veriliyorsa cevap netleştirilmeli (site.ts → pendingFacts.servesOutsideAnkara).",
  },
  {
    id: "on-gorusme-ne-olur",
    q: "Ön görüşme talebi gönderdikten sonra ne olur?",
    a: "Talebiniz doğrudan büromuza ulaşır. Bıraktığınız telefon veya e-posta üzerinden sizinle iletişime geçilir; ihtiyacınız kısaca dinlenir ve uygun bir görüşme zamanı belirlenir. Talep göndermek herhangi bir yükümlülük doğurmaz.",
    featured: true,
    ownerReview: "Yanıt süresi taahhüdü verilecekse (örn. 'bir iş günü içinde') burada belirtilmeli; şu anda kasıtlı olarak süre verilmemiştir.",
  },
  {
    id: "ucret",
    q: "Hizmet ücretleri nasıl belirleniyor?",
    a: "Mali müşavirlik hizmet ücretleri, işletmenin türü, belge hacmi, çalışan sayısı ve hizmet kapsamına göre belirlenir ve mesleki mevzuat çerçevesinde uygulanır. Kapsam netleştikten sonra ücret size açıkça bildirilir; web sitesi üzerinden fiyat veya indirim duyurulmaz.",
    ownerReview:
      "TÜRMOB kuralları gereği sitede ücret/indirim ilanı yapılmamaktadır. Bu cevabın son hâli meslek mensubu tarafından onaylanmalıdır.",
  },
  {
    id: "on-muhasebe",
    q: "Ön muhasebemi kendimiz yapıyoruz; bu sizinle çalışmaya engel mi?",
    a: "Hayır, tam tersine işi kolaylaştırır. Ön muhasebe kayıtlarınız resmî defterlerin kaynağıdır. Gerekirse ön muhasebe personelinize eğitim verir ve kayıtları düzenli olarak kontrol ederiz.",
  },
  {
    id: "belge-teslim",
    q: "Belgeleri büroya nasıl ulaştırıyoruz?",
    a: "Belge teslim düzeni işletmenizin hacmine ve çalışma biçimine göre ilk görüşmede birlikte belirlenir. Amaç, belgelerin her ay öngörülebilir bir düzende büroya ulaşmasıdır.",
    ownerReview:
      "Elden / kargo / e-posta / e-belge entegrasyonu gibi kabul edilen yöntemler belirtilirse cevap somutlaşır.",
  },
  {
    id: "web-formu-guvenlik",
    q: "Web sitesindeki forma hangi bilgileri yazmalıyım?",
    a: "Yalnızca ad, iletişim bilgisi ve konunuzu kısaca yazmanız yeterlidir. Vergi numarası, şifre, banka bilgisi veya mali belge paylaşmayın; bu tür bilgiler ancak görüşme sonrasında güvenli yöntemlerle alınır.",
  },
];

export const featuredFaq = faq.filter((f) => f.featured);
