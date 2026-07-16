"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Sparkles, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";

const nav = [
  { href: "/", label: "خانه" },
  { href: "/about", label: "درباره پزشک" },
  { href: "/services", label: "خدمات" },
  { href: "/gallery", label: "گالری" },
  { href: "/blog", label: "مقالات" },
  { href: "/appointment", label: "نوبت‌دهی" },
  { href: "/contact", label: "تماس" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <div className="glass flex items-center justify-between rounded-3xl px-4 py-3 shadow-lg shadow-zinc-900/5">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-400 text-white shadow-md shadow-rose-500/30">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="hidden sm:block bg-gradient-to-l from-rose-700 to-pink-500 bg-clip-text text-transparent">
              نیک‌آیین
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-xl text-sm transition",
                  pathname === item.href
                    ? "bg-rose-500/10 text-rose-700 dark:text-rose-300 font-medium"
                    : "text-zinc-600 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 dark:border-zinc-700/80 hover:bg-black/5 dark:hover:bg-white/5"
              aria-label="جستجو"
            >
              <Search className="h-4 w-4" />
            </button>
            <ThemeToggle />
            <Button href="/appointment" size="sm" className="hidden md:inline-flex">
              رزرو نوبت
            </Button>
            <button
              className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700"
              onClick={() => setOpen((v) => !v)}
              aria-label="منو"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-2 glass rounded-2xl p-3"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (q.trim()) {
                    window.location.href = `/blog?q=${encodeURIComponent(q.trim())}`;
                  }
                }}
                className="flex gap-2"
              >
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="جستجو در مقالات و خدمات..."
                  className="flex-1 h-11 rounded-xl bg-white/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-700 px-4 text-sm outline-none focus:ring-2 focus:ring-rose-400/30"
                />
                <Button type="submit" size="sm">
                  جستجو
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden mt-2 glass rounded-3xl p-3 flex flex-col gap-1"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-2xl text-sm",
                    pathname === item.href
                      ? "bg-rose-500/10 text-rose-700 font-medium"
                      : "hover:bg-black/5 dark:hover:bg-white/5"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Button href="/appointment" className="mt-2 w-full">
                رزرو نوبت
              </Button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
