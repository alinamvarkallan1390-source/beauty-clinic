"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Sparkles,
  Images,
  CalendarDays,
  MessageSquare,
  Settings,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { toast } from "sonner";

const links = [
  { href: "/admin/dashboard", label: "داشبورد", icon: LayoutDashboard },
  { href: "/admin/appointments", label: "نوبت‌ها", icon: CalendarDays },
  { href: "/admin/messages", label: "پیام‌ها", icon: MessageSquare },
  { href: "/admin/articles", label: "مقالات", icon: FileText },
  { href: "/admin/services", label: "خدمات", icon: Sparkles },
  { href: "/admin/gallery", label: "گالری", icon: Images },
  { href: "/admin/users", label: "کاربران", icon: Users },
  { href: "/admin/settings", label: "تنظیمات", icon: Settings },
];

export function AdminShell({
  children,
  userName,
}: {
  children: React.ReactNode;
  userName: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    toast.success("خروج انجام شد");
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="flex">
        <aside
          className={cn(
            "fixed inset-y-0 right-0 z-40 w-72 border-l border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl p-4 transition-transform lg:translate-x-0",
            open ? "translate-x-0" : "translate-x-full lg:translate-x-0"
          )}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="font-bold text-lg">پنل مدیریت</p>
              <p className="text-xs text-zinc-500">{userName}</p>
            </div>
            <button className="lg:hidden" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="space-y-1">
            {links.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm transition",
                  pathname === href
                    ? "bg-rose-500/10 text-rose-700 dark:text-rose-300 font-medium"
                    : "text-zinc-600 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5"
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>
          <button
            onClick={logout}
            className="mt-8 w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <LogOut className="h-4 w-4" />
            خروج
          </button>
        </aside>

        <div className="flex-1 lg:mr-72">
          <header className="sticky top-0 z-30 border-b border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl px-4 py-3 flex items-center justify-between">
            <button
              className="lg:hidden h-10 w-10 rounded-xl border border-zinc-200 dark:border-zinc-700 inline-flex items-center justify-center"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <p className="text-sm text-zinc-500 hidden sm:block">
              مدیریت محتوای کلینیک زیبایی
            </p>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="text-sm px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700"
              >
                مشاهده سایت
              </Link>
              <ThemeToggle />
            </div>
          </header>
          <div className="p-4 md:p-8">{children}</div>
        </div>
      </div>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}
