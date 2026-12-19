import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const isNetlifyPreview = process.env.NETLIFY === "true" && process.env.CONTEXT !== "production";

  return {
    rules: [
      {
        userAgent: "*",
        allow: isNetlifyPreview ? undefined : "/",
        disallow: isNetlifyPreview ? "/" : ["/api/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
