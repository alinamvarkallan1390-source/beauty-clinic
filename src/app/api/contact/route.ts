import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getMessages, saveMessages } from "@/lib/db";
import { contactSchema } from "@/lib/validators";
import { rateLimit } from "@/lib/rate-limit";
import type { Message } from "@/types";

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const rl = rateLimit(`contact:${ip}`, 8, 60_000);
    if (!rl.success) {
      return NextResponse.json(
        { error: "تعداد درخواست‌ها زیاد است." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "داده نامعتبر" },
        { status: 400 }
      );
    }

    const messages = await getMessages();
    const item: Message = {
      id: randomUUID(),
      ...parsed.data,
      read: false,
      createdAt: new Date().toISOString(),
    };
    messages.unshift(item);
    await saveMessages(messages);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "خطای سرور" }, { status: 500 });
  }
}
