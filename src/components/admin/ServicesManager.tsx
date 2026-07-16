"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Service } from "@/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea, Select } from "@/components/ui/Input";

export function ServicesManager({ services: initial }: { services: Service[] }) {
  const [items, setItems] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    fullDescription: "",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80",
    duration: "۳۰ دقیقه",
    priceRange: "از — تومان",
    category: "injectable",
    benefits: "",
    drawbacks: "",
  });

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          benefits: form.benefits.split("\n").map((s) => s.trim()).filter(Boolean),
          drawbacks: form.drawbacks.split("\n").map((s) => s.trim()).filter(Boolean),
          faqs: [],
          featured: false,
        }),
      });
      const data = await res.json();
      if (!res.ok) return toast.error(data.error || "خطا");
      setItems((prev) => [...prev, data.service]);
      toast.success("خدمت افزوده شد");
    } finally {
      setLoading(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("حذف خدمت؟")) return;
    const res = await fetch(`/api/admin/services?id=${id}`, { method: "DELETE" });
    if (!res.ok) return toast.error("خطا");
    setItems((prev) => prev.filter((s) => s.id !== id));
    toast.success("حذف شد");
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">مدیریت خدمات</h1>

      <Card className="p-6">
        <h2 className="font-bold mb-4">خدمت جدید</h2>
        <form onSubmit={create} className="grid md:grid-cols-2 gap-4">
          <div>
            <Label>عنوان</Label>
            <Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <Label>اسلاگ</Label>
            <Input dir="ltr" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <Label>توضیح کوتاه</Label>
            <Textarea required value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <Label>توضیح کامل</Label>
            <Textarea required value={form.fullDescription} onChange={(e) => setForm({ ...form, fullDescription: e.target.value })} />
          </div>
          <div>
            <Label>تصویر URL</Label>
            <Input dir="ltr" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </div>
          <div>
            <Label>دسته</Label>
            <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="injectable">تزریقی</option>
              <option value="rejuvenation">جوانسازی</option>
              <option value="laser">لیزر</option>
            </Select>
          </div>
          <div>
            <Label>مدت</Label>
            <Input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
          </div>
          <div>
            <Label>قیمت</Label>
            <Input value={form.priceRange} onChange={(e) => setForm({ ...form, priceRange: e.target.value })} />
          </div>
          <div>
            <Label>مزایا (هر خط یکی)</Label>
            <Textarea value={form.benefits} onChange={(e) => setForm({ ...form, benefits: e.target.value })} />
          </div>
          <div>
            <Label>ملاحظات (هر خط یکی)</Label>
            <Textarea value={form.drawbacks} onChange={(e) => setForm({ ...form, drawbacks: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <Button type="submit" loading={loading}>افزودن خدمت</Button>
          </div>
        </form>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {items.map((s) => (
          <Card key={s.id} className="p-4 flex items-center justify-between gap-3">
            <div>
              <p className="font-medium">{s.title}</p>
              <p className="text-xs text-zinc-500 mt-1">{s.priceRange}</p>
            </div>
            <Button size="sm" variant="danger" onClick={() => remove(s.id)}>حذف</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
