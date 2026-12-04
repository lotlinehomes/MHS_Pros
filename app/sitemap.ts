import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  return [
    { url: `${url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${url}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
