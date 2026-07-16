"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Camera,
  Send,
  Phone,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-auto border-t border-zinc-200/70 dark:border-zinc-800/70 bg-gradient-to-b from-transparent to-rose-50/40 dark:to-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-400 text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              کلینیک نیک‌آیین
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-7">
              مرکز تخصصی پوست و زیبایی با رویکرد علمی، ایمن و کاملاً طبیعی برای
              درخشش چهره شما.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">دسترسی سریع</h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {[
                ["/about", "درباره پزشک"],
                ["/services", "خدمات"],
                ["/gallery", "گالری"],
                ["/blog", "مقالات"],
                ["/appointment", "رزرو نوبت"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-rose-600 transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">خدمات محبوب</h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {[
                ["/services/botox", "بوتاکس"],
                ["/services/filler", "فیلر"],
                ["/services/hifu", "هایفوتراپی"],
                ["/services/laser", "لیزر"],
                ["/services/jawline-contouring", "زاویه‌سازی"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-rose-600 transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">تماس با ما</h3>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-rose-500" />
                تهران، الهیه، خیابان فرشته، پلاک ۱۲
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-rose-500" />
                <a href="tel:02191002020" className="hover:text-rose-600" dir="ltr">
                  021-9100-2020
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-rose-500" />
                info@beautyclinic.ir
              </li>
            </ul>
            <div className="flex gap-2 mt-4">
              <a
                href="https://instagram.com/beautyclinic"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl border border-zinc-200 dark:border-zinc-700 inline-flex items-center justify-center hover:bg-rose-50 dark:hover:bg-zinc-800"
                aria-label="اینستاگرام"
              >
                <Camera className="h-4 w-4" />
              </a>
              <a
                href="https://t.me/beautyclinic"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl border border-zinc-200 dark:border-zinc-700 inline-flex items-center justify-center hover:bg-rose-50 dark:hover:bg-zinc-800"
                aria-label="تلگرام"
              >
                <Send className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-200/70 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} کلینیک زیبایی نیک‌آیین — تمامی حقوق محفوظ است.</p>
          <Link href="/admin/login" className="hover:text-rose-600">
            ورود مدیران
          </Link>
        </div>
      </div>
    </footer>
  );
}
