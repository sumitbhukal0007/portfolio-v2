import type { MetadataRoute } from "next"
import { siteMetadata } from "@/data/portfolio"

// Search engines and AI search/assistant bots (for example OAI-SearchBot, ChatGPT-User,
// Claude-SearchBot, Claude-User, PerplexityBot) may crawl the site through the "*" rule.
// Crawlers that collect content for AI model training are asked not to (user decision, 2026-12-15).
// robots.txt is a request that well-behaved crawlers follow, not an enforcement mechanism.
const aiTrainingCrawlers = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Bytespider",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiTrainingCrawlers, disallow: "/" },
    ],
    sitemap: `${siteMetadata.url}/sitemap.xml`,
  }
}
