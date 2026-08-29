import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

/**
 * Crawler policy (documented in README → "Robots & AI crawler policy").
 *
 * ALLOWED  – search/indexing and user-directed retrieval crawlers, so the
 *            office is discoverable in classic and generative search:
 *            Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot,
 *            Claude-User, PerplexityBot, DuckDuckBot, Applebot …
 * DISALLOWED – bulk *training* crawlers. Wanting search visibility is not the
 *            same as opting into model training: GPTBot, ClaudeBot, CCBot,
 *            Google-Extended, Applebot-Extended, Bytespider, anthropic-ai,
 *            cohere-ai, Amazonbot, meta-externalagent, Omgilibot, Diffbot.
 *
 * Owner can flip any of these lines; robots.txt is advisory for well-behaved
 * bots only. Verify current user-agent names against each vendor's docs
 * before launch – they change.
 */
const TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "cohere-ai",
  "Amazonbot",
  "meta-externalagent",
  "Omgilibot",
  "Diffbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/_next/"] },
      ...TRAINING_BOTS.map((ua) => ({ userAgent: ua, disallow: "/" })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
