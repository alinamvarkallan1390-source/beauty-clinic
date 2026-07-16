"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { GalleryItem } from "@/types";
import { Container, Section } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function GalleryPreview({ items }: { items: GalleryItem[] }) {
  return (
    <Section>
      <Container>
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-rose-600 text-sm font-medium mb-2">گالری</p>
            <h2 className="text-2xl md:text-3xl font-bold">نمونه‌کارها و فضای کلینیک</h2>
          </div>
          <Button href="/gallery" variant="outline" size="sm" className="hidden sm:inline-flex">
            گالری کامل
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.slice(0, 6).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className={`relative overflow-hidden rounded-3xl ${
                i === 0 || i === 3 ? "md:row-span-1 aspect-square" : "aspect-square"
              }`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover hover:scale-105 transition duration-500"
                sizes="(max-width:768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition flex items-end p-4">
                <p className="text-white text-sm font-medium">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 sm:hidden">
          <Button href="/gallery" variant="outline" className="w-full">
            گالری کامل
          </Button>
        </div>
      </Container>
    </Section>
  );
}
