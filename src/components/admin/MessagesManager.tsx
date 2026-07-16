"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Message } from "@/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export function MessagesManager({ messages: initial }: { messages: Message[] }) {
  const [items, setItems] = useState(initial);

  async function markRead(id: string, read: boolean) {
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read }),
    });
    if (!res.ok) return toast.error("خطا");
    setItems((prev) => prev.map((m) => (m.id === id ? { ...m, read } : m)));
  }

  async function remove(id: string) {
    if (!confirm("حذف شود؟")) return;
    const res = await fetch(`/api/admin/messages?id=${id}`, { method: "DELETE" });
    if (!res.ok) return toast.error("خطا");
    setItems((prev) => prev.filter((m) => m.id !== id));
    toast.success("حذف شد");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">پیام‌ها</h1>
        <p className="text-sm text-zinc-500 mt-1">
          {items.filter((m) => !m.read).length} پیام خوانده‌نشده
        </p>
      </div>
      <div className="space-y-4">
        {items.map((m) => (
          <Card
            key={m.id}
            className={`p-5 ${!m.read ? "ring-1 ring-rose-400/40" : ""}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold">{m.subject}</p>
                <p className="text-sm text-zinc-500 mt-1">
                  {m.name} · {m.email}
                  {m.phone ? ` · ${m.phone}` : ""}
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  {formatDate(m.createdAt)}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => markRead(m.id, !m.read)}
                >
                  {m.read ? "خوانده‌نشده" : "خوانده شد"}
                </Button>
                <Button size="sm" variant="danger" onClick={() => remove(m.id)}>
                  حذف
                </Button>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
              {m.body}
            </p>
          </Card>
        ))}
        {items.length === 0 && (
          <Card className="p-10 text-center text-zinc-500">پیامی نیست</Card>
        )}
      </div>
    </div>
  );
}
