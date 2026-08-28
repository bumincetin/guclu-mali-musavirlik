/**
 * How working together starts.
 *
 * NOTE: This is a sensible description of a typical SMMM onboarding flow.
 * The office's *actual* internal workflow has not been confirmed – see
 * CONTENT_REVIEW.md ("Çalışma süreci"). Keep steps generic and honest.
 */
export interface ProcessStep {
  n: number;
  title: string;
  body: string;
  /** What the visitor does vs. what the office does */
  you?: string;
  us?: string;
}

export const processSteps: ProcessStep[] = [
  {
    n: 1,
    title: "İhtiyacınızı anlatın",
    body:
      "Form üzerinden ya da telefonla kısaca durumunuzu iletirsiniz: işletme türü, konu ve şu anki durum yeterlidir. Belge göndermeniz gerekmez.",
    you: "Kısa bir açıklama bırakırsınız.",
    us: "Talebinizi okur, sizinle iletişime geçeriz.",
  },
  {
    n: 2,
    title: "Mevcut durum değerlendirilir",
    body:
      "Görüşmede işletmenizin kayıt düzeni, yükümlülükleri ve öncelikleri konuşulur. Sorularınız bu aşamada açıkça cevaplanır.",
    you: "Sorularınızı sorarsınız.",
    us: "Durumu dinler, seçenekleri açıklarız.",
  },
  {
    n: 3,
    title: "Çalışma kapsamı netleşir",
    body:
      "Hangi hizmetlerin verileceği, hangi belgelerin ne zaman büroya ulaşacağı ve karşılıklı beklentiler yazılı olarak netleştirilir.",
    you: "Kapsamı onaylarsınız.",
    us: "Gerekli belge listesini paylaşırız.",
  },
  {
    n: 4,
    title: "Süreç düzenli olarak yürütülür",
    body:
      "Kayıtlar, beyannameler, bildirimler ve kurum işlemleri takvimine göre yürütülür; sizi ilgilendiren gelişmeler size aktarılır.",
    you: "Belgelerinizi düzenli iletirsiniz.",
    us: "Takibi yapar, sizi bilgilendiririz.",
  },
];

/** Concrete, fact-based reasons to work with the office (no adjectives). */
export interface Differentiator {
  title: string;
  body: string;
}

export const differentiators: Differentiator[] = [
  {
    title: "1995'ten beri aynı büro, aynı sorumlu",
    body:
      "Güçlü Mali Müşavirlik 1995'ten bu yana Ankara'da SMMM Selma Çetin'in sorumluluğunda çalışıyor. Sürekliliğin pratik anlamı şudur: işletmenizi yıllar boyunca tanıyan bir muhatabınız olur.",
  },
  {
    title: "Doğrudan ulaşabileceğiniz gerçek kişiler",
    body:
      "Sorularınızı bir çağrı merkezine değil, dosyanızı bilen kişilere sorarsınız. Telefon numaramız ve e-posta adresimiz sitenin her sayfasında açıkça yer alır.",
  },
  {
    title: "Muhasebe, beyanname, personel ve kurum işlemleri bir arada",
    body:
      "Bu süreçler birbirine bağlıdır; bordrodaki rakam muhtasar beyannameye, kuruluştaki karar vergi mükellefiyetine yansır. Aynı büroda yürütülmeleri tutarsızlığı azaltır.",
  },
  {
    title: "Mevzuat değişikliklerinin işletmenize etkisi aktarılır",
    body:
      "Vergi, SGK ve iş mevzuatı düzenli olarak takip edilir. Sizi ilgilendiren bir değişiklik olduğunda genel bir duyuru değil, işletmenize etkisi iletilir.",
  },
  {
    title: "Olası riskler erken bildirilir",
    body:
      "Kayıtlar düzenli takip edildiğinde ileride sorun doğurabilecek konular erken görülür. Bu tespitler beklemeden size iletilir; düzeltici adım birlikte planlanır.",
  },
  {
    title: "Kayıt düzeniniz baştan doğru kurulur",
    body:
      "Muhasebe yazılımı seçimi, muhasebe altyapısının kurulması ve ön muhasebe personelinizin eğitimi hizmet kapsamındadır. Düzen bir kez doğru kurulduğunda sonrası sürdürmektir.",
  },
];

/** "Is this under control in your business?" – curiosity without fear. */
export interface Checkpoint {
  area: string;
  question: string;
  why: string;
  serviceSlug: string;
}

export const checkpoints: Checkpoint[] = [
  {
    area: "Belge akışı",
    question: "Belgeler büroya her ay öngörülebilir bir düzende ulaşıyor mu?",
    why: "Beyannamelerin doğruluğu, o ay işlenen belgelerin eksiksizliğine bağlıdır. Düzensiz belge akışı en sık karşılaşılan sorun kaynağıdır.",
    serviceSlug: "muhasebe",
  },
  {
    area: "Beyannameler",
    question: "Beyannameler verilmeden önce size özeti sunuluyor, tahakkuk fişini görüyor musunuz?",
    why: "Ödeme takvimini önceden bilmek nakit planlamasını kolaylaştırır; beyannameyi görmek rakamları sorgulama imkânı verir.",
    serviceSlug: "vergi-ve-beyannameler",
  },
  {
    area: "Personel",
    question: "İşe giriş bildirimleri, bordrolar ve izin kayıtları düzenli tutuluyor mu?",
    why: "Personel kayıtları SGK bildirimine ve muhtasar beyannameye aynı ay yansır; işten ayrılışta tazminat hesabının dayanağıdır.",
    serviceSlug: "personel-ve-sgk",
  },
  {
    area: "Kurum kayıtları",
    question: "Adres, unvan ve faaliyet konunuz vergi dairesi, SGK ve ticaret sicil kayıtlarında güncel mi?",
    why: "Değişikliklerin kurumlara süresinde bildirilmesi gerekir; güncel olmayan kayıtlar sonradan ek işlem doğurur.",
    serviceSlug: "resmi-kurum-islemleri",
  },
  {
    area: "Şirket yapısı",
    question: "Şirket türünüz bugünkü faaliyetinize ve ortaklık yapınıza hâlâ uygun mu?",
    why: "Büyüyen ya da ortak alan işletmelerde başlangıçta seçilen tür zamanla uygun olmaktan çıkabilir; bunu önceden değerlendirmek gerekir.",
    serviceSlug: "sirket-kurulus-ve-kapanis",
  },
  {
    area: "Karar öncesi danışma",
    question: "Önemli bir karar almadan önce mali etkisini birine danışabiliyor musunuz?",
    why: "Vergisel sonuçlar karar verildikten sonra değil, verilmeden önce görülmelidir.",
    serviceSlug: "mali-danismanlik",
  },
];
