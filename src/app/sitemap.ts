import type { MetadataRoute } from "next";

import { ROUTES, SITE_CONFIG } from "@/config/site";
import { POLICY_LAST_UPDATED } from "@/content/privacy-policy";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}${ROUTES.privacyPolicy}`,
      lastModified: POLICY_LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
