"use client";

import { Share2 } from "lucide-react";
import { toast } from "sonner";

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}/blog/${slug}`
      : `/blog/${slug}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        typeof window !== "undefined" ? window.location.href : url
      );
      toast.success("لینک کپی شد");
    } catch {
      toast.error("کپی لینک ناموفق بود");
    }
  }

  const encoded = encodeURIComponent(title);
  const shareUrl =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.href)
      : encodeURIComponent(url);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-zinc-500 inline-flex items-center gap-1">
        <Share2 className="h-4 w-4" />
        اشتراک‌گذاری:
      </span>
      <a
        href={`https://t.me/share/url?url=${shareUrl}&text=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs px-3 py-1.5 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300"
      >
        تلگرام
      </a>
      <a
        href={`https://wa.me/?text=${encoded}%20${shareUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
      >
        واتساپ
      </a>
      <button
        onClick={copy}
        className="text-xs px-3 py-1.5 rounded-full bg-zinc-500/10 text-zinc-700 dark:text-zinc-300"
      >
        کپی لینک
      </button>
    </div>
  );
}
