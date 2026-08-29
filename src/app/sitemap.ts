import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { services, serviceHref } from "@/content/services";
import { publishedGuides } from "@/content/guides";

/**
 * Canonical, indexable pages only. Legal pages are included (they are
 * public and useful); drafts and the 404 are not.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const core: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/hizmetler`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/hakkimizda`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/iletisim`, lastModified: now, changeFrequency: "yearly", priority: 0.9 },
    { url: `${base}/sss`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/rehber`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/kvkk-aydinlatma-metni`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/gizlilik-ve-cerez-politikasi`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}${serviceHref(s.slug)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const guideEntries: MetadataRoute.Sitemap = publishedGuides.map((g) => ({
    url: `${base}/rehber/${g.slug}`,
    lastModified: new Date(g.reviewedAt),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...core, ...serviceEntries, ...guideEntries];
}
