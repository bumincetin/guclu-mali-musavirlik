import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

interface PageMetaInput {
  title: string;
  description: string;
  /** Path starting with "/" – used for the canonical URL */
  path: string;
  /** Keep out of the index (legal drafts, thank-you states, etc.) */
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

/**
 * Builds a complete, consistent Metadata object for an indexable page.
 * Canonical URLs are always absolute and trailing-slash free.
 */
export function pageMetadata(input: PageMetaInput): Metadata {
  const url = `${siteConfig.url}${input.path === "/" ? "" : input.path}`;
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url },
    robots: input.noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      type: input.type ?? "website",
      url,
      title: input.title,
      description: input.description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: input.authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
    },
  };
}

/* ---------------------------------------------------------------------
   JSON-LD builders. Every value here must also be visible on the page.
---------------------------------------------------------------------- */

type JsonLd = Record<string, unknown>;

const ORG_ID = `${siteConfig.url}/#organization`;
const PERSON_ID = `${siteConfig.url}/#selma-cetin`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

export function organizationJsonLd(): JsonLd {
  return {
    "@type": ["ProfessionalService", "AccountingService"],
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    telephone: siteConfig.contact.phoneE164,
    faxNumber: siteConfig.contact.faxE164,
    email: siteConfig.contact.emailPrimary,
    foundingDate: "1995",
    founder: { "@id": PERSON_ID },
    employee: { "@id": PERSON_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.district,
      addressRegion: siteConfig.address.city,
      addressCountry: siteConfig.address.country,
    },
    areaServed: { "@type": "City", name: "Ankara" },
    knowsLanguage: "tr",
    image: `${siteConfig.url}${siteConfig.practitioner.photo.src}`,
  };
}

export function personJsonLd(): JsonLd {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.practitioner.name,
    jobTitle: siteConfig.practitioner.title,
    honorificPrefix: siteConfig.practitioner.titleAbbr,
    worksFor: { "@id": ORG_ID },
    email: siteConfig.contact.emailPractitioner,
    image: `${siteConfig.url}${siteConfig.practitioner.photo.src}`,
    url: `${siteConfig.url}/hakkimizda`,
  };
}

export function webSiteJsonLd(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: "tr",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageJsonLd(input: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "FAQPage" | "CollectionPage";
}): JsonLd {
  const url = `${siteConfig.url}${input.path === "/" ? "" : input.path}`;
  return {
    "@type": input.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: "tr",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteConfig.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function serviceJsonLd(input: { name: string; description: string; path: string }): JsonLd {
  return {
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: `${siteConfig.url}${input.path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "City", name: "Ankara" },
    serviceType: input.name,
  };
}

export function faqJsonLd(items: { q: string; a: string }[]): JsonLd {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

export function articleJsonLd(input: {
  path: string;
  headline: string;
  description: string;
  publishedAt: string;
  reviewedAt: string;
}): JsonLd {
  return {
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    inLanguage: "tr",
    datePublished: input.publishedAt,
    dateModified: input.reviewedAt,
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: `${siteConfig.url}${input.path}`,
  };
}

/** Wraps several nodes in one @graph document. */
export function graph(...nodes: JsonLd[]): JsonLd {
  return { "@context": "https://schema.org", "@graph": nodes };
}
