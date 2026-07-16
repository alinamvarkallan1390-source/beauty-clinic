"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import type { GalleryItem } from "@/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select } from "@/components/ui/Input";

export function GalleryManager({ items: initial }: { items: GalleryItem[] }) {
  const [items, setItems] = useState(initial);
  const [dragOver, setDragOver] = useState(false);
  const [form, setForm] = useState({
    title: "",
    src: "",
    type: "image",
    category: "clinic",
    description: "",
  });

  async function create(e?: React.FormEvent) {
    e?.preventDefault();
    if (!form.title || !form.src) return toast.error("عنوان و URL لازم است");
    const res = await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) return toast.error(data.error || "خطا");
    setItems((prev) => [data.item, ...prev]);
    setForm({ title: "", src: "", type: "image", category: "clinic", description: "" });
    toast.success("افزوده شد");
  }

  async function remove(id: string) {
    if (!confirm("حذف؟")) return;
    const res = await fetch(`/api/admin/gallery?id=${id}`, { method: "DELETE" });
    if (!res.ok) return toast.error("خطا");
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    // For demo: use object URL note — production should upload to storage
    // We accept URL paste primarily; if file dropped, show instruction
    toast.message("برای استقرار بدون استوریج، لطفاً URL تصویر را وارد کنید", {
      description: `فایل «${file.name}» دریافت شد. آدرس عمومی تصویر را در فیلد URL بگذارید.`,
    });
    if (!form.title) setForm((f) => ({ ...f, title: file.name.replace(/\.[^.]+$/, "") }));
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">مدیریت گالری</h1>

      <Card
        className={`p-6 border-dashed ${dragOver ? "ring-2 ring-rose-400" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
      >
        <h2 className="font-bold mb-2">افزودن تصویر</h2>
        <p className="text-sm text-zinc-500 mb-4">
          فایل را بکشید و رها کنید یا URL تصویر را وارد کنید
        </p>
        <form onSubmit={create} className="grid md:grid-cols-2 gap-4">
          <div>
            <Label>عنوان</Label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <Label>URL تصویر</Label>
            <Input dir="ltr" value={form.src} onChange={(e) => setForm({ ...form, src: e.target.value })} required />
          </div>
          <div>
            <Label>نوع</Label>
            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="image">تصویر</option>
              <option value="before-after">قبل و بعد</option>
              <option value="video">ویدئو</option>
            </Select>
          </div>
          <div>
            <Label>دسته</Label>
            <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="clinic">کلینیک</option>
              <option value="before-after">قبل و بعد</option>
            </Select>
          </div>
          <div className="md:col-span-2">
            <Button type="submit">افزودن</Button>
          </div>
        </form>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <div className="relative aspect-square">
              <Image src={item.src} alt={item.title} fill className="object-cover" sizes="200px" />
            </div>
            <div className="p-3 flex items-center justify-between gap-2">
              <p className="text-sm line-clamp-1">{item.title}</p>
              <Button size="sm" variant="danger" onClick={() => remove(item.id)}>
                حذف
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
