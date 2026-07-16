import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getAppointments, saveAppointments } from "@/lib/db";
import type { AppointmentStatus } from "@/types";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const appointments = await getAppointments();
  return NextResponse.json({ appointments });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { id, status } = body as { id: string; status: AppointmentStatus };
  if (!id || !status) {
    return NextResponse.json({ error: "داده ناقص" }, { status: 400 });
  }

  const appointments = await getAppointments();
  const idx = appointments.findIndex((a) => a.id === id);
  if (idx < 0) {
    return NextResponse.json({ error: "یافت نشد" }, { status: 404 });
  }
  appointments[idx].status = status;
  await saveAppointments(appointments);
  return NextResponse.json({ appointment: appointments[idx] });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id لازم است" }, { status: 400 });

  const appointments = await getAppointments();
  await saveAppointments(appointments.filter((a) => a.id !== id));
  return NextResponse.json({ ok: true });
}
