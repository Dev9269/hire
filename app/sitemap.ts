import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-16");
  const routes = [
    { path: "/", priority: 1 },
    { path: "/work/duskwave/", priority: 0.8 },
    { path: "/work/shining-star/", priority: 0.7 },
    { path: "/work/darkforce/", priority: 0.7 },
    { path: "/templates/launch/", priority: 0.5 },
    { path: "/templates/local-business/", priority: 0.5 },
    { path: "/templates/portfolio/", priority: 0.5 },
  ];
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
