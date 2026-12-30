import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site-url";

// /studio is not blocked here because it already has a "noindex" tag, which
// search engines can only read if they are allowed to open the page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
