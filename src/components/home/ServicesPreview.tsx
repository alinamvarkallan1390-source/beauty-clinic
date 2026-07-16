"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Service } from "@/types";
import { Card, Container, Section } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export function ServicesPreview({ services }: { services: Service[] }) {
  return (
    <Section>
      <Container>
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-rose-600 text-sm font-medium mb-2">خدمات تخصصی</p>
            <h2 className="text-2xl md:text-3xl font-bold">
              محبوب‌ترین درمان‌های زیبایی
            </h2>
          </div>
          <Button href="/services" variant="outline" size="sm" className="hidden sm:inline-flex">
            همه خدمات
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/services/${service.slug}`}>
                <Card className="overflow-hidden group h-full hover:-translate-y-1 transition-transform duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-3 right-3 text-white font-semibold text-lg">
                      {service.title}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-7 line-clamp-2">
                      {service.shortDescription}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <span className="text-rose-600 font-medium">
                        {service.priceRange}
                      </span>
                      <span className="text-zinc-500">{service.duration}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Button href="/services" variant="outline" className="w-full">
            همه خدمات
          </Button>
        </div>
      </Container>
    </Section>
  );
}
