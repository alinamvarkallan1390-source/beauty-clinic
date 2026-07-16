"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Article } from "@/types";
import { Container, Section, Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

export function ArticlesPreview({ articles }: { articles: Article[] }) {
  return (
    <Section className="bg-gradient-to-b from-transparent to-rose-50/40 dark:to-zinc-950">
      <Container>
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-rose-600 text-sm font-medium mb-2">مجله زیبایی</p>
            <h2 className="text-2xl md:text-3xl font-bold">آخرین مقالات</h2>
          </div>
          <Button href="/blog" variant="outline" size="sm" className="hidden sm:inline-flex">
            همه مقالات
          </Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/blog/${article.slug}`}>
                <Card className="overflow-hidden h-full hover:-translate-y-1 transition-transform">
                  <div className="relative h-44">
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      className="object-cover"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-zinc-500 mb-2">
                      {formatDate(article.createdAt)}
                    </p>
                    <h3 className="font-semibold leading-7 mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-7">
                      {article.excerpt}
                    </p>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
