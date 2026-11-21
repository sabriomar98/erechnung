import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

// Crawling is always allowed. Keeping pages out of the index is done with `noindex`
// (meta + X-Robots-Tag, see ALLOW_INDEXING): a robots.txt Disallow would stop Google from
// ever reading that noindex, leaving URLs "indexed though blocked by robots.txt".
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
