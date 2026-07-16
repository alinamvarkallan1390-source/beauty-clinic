"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Award, ShieldCheck, Sparkles } from "lucide-react";

export function Hero({
  title,
  subtitle,
  image,
}: {
  title: string;
  subtitle: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-16 pb-8">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-rose-400/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[400px] rounded-full bg-pink-300/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge className="mb-4">
              <Sparkles className="h-3.5 w-3.5 ml-1" />
              کلینیک تخصصی پوست و زیبایی
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.35] tracking-tight text-zinc-900 dark:text-white">
              {title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-8 max-w-xl">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/appointment" size="lg">
                رزرو نوبت آنلاین
              </Button>
              <Button href="/services" variant="outline" size="lg">
                مشاهده خدمات
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg">
              {[
                { icon: Award, label: "۱۵+ سال تجربه" },
                { icon: ShieldCheck, label: "ایمنی استاندارد" },
                { icon: Sparkles, label: "نتیجه طبیعی" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="glass rounded-2xl p-3 text-center text-xs sm:text-sm font-medium"
                >
                  <Icon className="h-5 w-5 mx-auto mb-1 text-rose-500" />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mr-0 lg:ml-auto">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-rose-400/40 via-pink-300/20 to-transparent blur-2xl" />
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/50 dark:border-white/10 shadow-2xl">
                <Image
                  src={image}
                  alt="دکتر سارا نیک‌آیین - متخصص زیبایی"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 right-4 left-4 glass-dark rounded-2xl p-4 text-white">
                  <p className="font-semibold">دکتر سارا نیک‌آیین</p>
                  <p className="text-sm text-white/80">
                    متخصص پوست، مو و زیبایی
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
