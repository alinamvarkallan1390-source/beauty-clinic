"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Doctor } from "@/types";
import { Container, Section, Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

export function AboutPreview({ doctor }: { doctor: Doctor }) {
  return (
    <Section className="bg-gradient-to-b from-rose-50/50 to-transparent dark:from-rose-950/10">
      <Container>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-[2rem] shadow-2xl">
              <Image
                src={doctor.image}
                alt={doctor.name}
                fill
                className="object-cover"
                sizes="400px"
              />
            </div>
            <Card className="absolute -bottom-4 -left-2 sm:left-4 p-4 max-w-[220px]">
              <p className="text-2xl font-bold text-rose-600">
                {doctor.experience}+
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                سال سابقه تخصصی
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-rose-600 text-sm font-medium mb-2">درباره پزشک</p>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{doctor.name}</h2>
            <p className="text-zinc-500 mb-5">{doctor.title}</p>
            <p className="text-zinc-600 dark:text-zinc-400 leading-8 mb-6">
              {doctor.bio}
            </p>
            <ul className="space-y-3 mb-8">
              {doctor.credentials.slice(0, 3).map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-rose-500 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <Button href="/about" variant="secondary">
              رزومه کامل پزشک
            </Button>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
