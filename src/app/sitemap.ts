import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Bump this when the homepage content changes meaningfully.
const LAST_UPDATED = "2026-12-23";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
      images: ["/work/alex-imports.jpg", "/work/bookirides-web.jpg", "/work/tutor-me.jpg"].map((p) => `${SITE.url}${p}`),
    },
  ];
}
