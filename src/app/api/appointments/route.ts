import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getAppointments, saveAppointments } from "@/lib/db";
import { appointmentSchema } from "@/lib/validators";
import { rateLimit } from "@/lib/rate-limit";
import type { Appointment } from "@/types";

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const rl = rateLimit(`appointment:${ip}`, 8, 60_000);
    if (!rl.success) {
      return NextResponse.json(
        { error: "تعداد درخواست‌ها زیاد است." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = appointmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "داده نامعتبر" },
        { status: 400 }
      );
    }

    const appointments = await getAppointments();
    const item: Appointment = {
      id: randomUUID(),
      ...parsed.data,
      patientEmail: parsed.data.patientEmail || undefined,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    appointments.unshift(item);
    await saveAppointments(appointments);

    return NextResponse.json({ ok: true, appointment: item });
  } catch {
    return NextResponse.json({ error: "خطای سرور" }, { status: 500 });
  }
}

export async function GET() {
  const appointments = await getAppointments();
  return NextResponse.json({ appointments });
}
