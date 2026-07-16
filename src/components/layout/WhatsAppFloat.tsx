"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      href="https://wa.me/989121234567?text=%D8%B3%D9%84%D8%A7%D9%85%D8%8C%20%D9%85%DB%8C%E2%80%8C%D8%AE%D9%88%D8%A7%D9%87%D9%85%20%D9%86%D9%88%D8%A8%D8%AA%20%D8%B1%D8%B2%D8%B1%D9%88%20%DA%A9%D9%86%D9%85"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-500/30 hover:scale-105 transition"
      aria-label="واتساپ"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
