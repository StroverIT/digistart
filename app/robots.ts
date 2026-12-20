import type { MetadataRoute } from "next";
import { SITE_METADATA_BASE } from "@/lib/seo/open-graph";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/api/",
        "/cart",
        "/checkout",
        "/marketing",
        "/onboarding",
        // /preview/* is NOT disallowed on purpose: those pages send
        // `X-Robots-Tag: noindex` (next.config.ts), and Google must be able
        // to crawl them to see it and drop them from the index.
        "/services/online-store/stop-being-techie",
        "/sign-in",
        "/sign-up",
        "/user",
      ],
    },
    sitemap: `${SITE_METADATA_BASE.origin}/sitemap.xml`,
  };
}
