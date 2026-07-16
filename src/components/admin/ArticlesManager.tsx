"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Article } from "@/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea, Select } from "@/components/ui/Input";
import { formatDate } from "@/lib/utils";

const empty = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80",
  category: "education",
  tags: "",
  published: true,
};

export function ArticlesManager({ articles: initial }: { articles: Article[] }) {
  const [items, setItems] = useState(initial);
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          tags: form.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) return toast.error(data.error || "خطا");
      setItems((prev) => [data.article, ...prev]);
      setForm(empty);
      toast.success("مقاله اضافه شد");
    } finally {
      setLoading(false);
    }
  }

  async function togglePublish(article: Article) {
    const res = await fetch("/api/admin/articles", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: article.id, published: !article.published }),
    });
    if (!res.ok) return toast.error("خطا");
    setItems((prev) =>
      prev.map((a) =>
        a.id === article.id ? { ...a, published: !a.published } : a
      )
    );
  }

  async function remove(id: string) {
    if (!confirm("حذف مقاله؟")) return;
    const res = await fetch(`/api/admin/articles?id=${id}`, { method: "DELETE" });
    if (!res.ok) return toast.error("خطا");
    setItems((prev) => prev.filter((a) => a.id !== id));
    toast.success("حذف شد");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">مدیریت مقالات</h1>
      </div>

      <Card className="p-6">
        <h2 className="font-bold mb-4">مقاله جدید</h2>
        <form onSubmit={create} className="grid md:grid-cols-2 gap-4">
          <div>
            <Label>عنوان</Label>
            <Input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div>
            <Label>اسلاگ</Label>
            <Input
              dir="ltr"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="auto"
            />
          </div>
          <div className="md:col-span-2">
            <Label>خلاصه</Label>
            <Textarea
              required
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <Label>محتوا</Label>
            <Textarea
              required
              className="min-h-[160px]"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
            />
          </div>
          <div>
            <Label>تصویر کاور (URL)</Label>
            <Input
              dir="ltr"
              value={form.coverImage}
              onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            />
          </div>
          <div>
            <Label>برچسب‌ها (با کاما)</Label>
            <Input
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
            />
          </div>
          <div>
            <Label>دسته‌بندی</Label>
            <Select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="education">آموزشی</option>
              <option value="skincare">مراقبت پوست</option>
            </Select>
          </div>
          <div className="flex items-end">
            <Button type="submit" loading={loading} className="w-full">
              افزودن مقاله
            </Button>
          </div>
        </form>
      </Card>

      <div className="space-y-3">
        {items.map((a) => (
          <Card key={a.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium">{a.title}</p>
              <p className="text-xs text-zinc-500 mt-1">
                {formatDate(a.createdAt)} · {a.published ? "منتشر شده" : "پیش‌نویس"}
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => togglePublish(a)}>
                {a.published ? "پیش‌نویس" : "انتشار"}
              </Button>
              <Button size="sm" variant="danger" onClick={() => remove(a.id)}>
                حذف
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
