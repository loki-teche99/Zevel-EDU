import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "", priority: 1, freq: "weekly" as const },
    { path: "/platform", priority: 0.9, freq: "weekly" as const },
    { path: "/solutions", priority: 0.8, freq: "monthly" as const },
    { path: "/security", priority: 0.8, freq: "monthly" as const },
    { path: "/about", priority: 0.6, freq: "yearly" as const },
    { path: "/faq", priority: 0.7, freq: "monthly" as const },
    { path: "/contact", priority: 0.9, freq: "weekly" as const },
  ];

  return pages.map((p) => ({
    url: `${SITE.url}${p.path}`,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
