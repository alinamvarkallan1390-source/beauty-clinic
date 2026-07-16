import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getSession } from "@/lib/auth";
import { getGallery, saveGallery } from "@/lib/db";
import type { GalleryItem } from "@/types";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ items: await getGallery() });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  if (!body.title || !body.src) {
    return NextResponse.json({ error: "عنوان و تصویر لازم است" }, { status: 400 });
  }
  const items = await getGallery();
  const item: GalleryItem = {
    id: randomUUID(),
    title: body.title,
    type: body.type || "image",
    category: body.category || "clinic",
    src: body.src,
    beforeSrc: body.beforeSrc,
    afterSrc: body.afterSrc,
    description: body.description,
    createdAt: new Date().toISOString(),
  };
  items.unshift(item);
  await saveGallery(items);
  return NextResponse.json({ item });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id لازم است" }, { status: 400 });
  const items = await getGallery();
  await saveGallery(items.filter((i) => i.id !== id));
  return NextResponse.json({ ok: true });
}
