import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

/**
 * Eine Regel für alle, KI-Crawler eingeschlossen (GPTBot, OAI-SearchBot, ClaudeBot,
 * PerplexityBot, Google-Extended …): GentleBook soll in KI-Antworten vorkommen.
 * Wer einzelne Bots ausschließen will, ergänzt eine Regel mit deren userAgent.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
