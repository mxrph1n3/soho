import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/metadata";
import { pageSeo } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl(pageSeo.home.path),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
