"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { Doctor, Service } from "@/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select, Textarea } from "@/components/ui/Input";
import { CheckCircle2 } from "lucide-react";

const times = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

export function AppointmentForm({
  doctors,
  services,
  defaultServiceId,
}: {
  doctors: Doctor[];
  services: Service[];
  defaultServiceId?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    doctorId: doctors[0]?.id || "",
    serviceId: defaultServiceId || services[0]?.id || "",
    patientName: "",
    patientPhone: "",
    patientEmail: "",
    date: "",
    time: "",
    notes: "",
  });

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  }, []);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "ثبت نوبت ناموفق بود");
        return;
      }
      setSuccess(true);
      toast.success("نوبت شما با موفقیت ثبت شد");
    } catch {
      toast.error("خطا در ارتباط با سرور");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <Card className="max-w-xl mx-auto p-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-emerald-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">نوبت ثبت شد</h2>
        <p className="text-zinc-600 dark:text-zinc-400 leading-8 mb-6">
          درخواست شما دریافت شد. همکاران ما برای تأیید نهایی با شما تماس
          می‌گیرند.
        </p>
        <Button href="/" variant="outline">
          بازگشت به خانه
        </Button>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto p-6 md:p-8">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label>پزشک</Label>
            <Select
              value={form.doctorId}
              onChange={(e) => update("doctorId", e.target.value)}
              required
            >
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label>خدمت</Label>
            <Select
              value={form.serviceId}
              onChange={(e) => update("serviceId", e.target.value)}
              required
            >
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label>نام و نام خانوادگی</Label>
            <Input
              value={form.patientName}
              onChange={(e) => update("patientName", e.target.value)}
              required
              placeholder="مثلاً مریم احمدی"
            />
          </div>
          <div>
            <Label>شماره تماس</Label>
            <Input
              value={form.patientPhone}
              onChange={(e) => update("patientPhone", e.target.value)}
              required
              placeholder="0912xxxxxxx"
              dir="ltr"
            />
          </div>
        </div>

        <div>
          <Label>ایمیل (اختیاری)</Label>
          <Input
            type="email"
            value={form.patientEmail}
            onChange={(e) => update("patientEmail", e.target.value)}
            placeholder="you@example.com"
            dir="ltr"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label>تاریخ</Label>
            <Input
              type="date"
              min={minDate}
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
              required
              dir="ltr"
            />
          </div>
          <div>
            <Label>ساعت</Label>
            <Select
              value={form.time}
              onChange={(e) => update("time", e.target.value)}
              required
            >
              <option value="">انتخاب ساعت</option>
              {times.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div>
          <Label>توضیحات</Label>
          <Textarea
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="در صورت نیاز توضیح کوتاه بنویسید..."
          />
        </div>

        <Button type="submit" loading={loading} className="w-full" size="lg">
          ثبت درخواست نوبت
        </Button>
      </form>
    </Card>
  );
}
