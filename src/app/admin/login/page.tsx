"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { Sparkles } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("admin@beautyclinic.ir");
  const [password, setPassword] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "ورود ناموفق");
        return;
      }
      toast.success("خوش آمدید");
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      toast.error("خطای شبکه");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-br from-rose-50 via-white to-pink-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-400 text-white inline-flex items-center justify-center">
            <Sparkles className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold">ورود به پنل مدیریت</h1>
          <p className="text-sm text-zinc-500 mt-2">کلینیک زیبایی نیک‌آیین</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Label>ایمیل</Label>
            <Input
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <Label>رمز عبور</Label>
            <Input
              type="password"
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Admin@123"
            />
          </div>
          <Button type="submit" loading={loading} className="w-full" size="lg">
            ورود
          </Button>
        </form>
      </Card>
    </div>
  );
}
