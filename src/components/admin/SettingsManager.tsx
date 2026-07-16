"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { SiteSettings } from "@/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Input";

export function SettingsManager({ settings: initial }: { settings: SiteSettings }) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) return toast.error("ذخیره ناموفق");
      toast.success("تنظیمات ذخیره شد");
    } finally {
      setLoading(false);
    }
  }

  function field<K extends keyof SiteSettings>(key: K, label: string, multiline = false) {
    const common = {
      value: String(form[key] ?? ""),
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => setForm({ ...form, [key]: e.target.value }),
    };
    return (
      <div key={key}>
        <Label>{label}</Label>
        {multiline ? <Textarea {...common} /> : <Input {...common} />}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">تنظیمات سایت</h1>
      <Card className="p-6">
        <form onSubmit={save} className="grid md:grid-cols-2 gap-4">
          {field("siteName", "نام سایت")}
          {field("phone", "تلفن")}
          {field("email", "ایمیل")}
          {field("whatsapp", "واتساپ")}
          {field("telegram", "تلگرام")}
          {field("instagram", "اینستاگرام")}
          {field("address", "آدرس", true)}
          {field("workingHours", "ساعات کاری")}
          {field("heroTitle", "عنوان Hero", true)}
          {field("heroSubtitle", "زیرعنوان Hero", true)}
          {field("heroImage", "تصویر Hero")}
          {field("siteDescription", "توضیح سایت", true)}
          {field("mapEmbed", "لینک نقشه")}
          <div className="md:col-span-2">
            <Button type="submit" loading={loading}>
              ذخیره تنظیمات
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
