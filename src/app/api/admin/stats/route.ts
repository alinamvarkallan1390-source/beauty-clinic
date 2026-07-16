import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import {
  getAppointments,
  getArticles,
  getGallery,
  getMessages,
  getServices,
  getUsers,
} from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [appointments, articles, gallery, messages, services, users] =
    await Promise.all([
      getAppointments(),
      getArticles(),
      getGallery(),
      getMessages(),
      getServices(),
      getUsers(),
    ]);

  const byStatus = appointments.reduce<Record<string, number>>((acc, a) => {
    acc[a.status] = (acc[a.status] || 0) + 1;
    return acc;
  }, {});

  return NextResponse.json({
    stats: {
      appointments: appointments.length,
      pendingAppointments: byStatus.pending || 0,
      articles: articles.length,
      gallery: gallery.length,
      messages: messages.length,
      unreadMessages: messages.filter((m) => !m.read).length,
      services: services.length,
      users: users.length,
      byStatus,
    },
  });
}
