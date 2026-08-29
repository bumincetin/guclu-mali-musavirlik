/**
 * Service catalogue.
 *
 * The "scope" bullets are derived from the firm's previously published service
 * list (the only confirmed description of what the office does). Everything
 * else is explanatory copy written around that scope. Do not add services here
 * without owner confirmation – see CONTENT_REVIEW.md.
 */

export type ServiceSlug =
  | "muhasebe"
  | "vergi-ve-beyannameler"
  | "personel-ve-sgk"
  | "sirket-kurulus-ve-kapanis"
  | "resmi-kurum-islemleri"
  | "mali-danismanlik";

export type IconName =
  | "ledger"
  | "declaration"
  | "people"
  | "building"
  | "stamp"
  | "compass"
  | "phone"
  | "mail"
  | "pin"
  | "arrow"
  | "check"
  | "chevron"
  | "menu"
  | "close"
  | "clock"
  | "shield"
  | "info";

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: ServiceSlug;
  /** Short navigational name */
  name: string;
  /** Full H1 */
  title: string;
  /** Meta description (≤160 chars) */
  metaDescription: string;
  icon: IconName;
  /** The single most useful takeaway – shown on cards before any click */
  takeaway: string;
  /** Situation the visitor recognises themselves in */
  intent: string;
  /** Opening paragraphs on the service page */
  intro: string[];
  /** Concrete work items – confirmed scope */
  scope: string[];
  /** Who typically needs this */
  audience: string[];
  /** Explanatory sections (question-led headings) */
  sections: { heading: string; body: string[] }[];
  /** Things a business should have under control – the "curiosity" list */
  checkpoints: string[];
  /** What the office needs to hear at first contact – lowers friction */
  firstContact: string[];
  faq: ServiceFaq[];
  related: ServiceSlug[];
  /** Pre-fills the topic select on the contact page */
  topicValue: string;
}

export const services: Service[] = [
  {
    slug: "muhasebe",
    name: "Muhasebe ve Defter Tutma",
    title: "Muhasebe ve Defter Tutma Hizmeti",
    metaDescription:
      "Ankara'da 1995'ten beri Tek Düzen Hesap Planı ve vergi mevzuatına uygun defter tutma, mali tablolar, TMS uyum kontrolü ve muhasebe altyapısı kurulumu.",
    icon: "ledger",
    takeaway:
      "Defterleriniz vergi mevzuatına ve Tek Düzen Hesap Planı'na uygun tutulur; bilanço ve gelir tablosu düzenli olarak size sunulur.",
    intent: "Muhasebe süreçlerimi düzenli bir yapıya oturtmak istiyorum",
    intro: [
      "Muhasebe, beyanname dönemlerinde hatırlanan bir formalite değil; işletmenin her ay üzerine karar aldığı kayıt düzenidir. Kayıtlar düzenli ve doğruysa vergi, SGK ve şirket işlemlerinin tamamı daha sorunsuz ilerler.",
      "Güçlü Mali Müşavirlik'te defterler vergi mevzuatına ve Tek Düzen Muhasebe Sistemi'ne uygun tutulur; mali tablolar hazırlanır ve düzenli olarak size raporlanır. İhtiyaç varsa mevcut kayıtlarınız Türkiye Muhasebe Standartları (TMS) açısından da gözden geçirilir.",
    ],
    scope: [
      "Muhasebe defterlerinin vergi mevzuatına ve Tek Düzen Muhasebe Sistemi'ne uygun tutulması ve raporlanması",
      "Bilanço, kâr-zarar tablosu, bildirge ve beyannamelerin düzenlenmesi ve tahakkuk işlemlerinin yapılması",
      "Mevcut muhasebe kayıtlarının Türkiye Muhasebe Standartları'na (TMS) uygunluğunun kontrolü",
      "Küçük ve orta ölçekli işletmeler için muhasebe yazılımı seçimi ve muhasebe sistemi altyapısının kurulması",
      "Muhasebe uygulamaları konusunda danışmanlık",
      "İşletmenin ön muhasebe personelinin eğitilmesi ve eğitim sonrası kontrol",
    ],
    audience: [
      "Yeni kurulan ve kayıt düzenini baştan doğru kurmak isteyen işletmeler",
      "Mevcut muhasebe akışından memnun olmayan ve mali müşavir değiştirmeyi düşünen işletmeler",
      "Büyüdükçe ön muhasebe ile mali müşavir arasındaki iş bölümünü netleştirmek isteyen KOBİ'ler",
    ],
    sections: [
      {
        heading: "Muhasebe düzeni neden yalnızca “defter tutmak” değildir?",
        body: [
          "Defterler, beyannamelerin ve SGK bildirimlerinin dayandığı kaynaktır. Kayıtta eksik veya geç işlenen bir belge; KDV, geçici vergi ve yıl sonu beyannamelerine olduğu gibi yansır. Bu nedenle muhasebe hizmetinde asıl önemli olan, belge akışının her ay düzenli ve kontrollü işlemesidir.",
          "Bu düzeni kurmak için önce işletmenizin belge trafiğini (satış, alış, banka, kasa, personel) birlikte tanımlıyoruz; hangi belgenin ne zaman büroya ulaşacağını netleştiriyoruz. Sonrası, düzenin bozulmadan sürdürülmesidir.",
        ],
      },
      {
        heading: "Mali müşavir değişikliği sırasında kayıtlar ne olur?",
        body: [
          "Mevcut mali müşavirinizden ayrılıp bize geçmek istiyorsanız, devir sürecinde defter ve belgelerin eksiksiz teslim alınması ve mevcut kayıtların gözden geçirilmesi gerekir. Bu aşamada TMS ve vergi mevzuatı açısından kontrol yapılır; tespit edilen konular size açıkça aktarılır.",
          "Devir zamanlaması işletmeden işletmeye değişir. İlk görüşmede mevcut durumunuzu dinleyip en az aksama yaratacak takvimi birlikte belirleriz.",
        ],
      },
      {
        heading: "Ön muhasebe ile mali müşavirlik arasındaki sınır nerede?",
        body: [
          "Günlük fatura kesme, tahsilat ve ödeme takibi gibi işler işletmenin kendi ön muhasebesinde kalır; bu kayıtların mevzuata uygun biçimde resmî defterlere işlenmesi, mali tabloların ve beyannamelerin hazırlanması bizim tarafımızdadır.",
          "İhtiyaç duyan işletmelerde ön muhasebe personeline eğitim veriyor ve sonrasında kayıtlarını düzenli olarak kontrol ediyoruz; böylece iki taraf arasında bilgi kaybı olmaz.",
        ],
      },
    ],
    checkpoints: [
      "Belgeler büroya her ay belirli bir düzende ulaşıyor mu?",
      "Bilanço ve gelir tablosunu düzenli olarak görüyor musunuz?",
      "Kasa ve banka kayıtları fiilî durumla örtüşüyor mu?",
      "Ön muhasebe programınız ile resmî kayıtlar birbiriyle uyumlu mu?",
    ],
    firstContact: [
      "İşletmenizin türü (şahıs işletmesi, limited, anonim vb.) ve faaliyet alanı",
      "Şu anda muhasebenizin kim tarafından ve nasıl tutulduğu",
      "Aylık yaklaşık belge hacmi ve çalışan sayısı",
    ],
    faq: [
      {
        q: "Muhasebe hizmetine başlamak için hangi belgeler gerekir?",
        a: "Başlangıçta işletmenizin vergi levhası, imza sirküleri, ticaret sicil bilgileri ve varsa mevcut dönem defter/beyanname kayıtları yeterlidir. Tam listeyi ilk görüşmede durumunuza göre paylaşırız.",
      },
      {
        q: "Muhasebe yazılımı seçiminde yardımcı oluyor musunuz?",
        a: "Evet. Küçük ve orta ölçekli işletmeler için muhasebe yazılımının seçimi ve muhasebe sistemi altyapısının kurulması hizmet kapsamımızdadır.",
      },
      {
        q: "Mevcut kayıtlarımın doğru olup olmadığını kontrol edebilir misiniz?",
        a: "Evet. Yapılmış muhasebe kayıtlarının TMS'ye ve vergi mevzuatına uygunluğunun kontrolü ayrı bir hizmet olarak da sunulmaktadır.",
      },
    ],
    related: ["vergi-ve-beyannameler", "personel-ve-sgk", "mali-danismanlik"],
    topicValue: "muhasebe",
  },
  {
    slug: "vergi-ve-beyannameler",
    name: "Vergi ve Beyannameler",
    title: "Vergi ve Beyanname İşlemleri",
    metaDescription:
      "KDV, muhtasar, geçici vergi, yıllık gelir ve kurumlar vergisi beyannamelerinin hazırlanması, kontrolü ve tahakkuku. Ankara'da 1995'ten beri.",
    icon: "declaration",
    takeaway:
      "KDV, muhtasar, geçici vergi ile yıllık gelir ve kurumlar vergisi beyannameleri hazırlanır, kontrol edilir ve tahakkuk fişi size iletilir.",
    intent: "Vergi ve beyannameler konusunda düzenli desteğe ihtiyacım var",
    intro: [
      "Bir işletmenin yıl içinde verdiği beyannameler birbirine bağlıdır: aylık KDV ve muhtasar, üçer aylık geçici vergi ve yıl sonunda gelir veya kurumlar vergisi. Birinde yapılan hata diğerine taşınır.",
      "Bu beyannamelerin hazırlanması, verilmeden önce kontrol edilmesi ve tahakkuk ettirilmesi Güçlü Mali Müşavirlik'in temel hizmet alanıdır. Tahakkuk fişleri size iletilir; ödeme takvimini bilerek planlama yaparsınız.",
    ],
    scope: [
      "KDV beyannamelerinin hazırlanması, kontrolü ve tahakkuku",
      "Aylık ve üçer aylık muhtasar beyannamelerin hazırlanması",
      "Geçici vergi beyannamelerinin hazırlanması ve tahakkuku",
      "Yıllık gelir vergisi ve kurumlar vergisi beyannamelerinin hazırlanması",
      "Tahakkuk fişlerinin mükellefe sunulması",
      "Vergi mevzuatı konusunda danışmanlık",
    ],
    audience: [
      "Beyanname takvimini kendi başına takip etmek istemeyen işletme sahipleri",
      "Vergi mevzuatındaki değişikliklerin kendi işletmesine etkisini anlamak isteyenler",
      "Beyannamelerin verilmeden önce ikinci bir gözle kontrol edilmesini isteyen işletmeler",
    ],
    sections: [
      {
        heading: "Beyanname takvimi neden tek başına yeterli değildir?",
        body: [
          "Beyanname tarihlerini bilmek işin küçük kısmıdır. Asıl iş, beyannameye giren rakamların defter kayıtlarıyla tutarlı olması ve mevzuattaki değişikliklerin doğru uygulanmasıdır. Bu nedenle beyanname hizmetimiz muhasebe kayıtlarıyla birlikte yürür.",
        ],
      },
      {
        heading: "Vergi danışmanlığı kapsamında ne konuşulur?",
        body: [
          "İşletmenizin yaptığı işlemlerin vergisel sonuçlarını (örneğin yeni bir faaliyet alanı, yatırım ya da ortaklık yapısındaki değişiklik) önceden değerlendirmek istediğinizde vergi mevzuatı çerçevesinde görüşümüzü paylaşırız. Böylece kararlar verildikten sonra değil, verilmeden önce vergisel etkileri görülmüş olur.",
        ],
      },
    ],
    checkpoints: [
      "Beyannameler verilmeden önce size özet bilgi veriliyor mu?",
      "Tahakkuk fişlerini düzenli olarak görüyor musunuz?",
      "Geçici vergi dönemleri ile yıl sonu beyannamesi birbiriyle tutarlı mı?",
      "Mevzuat değişikliklerinin işletmenize etkisi size aktarılıyor mu?",
    ],
    firstContact: [
      "Mükellefiyet türünüz (gelir vergisi / kurumlar vergisi) ve KDV dönemleriniz",
      "Beyannamelerinizin şu anda kim tarafından verildiği",
      "Varsa yaklaşan bir beyanname dönemi ya da açık bir soru",
    ],
    faq: [
      {
        q: "Beyannamelerimi kendim veriyorum, yalnızca kontrol hizmeti alabilir miyim?",
        a: "Beyannamelerin hazırlanması ve verilmesi muhasebe kayıtlarıyla birlikte yürütülen bir süreçtir. Yalnızca kontrol talebi için durumunuzu ilk görüşmede birlikte değerlendirelim.",
      },
      {
        q: "Vergi ödemelerini sizin üzerinizden mi yapıyoruz?",
        a: "Hayır. Tahakkuk fişleri size iletilir; ödemeler işletmeniz tarafından yapılır.",
      },
    ],
    related: ["muhasebe", "mali-danismanlik", "resmi-kurum-islemleri"],
    topicValue: "vergi",
  },
  {
    slug: "personel-ve-sgk",
    name: "Personel ve SGK",
    title: "Personel, Bordro ve SGK İşlemleri",
    metaDescription:
      "Ücret bordroları, aylık prim ve hizmet belgeleri, işe giriş ve işten ayrılış işlemleri, kıdem ve ihbar tazminatı hesaplamaları. Ankara'da 1995'ten beri.",
    icon: "people",
    takeaway:
      "Bordrolar, SGK bildirimleri, işe giriş ve işten ayrılış işlemleri tek elden takip edilir; kıdem ve ihbar hesaplamaları hazırlanır.",
    intent: "Personel çalıştırıyorum; bordro ve SGK işlemlerim var",
    intro: [
      "İlk personeli işe aldığınız andan itibaren işletmeniz için ayrı bir yükümlülük takvimi başlar: işe giriş bildirimi, aylık bordro, prim ve hizmet belgeleri, izinler ve işten ayrılışta tazminat hesapları.",
      "Güçlü Mali Müşavirlik bu süreci muhasebe kayıtlarıyla birlikte yürütür. Bordrolar ve hesap pusulaları hazırlanır, SGK bildirimleri tahakkuk ettirilir; işten ayrılışlarda kıdem ve ihbar tazminatları hesaplanır ve gerekli belgeler düzenlenir.",
    ],
    scope: [
      "Personel ücret bordrolarının ve hesap pusulalarının hazırlanması, imzalanmak üzere işverene sunulması",
      "Aylık prim ve hizmet belgelerinin tahakkuk ettirilerek işletmeye iletilmesi",
      "İşe giren personelin işe giriş işlemlerinin yapılması",
      "İşten ayrılan personelin kıdem ve ihbar tazminatlarının hesaplanması ve işten ayrılış belgelerinin hazırlanması",
      "SGK ve iş mevzuatı konusunda danışmanlık",
      "Emeklilik işlemleri hakkında bilgilendirme ve destek",
    ],
    audience: [
      "İlk kez personel çalıştırmaya başlayan işletmeler",
      "Çalışan sayısı arttıkça bordro ve SGK takibini tek elden yürütmek isteyen işverenler",
      "İşten ayrılış ve tazminat hesaplarında hata yapmak istemeyen işletmeler",
    ],
    sections: [
      {
        heading: "Bordro hazırlamak neden yalnızca maaş hesaplamak değildir?",
        body: [
          "Bordro; brüt-net hesabı, SGK primleri, gelir vergisi kesintisi, ek ödemeler ve izin kayıtlarının bir araya geldiği belgedir. Aynı rakamlar aynı ay içinde SGK bildirimine ve muhtasar beyannameye de yansır. Bu belgelerin birbiriyle tutarlı olması, hem çalışan hem işveren açısından ileride sorun yaşanmamasının temelidir.",
        ],
      },
      {
        heading: "İşten ayrılış sürecinde neye dikkat edilir?",
        body: [
          "Ayrılış nedeni, çalışma süresi ve ücret bilgileri kıdem ve ihbar tazminatı hesabını doğrudan etkiler. Hesaplamalar ve ayrılışla ilgili belgeler tarafımızca hazırlanır; işverenin imzalayıp çalışana sunması için size iletilir.",
        ],
      },
    ],
    checkpoints: [
      "Her yeni çalışan için işe giriş bildirimi süresinde yapılıyor mu?",
      "Bordrolar ve hesap pusulaları çalışanlara imzalatılıyor mu?",
      "Yıllık izin kayıtları düzenli tutuluyor mu?",
      "İşten ayrılışlarda tazminat hesabı belgeye dayalı olarak yapılıyor mu?",
    ],
    firstContact: [
      "Çalışan sayınız ve ücret yapınız (sabit maaş, prim, mesai vb.)",
      "SGK işyeri dosyanızın açık olup olmadığı",
      "Varsa yakın zamanda planlanan işe alım veya ayrılışlar",
    ],
    faq: [
      {
        q: "Tek bir çalışanım var; yine de bu hizmeti almam gerekir mi?",
        a: "Tek çalışan için de işe giriş, aylık bildirim ve bordro yükümlülükleri aynıdır. Çalışan sayısı hizmetin kapsamını değil, iş yükünü değiştirir.",
      },
      {
        q: "Emeklilik başvurusu konusunda yardımcı oluyor musunuz?",
        a: "Emeklilik işlemleri konusunda bilgi vermek ve yardımcı olmak hizmet kapsamımızdadır. Durumunuzu ilk görüşmede birlikte değerlendiririz.",
      },
    ],
    related: ["muhasebe", "vergi-ve-beyannameler", "mali-danismanlik"],
    topicValue: "personel-sgk",
  },
  {
    slug: "sirket-kurulus-ve-kapanis",
    name: "Şirket Kuruluş ve Kapanış",
    title: "Şirket Kuruluş, Şube ve Kapanış İşlemleri",
    metaDescription:
      "Ana sözleşme hazırlığı, Ticaret Odası, vergi dairesi ve SGK başvuruları, mükellefiyet tesisi; şube, depo ve irtibat bürosu açılış-kapanış işlemleri. Ankara.",
    icon: "building",
    takeaway:
      "Ana sözleşmeden Ticaret Odası, vergi dairesi ve SGK başvurularına kadar kuruluş adımları tek elden yürütülür; mükellefiyet tesis edilir.",
    intent: "Yeni bir şirket kuruyorum",
    intro: [
      "Şirket kurmak; tür seçimi, ana sözleşme, ticaret sicil tescili, vergi dairesi ve SGK kayıtları gibi birbirini izleyen resmî adımlardan oluşur. Sıralama ve belgeler doğru olduğunda süreç öngörülebilir ilerler.",
      "Güçlü Mali Müşavirlik'te kuruluş adımları bir bütün olarak ele alınır: ana sözleşme hazırlanır, ilgili kurumlara başvurular yapılır, işlemler sonuçlandırılır ve mükellefiyet tesis edilir. Kuruluştan sonra muhasebe, beyanname ve personel süreçleri aynı büroda devam edebilir.",
    ],
    scope: [
      "Her türlü şirket ana sözleşmesinin hazırlanması",
      "Ticaret Odası, vergi dairesi, SGK ve diğer ilgili resmî makamlara başvuruların yapılması",
      "İşlemlerin sonuçlandırılması ve mükellefiyet tesisinin gerçekleştirilmesi",
      "Gerçek ve tüzel kişilerin şube, depo ve irtibat bürosu gibi işyerlerinin açılış ve kapanış işlemleri",
      "Kapanış ve tasfiye sürecinde resmî kurum işlemlerinin takibi",
    ],
    audience: [
      "İlk kez şirket kuran girişimciler",
      "Şahıs işletmesinden şirkete geçmeyi değerlendirenler",
      "Ankara'da şube, depo veya irtibat bürosu açacak işletmeler",
      "Faaliyetine son verip kapanış sürecini doğru tamamlamak isteyen işletmeler",
    ],
    sections: [
      {
        heading: "Şahıs işletmesi mi, limited şirket mi?",
        body: [
          "Bu sorunun tek bir doğru cevabı yoktur; faaliyet alanı, ortak sayısı, beklenen ciro, sorumluluk tercihi ve vergisel etkiler birlikte değerlendirilir. İlk görüşmede bu başlıkları sizinle konuşur, seçeneklerin pratik sonuçlarını açıklarız. Karar sizindir; biz seçilen türe göre kuruluş adımlarını yürütürüz.",
        ],
      },
      {
        heading: "Kuruluş süreci hangi sırayla ilerler?",
        body: [
          "Genel akış şöyledir: tür ve unvan belirlenir, ana sözleşme hazırlanır, ticaret sicil tescili yapılır, vergi dairesi mükellefiyeti açılır, personel çalıştırılacaksa SGK işyeri dosyası oluşturulur. Her adımda hangi belgenin gerektiğini önceden bildiririz; böylece kurumlara gidiş geliş en aza iner.",
        ],
      },
      {
        heading: "Kapanış neden kuruluş kadar dikkat ister?",
        body: [
          "Faaliyetini sonlandıran bir işletmenin vergi, SGK ve ticaret sicil kayıtlarının usulüne uygun kapatılması gerekir. Eksik bırakılan bir kayıt, işletme kapandıktan sonra da yükümlülük doğurabilir. Kapanış ve tasfiye adımlarını ilgili kurumlarda takip ederiz.",
        ],
      },
    ],
    checkpoints: [
      "Şirket türü, faaliyet alanınıza ve ortaklık yapınıza göre mi seçildi?",
      "Ana sözleşmede faaliyet konusu ileride yapmayı planladığınız işleri kapsıyor mu?",
      "Vergi dairesi ve SGK kayıtları kuruluşla aynı dönemde tamamlandı mı?",
      "Kapanan bir işletmenizin tüm kurum kayıtları kapatıldı mı?",
    ],
    firstContact: [
      "Planladığınız faaliyet alanı ve ortak sayısı",
      "Düşündüğünüz şirket türü (kararsızsanız birlikte değerlendiririz)",
      "Personel çalıştırmayı planlayıp planlamadığınız",
    ],
    faq: [
      {
        q: "Kuruluş için bizzat kurumlara gitmem gerekiyor mu?",
        a: "Başvuruların büyük kısmı tarafımızca yürütülür. İmza gerektiren aşamaları (örneğin noter veya ticaret sicil işlemleri) önceden size bildiririz.",
      },
      {
        q: "Şirket kurulduktan sonra muhasebe için ayrı bir yere mi gitmeliyim?",
        a: "Hayır. Kuruluş sonrası muhasebe, beyanname, personel ve SGK süreçleri aynı büroda devam edebilir; işletmenizi tanıyan kişilerle çalışmaya devam edersiniz.",
      },
    ],
    related: ["muhasebe", "resmi-kurum-islemleri", "personel-ve-sgk"],
    topicValue: "sirket-kurulus",
  },
  {
    slug: "resmi-kurum-islemleri",
    name: "Resmî Kurum İşlemleri",
    title: "Resmî Kurum İşlemleri ve Takibi",
    metaDescription:
      "Vergi dairesi, SGK, Ticaret Odası ve diğer resmî makamlardaki başvuru, değişiklik ve bildirim işlemlerinin işletmeniz adına takibi. Ankara'da 1995'ten beri.",
    icon: "stamp",
    takeaway:
      "Vergi dairesi, SGK ve Ticaret Odası'ndaki başvuru, değişiklik ve bildirim işlemleri işletmeniz adına yürütülür ve sonuçlandırılır.",
    intent: "Resmî kurumlardaki işlemlerin takibini bir uzmana bırakmak istiyorum",
    intro: [
      "Bir işletmenin hayatı boyunca resmî kurumlarla işi bitmez: adres veya unvan değişikliği, faaliyet konusu güncellemesi, SGK işyeri bildirimleri, ticaret sicil tescilleri ve benzeri başvurular düzenli olarak gündeme gelir.",
      "Bu işlemleri işletmeniz adına yürütüyor ve sonuçlanana kadar takip ediyoruz. Amaç, işletme sahibinin kurumlar arasında zaman kaybetmek yerine kendi işine odaklanabilmesidir.",
    ],
    scope: [
      "Vergi dairesi işlemlerinin (mükellefiyet, değişiklik, bildirim) yapılması ve takibi",
      "SGK nezdindeki işyeri işlemlerinin yürütülmesi",
      "Ticaret Odası ve ticaret sicil işlemlerinin yapılması",
      "Diğer ilgili resmî makamlardaki başvuruların yürütülmesi ve sonuçlandırılması",
      "Şube, depo ve irtibat bürosu açılış-kapanış bildirimleri",
    ],
    audience: [
      "Kurum işlemlerini kendi başına takip edecek zamanı olmayan işletme sahipleri",
      "Adres, unvan, ortak veya faaliyet konusu değişikliği yapacak şirketler",
      "Birden fazla işyeri veya şubesi olan işletmeler",
    ],
    sections: [
      {
        heading: "Hangi durumlar resmî kurumlara bildirim gerektirir?",
        body: [
          "İşyeri adresi değişiklikleri, unvan ve ortaklık yapısı değişiklikleri, yeni bir faaliyet alanına başlama, şube açma veya kapatma gibi olaylar ilgili kurumlara belirli süreler içinde bildirilir. Hangi olayın hangi kuruma ne zaman bildirileceğini takip etmek bizim işimizdir; sizden yalnızca değişikliği bize zamanında haber vermeniz beklenir.",
        ],
      },
    ],
    checkpoints: [
      "İşyeri adresiniz vergi dairesi ve SGK kayıtlarında güncel mi?",
      "Faaliyet konunuz ana sözleşme ve vergi kayıtlarıyla uyumlu mu?",
      "Şube ve depolarınız için ayrı bildirimler yapıldı mı?",
    ],
    firstContact: [
      "Yapılması gereken işlemin konusu (değişiklik, başvuru, bildirim)",
      "İlgili kurum ve varsa bir süre sınırı",
    ],
    faq: [
      {
        q: "Yalnızca tek bir işlem için de başvurabilir miyim?",
        a: "Evet. Tek bir başvuru veya değişiklik işlemi için de görüşme talep edebilirsiniz; kapsamı ilk görüşmede netleştiririz.",
      },
    ],
    related: ["sirket-kurulus-ve-kapanis", "personel-ve-sgk", "muhasebe"],
    topicValue: "resmi-kurum",
  },
  {
    slug: "mali-danismanlik",
    name: "Mali ve Mevzuat Danışmanlığı",
    title: "Mali ve Mevzuat Danışmanlığı",
    metaDescription:
      "Vergi, SGK ve iş mevzuatı konusunda genel danışmanlık, olası risklere karşı erken uyarı ve ön muhasebe personeli eğitimi. Ankara'da 1995'ten beri.",
    icon: "compass",
    takeaway:
      "Vergi, SGK ve iş mevzuatındaki gelişmeler işletmenize etkisiyle birlikte aktarılır; olası riskler erken aşamada bildirilir.",
    intent: "Mali konularda düzenli danışabileceğim bir uzmana ihtiyacım var",
    intro: [
      "Mevzuat sık değişir ve her değişiklik her işletmeyi aynı biçimde etkilemez. İşletme sahibinin ihtiyacı, genel haberler değil; kendi işletmesini ilgilendiren değişikliklerin ne anlama geldiğini bilmektir.",
      "Güçlü Mali Müşavirlik'te danışmanlık, muhasebe ve beyanname hizmetlerinin doğal bir parçasıdır: SGK, iş ve vergi mevzuatı konusunda görüş verilir, işletmenin zaman içinde karşılaşabileceği olası riskler erken aşamada bildirilir ve ön muhasebe ekibinizin eğitimiyle iç düzeniniz güçlendirilir.",
    ],
    scope: [
      "SGK, iş, vergi ve ilgili diğer mevzuat konusunda genel danışmanlık",
      "İşletmenin zaman içinde karşılaşabileceği olası risklere karşı erken uyarı",
      "Emeklilik işlemleri hakkında bilgilendirme ve destek",
      "Ön muhasebe personelinin eğitilmesi ve eğitim sonrası kontrol",
      "Muhasebe uygulamaları konusunda danışmanlık",
    ],
    audience: [
      "Karar almadan önce mali ve vergisel etkileri öğrenmek isteyen işletme sahipleri",
      "Mevzuat değişikliklerinin kendi işletmesine etkisini düzenli olarak öğrenmek isteyenler",
      "Ön muhasebe ekibini güçlendirmek isteyen KOBİ'ler",
    ],
    sections: [
      {
        heading: "“Erken uyarı” pratikte ne demek?",
        body: [
          "Muhasebe kayıtları ve beyannameler düzenli takip edildiğinde, ileride sorun doğurabilecek konular (örneğin belge düzeninde bir eksiklik, personel işlemlerinde bir uyumsuzluk veya mevzuat değişikliğinin işletmenize etkisi) erken görülür. Bu tespitleri beklemeden size iletir, gerekiyorsa düzeltici adımı birlikte planlarız.",
        ],
      },
    ],
    checkpoints: [
      "Önemli bir karar öncesinde mali etkisini birine danışabiliyor musunuz?",
      "Mevzuat değişiklikleri size işletmenize etkisiyle birlikte aktarılıyor mu?",
      "Ön muhasebe ekibiniz hangi belgenin nasıl işleneceğini biliyor mu?",
    ],
    firstContact: [
      "Danışmak istediğiniz konu başlığı",
      "Konunun bir karar sürecine veya süreye bağlı olup olmadığı",
    ],
    faq: [
      {
        q: "Muhasebemi başka bir büro tutuyor; yalnızca danışmanlık alabilir miyim?",
        a: "Danışmanlık talebinizi ilk görüşmede kapsamıyla birlikte değerlendiririz. Konunun niteliğine göre nasıl ilerlenebileceğini açıkça söyleriz.",
      },
    ],
    related: ["muhasebe", "vergi-ve-beyannameler", "personel-ve-sgk"],
    topicValue: "danismanlik",
  },
];

export const serviceSlugs = services.map((s) => s.slug);

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function serviceHref(slug: ServiceSlug) {
  return `/hizmetler/${slug}`;
}

/** Topic options for the consultation form – kept in sync with services. */
export const topicOptions = [
  ...services.map((s) => ({ value: s.topicValue, label: s.name })),
  { value: "diger", label: "Diğer / emin değilim" },
];
