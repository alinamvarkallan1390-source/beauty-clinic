import { NextResponse } from "next/server";
import { getArticles, getServices } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  if (!q) return NextResponse.json({ results: [] });

  const [services, articles] = await Promise.all([
    getServices(),
    getArticles(),
  ]);

  const results = [
    ...services
      .filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q)
      )
      .map((s) => ({
        type: "service" as const,
        title: s.title,
        href: `/services/${s.slug}`,
      })),
    ...articles
      .filter(
        (a) =>
          a.published &&
          (a.title.toLowerCase().includes(q) ||
            a.excerpt.toLowerCase().includes(q))
      )
      .map((a) => ({
        type: "article" as const,
        title: a.title,
        href: `/blog/${a.slug}`,
      })),
  ];

  return NextResponse.json({ results: results.slice(0, 12) });
}
