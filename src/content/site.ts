/**
 * Single source of truth for business facts (NAP, practitioner, URLs).
 *
 * RULE: Only verified facts live here. Anything the owner still needs to
 * confirm is in `pendingFacts` and is NOT rendered on the site until it is
 * moved into the verified section. See CONTENT_REVIEW.md.
 */

export const FOUNDED_YEAR = 1995;

export const siteConfig = {
  name: "Güçlü Mali Müşavirlik",
  legalName: "Güçlü Mali Müşavirlik",
  shortName: "Güçlü",
  tagline: "1995'ten beri Ankara'da mali müşavirlik",
  description:
    "Güçlü Mali Müşavirlik, SMMM Selma Çetin yönetiminde 1995'ten beri Ankara'da muhasebe, vergi ve beyanname, personel ve SGK, şirket kuruluş ve resmî kurum işlemleri alanlarında hizmet veren bir mali müşavirlik bürosudur.",
  /** Canonical origin, no trailing slash. Override with NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.guclumalimusavirlik.com").replace(/\/$/, ""),
  locale: "tr_TR",
  language: "tr",

  practitioner: {
    name: "Selma Çetin",
    displayName: "SMMM Selma ÇETİN",
    title: "Serbest Muhasebeci Mali Müşavir",
    titleAbbr: "SMMM",
    /** Authentic photo – Selma Çetin speaking at a professional event. */
    photo: {
      src: "/images/selma-cetin.jpg",
      alt: "SMMM Selma Çetin bir mesleki toplantıda kürsüde konuşurken",
      width: 1200,
      height: 1500,
    },
  },

  team: {
    /** Authentic office/team photo. Names deliberately not published until verified. */
    photo: {
      src: "/images/ekip.jpg",
      alt: "Güçlü Mali Müşavirlik ekibi büro ortamında",
      width: 1200,
      height: 1600,
    },
  },

  contact: {
    phoneDisplay: "0 312 229 01 98",
    /** E.164 for tel: links and structured data */
    phoneE164: "+903122290198",
    faxDisplay: "0 312 230 75 28",
    faxE164: "+903122307528",
    emailPrimary: "info@guclumalimusavirlik.com",
    emailPractitioner: "cetinselma@guclumalimusavirlik.com",
  },

  address: {
    street: "Toros Sokak No: 25B / 17",
    neighbourhood: "Sıhhiye",
    district: "Çankaya",
    city: "Ankara",
    country: "TR",
    countryName: "Türkiye",
    /** Verified spelling on the old site was “Sıhhıye”; the standard spelling is “Sıhhiye”. */
    lines: ["Toros Sokak No: 25B / 17", "Sıhhiye, Çankaya / Ankara"],
    /** Directions link – no map embed is loaded on the page (privacy + performance). */
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Toros Sokak 25B/17, Sıhhiye, Çankaya, Ankara"),
  },

  serviceArea: {
    primary: "Ankara",
    /** Remote / Türkiye-wide service is NOT confirmed. See CONTENT_REVIEW.md. */
  },
} as const;

/**
 * Facts that would strengthen the site but MUST be confirmed by the owner
 * before they are shown. Keep `null` until verified; components only render
 * them when non-null.
 */
export const pendingFacts = {
  /** e.g. "Ankara SMMM Odası" + oda sicil no */
  chamberName: null as string | null,
  chamberRegistrationNo: null as string | null,
  /** e.g. "Pazartesi–Cuma 09.00–18.00" */
  businessHours: null as string | null,
  /** Vergi dairesi / vergi no for legal footer if required */
  taxOffice: null as string | null,
  /** Verified, professionally usable social profiles. Empty = show nothing. */
  socialProfiles: [] as { label: string; url: string }[],
  /** Confirmed team members. Empty = no names shown. */
  teamMembers: [] as { name: string; role: string }[],
  /** Whether remote/Türkiye-wide engagement is offered. null = not confirmed. */
  servesOutsideAnkara: null as boolean | null,
  /** Whether the initial consultation is free of charge. null = don't claim anything. */
  initialConsultationFree: null as boolean | null,
} as const;

export const nav = {
  primary: [
    { label: "Hizmetler", href: "/hizmetler" },
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "Sık Sorulanlar", href: "/sss" },
    { label: "Rehber", href: "/rehber" },
    { label: "İletişim", href: "/iletisim" },
  ],
  legal: [
    { label: "KVKK Aydınlatma Metni", href: "/kvkk-aydinlatma-metni" },
    { label: "Gizlilik ve Çerez Politikası", href: "/gizlilik-ve-cerez-politikasi" },
  ],
} as const;

/** Primary conversion action used consistently across the site. */
export const cta = {
  primaryLabel: "Ön Görüşme Talep Edin",
  primaryHref: "/iletisim",
  secondaryLabel: "Hangi konuda destek veriyoruz?",
  secondaryHref: "/hizmetler",
  formSubmitLabel: "Görüşme Talebimi Gönder",
} as const;
