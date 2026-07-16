"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Appointment, Doctor, Service, AppointmentStatus } from "@/types";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const statusLabel: Record<AppointmentStatus, string> = {
  pending: "در انتظار",
  confirmed: "تأیید شده",
  completed: "انجام شده",
  cancelled: "لغو شده",
};

export function AppointmentsManager({
  appointments: initial,
  doctors,
  services,
}: {
  appointments: Appointment[];
  doctors: Doctor[];
  services: Service[];
}) {
  const [items, setItems] = useState(initial);

  const doctorMap = Object.fromEntries(doctors.map((d) => [d.id, d.name]));
  const serviceMap = Object.fromEntries(services.map((s) => [s.id, s.title]));

  async function updateStatus(id: string, status: AppointmentStatus) {
    const res = await fetch("/api/admin/appointments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (!res.ok) {
      toast.error("به‌روزرسانی ناموفق");
      return;
    }
    setItems((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    toast.success("وضعیت به‌روز شد");
  }

  async function remove(id: string) {
    if (!confirm("حذف شود؟")) return;
    const res = await fetch(`/api/admin/appointments?id=${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      toast.error("حذف ناموفق");
      return;
    }
    setItems((prev) => prev.filter((a) => a.id !== id));
    toast.success("حذف شد");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">مدیریت نوبت‌ها</h1>
        <p className="text-sm text-zinc-500 mt-1">{items.length} نوبت</p>
      </div>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900/50">
              <tr className="text-zinc-500">
                <th className="text-right p-3">بیمار</th>
                <th className="text-right p-3">تلفن</th>
                <th className="text-right p-3">خدمت</th>
                <th className="text-right p-3">پزشک</th>
                <th className="text-right p-3">زمان</th>
                <th className="text-right p-3">وضعیت</th>
                <th className="text-right p-3">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {items.map((a) => (
                <tr
                  key={a.id}
                  className="border-t border-zinc-100 dark:border-zinc-800"
                >
                  <td className="p-3 font-medium">{a.patientName}</td>
                  <td className="p-3" dir="ltr">
                    {a.patientPhone}
                  </td>
                  <td className="p-3">{serviceMap[a.serviceId] || a.serviceId}</td>
                  <td className="p-3">{doctorMap[a.doctorId] || a.doctorId}</td>
                  <td className="p-3" dir="ltr">
                    {a.date} {a.time}
                  </td>
                  <td className="p-3 min-w-[140px]">
                    <Select
                      value={a.status}
                      onChange={(e) =>
                        updateStatus(a.id, e.target.value as AppointmentStatus)
                      }
                    >
                      {Object.entries(statusLabel).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v}
                        </option>
                      ))}
                    </Select>
                  </td>
                  <td className="p-3">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => remove(a.id)}
                    >
                      حذف
                    </Button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-10 text-center text-zinc-500">
                    نوبتی وجود ندارد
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
