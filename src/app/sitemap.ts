import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/data/business";

const LAST_MODIFIED = "2026-12-18";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BUSINESS_INFO.websiteUrl}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BUSINESS_INFO.websiteUrl}/bridal-mehndi-mathura`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BUSINESS_INFO.websiteUrl}/engagement-mehndi-mathura`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BUSINESS_INFO.websiteUrl}/customized-mehndi-mathura`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BUSINESS_INFO.websiteUrl}/gallery`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BUSINESS_INFO.websiteUrl}/contact`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BUSINESS_INFO.websiteUrl}/faq`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
