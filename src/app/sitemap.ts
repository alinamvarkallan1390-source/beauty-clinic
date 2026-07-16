import type { MetadataRoute } from "next";
import { getArticles, getServices } from "@/lib/db";
import { absoluteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, articles] = await Promise.all([
    getServices(),
    getArticles(),
  ]);

  const staticPages = [
    "",
    "/about",
    "/services",
    "/gallery",
    "/blog",
    "/appointment",
    "/contact",
  ].map((path) => ({
    url: absoluteUrl(path || "/"),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const servicePages = services.map((s) => ({
    url: absoluteUrl(`/services/${s.slug}`),
    lastModified: new Date(s.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const articlePages = articles
    .filter((a) => a.published)
    .map((a) => ({
      url: absoluteUrl(`/blog/${a.slug}`),
      lastModified: new Date(a.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [...staticPages, ...servicePages, ...articlePages];
}
