import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/data/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BUSINESS_INFO.websiteUrl}/sitemap.xml`,
  };
}
