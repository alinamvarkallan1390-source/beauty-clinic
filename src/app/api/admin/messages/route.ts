import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getMessages, saveMessages } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ messages: await getMessages() });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id, read } = await req.json();
  const messages = await getMessages();
  const idx = messages.findIndex((m) => m.id === id);
  if (idx < 0) return NextResponse.json({ error: "یافت نشد" }, { status: 404 });
  messages[idx].read = Boolean(read);
  await saveMessages(messages);
  return NextResponse.json({ message: messages[idx] });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id لازم است" }, { status: 400 });
  const messages = await getMessages();
  await saveMessages(messages.filter((m) => m.id !== id));
  return NextResponse.json({ ok: true });
}
