import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getSession } from "@/lib/auth";
import { getArticles, saveArticles } from "@/lib/db";
import { articleSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import type { Article } from "@/types";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ articles: await getArticles() });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = articleSchema.safeParse({
    ...body,
    slug: body.slug || slugify(body.title || ""),
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "داده نامعتبر" },
      { status: 400 }
    );
  }

  const articles = await getArticles();
  const now = new Date().toISOString();
  const item: Article = {
    id: randomUUID(),
    ...parsed.data,
    author: session.name,
    views: 0,
    createdAt: now,
    updatedAt: now,
  };
  articles.unshift(item);
  await saveArticles(articles);
  return NextResponse.json({ article: item });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const articles = await getArticles();
  const idx = articles.findIndex((a) => a.id === body.id);
  if (idx < 0) return NextResponse.json({ error: "یافت نشد" }, { status: 404 });
  articles[idx] = {
    ...articles[idx],
    ...body,
    updatedAt: new Date().toISOString(),
  };
  await saveArticles(articles);
  return NextResponse.json({ article: articles[idx] });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id لازم است" }, { status: 400 });
  const articles = await getArticles();
  await saveArticles(articles.filter((a) => a.id !== id));
  return NextResponse.json({ ok: true });
}
