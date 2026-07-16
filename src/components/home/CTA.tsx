"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function CTA() {
  return (
    <section className="py-10 md:py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-l from-rose-600 via-pink-500 to-rose-400 p-8 md:p-12 text-white shadow-2xl shadow-rose-500/30"
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,white,transparent_50%)]" />
          <div className="relative max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              آماده‌اید نسخه زیبایی خودتان را بسازید؟
            </h2>
            <p className="text-white/90 leading-8 mb-6">
              همین حالا نوبت مشاوره تخصصی رزرو کنید. تیم ما با بررسی دقیق چهره و
              پوست شما، بهترین برنامه درمانی را پیشنهاد می‌دهد.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                href="/appointment"
                className="bg-white text-rose-700 hover:bg-rose-50 shadow-none"
              >
                رزرو نوبت
              </Button>
              <Button
                href="/contact"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10"
              >
                تماس با کلینیک
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
