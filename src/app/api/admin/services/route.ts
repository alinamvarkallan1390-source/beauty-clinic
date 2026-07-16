import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getSession } from "@/lib/auth";
import { getServices, saveServices } from "@/lib/db";
import { serviceSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import type { Service } from "@/types";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ services: await getServices() });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const parsed = serviceSchema.safeParse({
    ...body,
    slug: body.slug || slugify(body.title || ""),
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "داده نامعتبر" },
      { status: 400 }
    );
  }
  const services = await getServices();
  const now = new Date().toISOString();
  const item: Service = {
    id: randomUUID(),
    ...parsed.data,
    beforeAfter: body.beforeAfter || [],
    order: services.length + 1,
    createdAt: now,
    updatedAt: now,
  };
  services.push(item);
  await saveServices(services);
  return NextResponse.json({ service: item });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const services = await getServices();
  const idx = services.findIndex((s) => s.id === body.id);
  if (idx < 0) return NextResponse.json({ error: "یافت نشد" }, { status: 404 });
  services[idx] = {
    ...services[idx],
    ...body,
    updatedAt: new Date().toISOString(),
  };
  await saveServices(services);
  return NextResponse.json({ service: services[idx] });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id لازم است" }, { status: 400 });
  const services = await getServices();
  await saveServices(services.filter((s) => s.id !== id));
  return NextResponse.json({ ok: true });
}
