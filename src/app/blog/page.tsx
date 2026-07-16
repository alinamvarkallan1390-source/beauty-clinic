import Link from "next/link";
import Image from "next/image";
import { getArticles } from "@/lib/db";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Card, Section } from "@/components/ui/Card";
import { JsonLd } from "@/components/shared/JsonLd";
import { formatDate } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "مقالات",
  description: "مجله آموزشی پوست و زیبایی کلینیک نیک‌آیین.",
  path: "/blog",
});

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string; tag?: string }>;
}) {
  const sp = await searchParams;
  const q = (sp.q || "").trim().toLowerCase();
  const tag = sp.tag || "";
  const page = Math.max(1, Number(sp.page || 1));
  const perPage = 6;

  const all = (await getArticles())
    .filter((a) => a.published)
    .filter((a) => {
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    })
    .filter((a) => (tag ? a.tags.includes(tag) : true))
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

  const totalPages = Math.max(1, Math.ceil(all.length / perPage));
  const items = all.slice((page - 1) * perPage, page * perPage);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "مقالات", path: "/blog" },
        ])}
      />
      <PageHero
        title="مقالات زیبایی"
        description="راهنماها و نکات علمی مراقبت پوست و درمان‌های زیبایی"
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "مقالات" },
        ]}
      />
      <Section className="pt-2">
        <Container>
          <form className="mb-8">
            <input
              name="q"
              defaultValue={sp.q || ""}
              placeholder="جستجو در مقالات..."
              className="w-full md:w-96 h-12 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white/70 dark:bg-zinc-900/60 px-4 text-sm outline-none focus:ring-2 focus:ring-rose-400/30"
            />
          </form>

          {items.length === 0 ? (
            <Card className="p-10 text-center text-zinc-500">
              مقاله‌ای یافت نشد.
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((article) => (
                <Link key={article.id} href={`/blog/${article.slug}`}>
                  <Card className="overflow-hidden h-full hover:-translate-y-1 transition-transform">
                    <div className="relative h-48">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        className="object-cover"
                        sizes="(max-width:768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {article.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="text-[11px] px-2 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-zinc-500 mb-2">
                        {formatDate(article.createdAt)} · {article.views} بازدید
                      </p>
                      <h2 className="font-bold leading-7 mb-2 line-clamp-2">
                        {article.title}
                      </h2>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-7">
                        {article.excerpt}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`/blog?page=${p}${q ? `&q=${encodeURIComponent(q)}` : ""}${
                    tag ? `&tag=${encodeURIComponent(tag)}` : ""
                  }`}
                  className={`h-10 w-10 rounded-xl inline-flex items-center justify-center text-sm border ${
                    p === page
                      ? "bg-rose-600 text-white border-rose-600"
                      : "border-zinc-200 dark:border-zinc-700"
                  }`}
                >
                  {p}
                </Link>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
