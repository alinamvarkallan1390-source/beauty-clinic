import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug, getArticles } from "@/lib/db";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Card, Section } from "@/components/ui/Card";
import { JsonLd } from "@/components/shared/JsonLd";
import { formatDate } from "@/lib/utils";
import { ShareButtons } from "@/components/blog/ShareButtons";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.filter((a) => a.published).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    path: `/blog/${article.slug}`,
    image: article.coverImage,
  });
}

function renderMarkdownLite(content: string) {
  return content
    .split("\n")
    .map((line) => {
      if (line.startsWith("## ")) return `<h2>${line.slice(3)}</h2>`;
      if (line.startsWith("### ")) return `<h3>${line.slice(4)}</h3>`;
      if (line.startsWith("- ")) return `<li>${line.slice(2)}</li>`;
      if (/^\d+\.\s/.test(line))
        return `<li>${line.replace(/^\d+\.\s/, "")}</li>`;
      if (!line.trim()) return "";
      return `<p>${line
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")}</p>`;
    })
    .join("\n");
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || !article.published) notFound();

  const related = (await getArticles())
    .filter(
      (a) =>
        a.published &&
        a.id !== article.id &&
        (a.category === article.category ||
          a.tags.some((t) => article.tags.includes(t)))
    )
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "خانه", path: "/" },
            { name: "مقالات", path: "/blog" },
            { name: article.title, path: `/blog/${article.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            datePublished: article.createdAt,
            dateModified: article.updatedAt,
            author: { "@type": "Person", name: article.author },
            image: article.coverImage,
            description: article.excerpt,
          },
        ]}
      />
      <PageHero
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "مقالات", href: "/blog" },
          { label: article.title },
        ]}
      />
      <Section className="pt-2">
        <Container>
          <div className="grid lg:grid-cols-[1fr_300px] gap-8">
            <article>
              <div className="relative aspect-[16/9] rounded-[2rem] overflow-hidden mb-6 shadow-xl">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width:1024px) 100vw, 70vw"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 mb-6">
                <span>{article.author}</span>
                <span>·</span>
                <span>{formatDate(article.createdAt)}</span>
                <span>·</span>
                <span>{article.views} بازدید</span>
              </div>
              <Card className="p-6 md:p-8">
                <div
                  className="prose-clinic"
                  dangerouslySetInnerHTML={{
                    __html: renderMarkdownLite(article.content),
                  }}
                />
              </Card>
              <div className="mt-6 flex flex-wrap gap-2">
                {article.tags.map((t) => (
                  <Link
                    key={t}
                    href={`/blog?tag=${encodeURIComponent(t)}`}
                    className="text-xs px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 hover:bg-rose-50 dark:hover:bg-zinc-800"
                  >
                    #{t}
                  </Link>
                ))}
              </div>
              <div className="mt-6">
                <ShareButtons title={article.title} slug={article.slug} />
              </div>
            </article>

            <aside className="space-y-4">
              <Card className="p-5">
                <h3 className="font-bold mb-4">مقالات مرتبط</h3>
                <div className="space-y-4">
                  {related.length === 0 && (
                    <p className="text-sm text-zinc-500">مقاله مرتبطی نیست.</p>
                  )}
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      href={`/blog/${r.slug}`}
                      className="flex gap-3 group"
                    >
                      <div className="relative h-16 w-16 rounded-xl overflow-hidden shrink-0">
                        <Image
                          src={r.coverImage}
                          alt={r.title}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <p className="text-sm leading-6 group-hover:text-rose-600 transition line-clamp-3">
                        {r.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </Card>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
