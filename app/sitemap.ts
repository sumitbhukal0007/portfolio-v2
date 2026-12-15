import type { MetadataRoute } from "next"
import { siteMetadata } from "@/data/portfolio"

// The portfolio is a single page. Add project detail routes here when they exist.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteMetadata.url, changeFrequency: "monthly", priority: 1 }]
}
