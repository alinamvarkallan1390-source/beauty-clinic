import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import {
  getAppointments,
  getArticles,
  getGallery,
  getMessages,
  getServices,
} from "@/lib/db";
import { Card } from "@/components/ui/Card";
import { DashboardCharts } from "@/components/admin/DashboardCharts";
import {
  CalendarDays,
  FileText,
  Images,
  MessageSquare,
  Sparkles,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");

  const [appointments, articles, gallery, messages, services] =
    await Promise.all([
      getAppointments(),
      getArticles(),
      getGallery(),
      getMessages(),
      getServices(),
    ]);

  const stats = [
    {
      label: "نوبت‌ها",
      value: appointments.length,
      icon: CalendarDays,
      hint: `${appointments.filter((a) => a.status === "pending").length} در انتظار`,
    },
    {
      label: "پیام‌ها",
      value: messages.length,
      icon: MessageSquare,
      hint: `${messages.filter((m) => !m.read).length} خوانده‌نشده`,
    },
    {
      label: "مقالات",
      value: articles.length,
      icon: FileText,
      hint: `${articles.filter((a) => a.published).length} منتشر شده`,
    },
    {
      label: "خدمات",
      value: services.length,
      icon: Sparkles,
      hint: "فعال",
    },
    {
      label: "گالری",
      value: gallery.length,
      icon: Images,
      hint: "آیتم",
    },
  ];

  const statusData = [
    {
      name: "در انتظار",
      value: appointments.filter((a) => a.status === "pending").length,
    },
    {
      name: "تأیید شده",
      value: appointments.filter((a) => a.status === "confirmed").length,
    },
    {
      name: "انجام شده",
      value: appointments.filter((a) => a.status === "completed").length,
    },
    {
      name: "لغو شده",
      value: appointments.filter((a) => a.status === "cancelled").length,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">داشبورد</h1>
        <p className="text-sm text-zinc-500 mt-1">
          خلاصه وضعیت کلینیک و فعالیت‌ها
        </p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {stats.map(({ label, value, icon: Icon, hint }) => (
          <Card key={label} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-zinc-500">{label}</p>
                <p className="text-3xl font-bold mt-2">{value}</p>
                <p className="text-xs text-zinc-400 mt-1">{hint}</p>
              </div>
              <div className="h-10 w-10 rounded-2xl bg-rose-500/10 text-rose-600 inline-flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <DashboardCharts statusData={statusData} />

      <Card className="p-5">
        <h2 className="font-bold mb-4">آخرین نوبت‌ها</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                <th className="text-right py-2 px-2">بیمار</th>
                <th className="text-right py-2 px-2">تاریخ</th>
                <th className="text-right py-2 px-2">ساعت</th>
                <th className="text-right py-2 px-2">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice(0, 8).map((a) => (
                <tr
                  key={a.id}
                  className="border-b border-zinc-100 dark:border-zinc-800/60"
                >
                  <td className="py-3 px-2">{a.patientName}</td>
                  <td className="py-3 px-2" dir="ltr">
                    {a.date}
                  </td>
                  <td className="py-3 px-2" dir="ltr">
                    {a.time}
                  </td>
                  <td className="py-3 px-2">{a.status}</td>
                </tr>
              ))}
              {appointments.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-zinc-500">
                    هنوز نوبتی ثبت نشده است
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
