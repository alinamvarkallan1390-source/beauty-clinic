"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "همه" },
  { id: "before-after", label: "قبل و بعد" },
  { id: "clinic", label: "کلینیک" },
];

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((i) => i.category === filter);
  }, [items, filter]);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "px-4 py-2 rounded-full text-sm border transition",
              filter === f.id
                ? "bg-rose-600 text-white border-rose-600"
                : "border-zinc-200 dark:border-zinc-700 hover:bg-black/5 dark:hover:bg-white/5"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item)}
            className="relative aspect-square overflow-hidden rounded-3xl group text-right"
          >
            <Image
              src={item.src}
              alt={item.title}
              fill
              loading="lazy"
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width:768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-3 right-3 left-3">
              <p className="text-white text-sm font-medium">{item.title}</p>
              {item.type === "before-after" && (
                <span className="text-[11px] text-white/80">قبل و بعد</span>
              )}
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-zinc-900"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-3 left-3 z-10 h-10 w-10 rounded-full bg-black/50 text-white inline-flex items-center justify-center"
                aria-label="بستن"
              >
                <X className="h-5 w-5" />
              </button>

              {active.type === "before-after" && active.beforeSrc && active.afterSrc ? (
                <div className="grid md:grid-cols-2">
                  <div className="relative aspect-square">
                    <Image
                      src={active.beforeSrc}
                      alt="قبل"
                      fill
                      className="object-cover"
                      sizes="50vw"
                    />
                    <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                      قبل
                    </span>
                  </div>
                  <div className="relative aspect-square">
                    <Image
                      src={active.afterSrc}
                      alt="بعد"
                      fill
                      className="object-cover"
                      sizes="50vw"
                    />
                    <span className="absolute bottom-3 right-3 bg-rose-600 text-white text-xs px-3 py-1 rounded-full">
                      بعد
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-video">
                  <Image
                    src={active.src}
                    alt={active.title}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>
              )}
              <div className="p-4 text-white">
                <h3 className="font-semibold">{active.title}</h3>
                {active.description && (
                  <p className="text-sm text-white/70 mt-1">{active.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
