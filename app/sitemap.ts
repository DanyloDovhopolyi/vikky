import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/socialLinks";

// No `lastModified`/`changeFrequency`: stamping every URL with "now" on each
// build tells crawlers nothing true, and Google ignores both hints anyway.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/course`, priority: 0.9 },
    { url: `${SITE_URL}/prices`, priority: 0.9 },
    { url: `${SITE_URL}/sizes`, priority: 0.6 },
    { url: `${SITE_URL}/delivery`, priority: 0.6 },
  ];
}
