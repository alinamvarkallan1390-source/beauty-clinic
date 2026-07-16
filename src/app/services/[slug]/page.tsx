import Image from "next/image";
import { notFound } from "next/navigation";
import { getServiceBySlug, getServices } from "@/lib/db";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Card, Section } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/shared/JsonLd";
import { Check, X, Clock, Wallet } from "lucide-react";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "خانه", path: "/" },
            { name: "خدمات", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          ...(service.faqs.length ? [faqSchema(service.faqs)] : []),
        ]}
      />
      <PageHero
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "خدمات", href: "/services" },
          { label: service.title },
        ]}
      />

      <Section className="pt-2">
        <Container>
          <div className="grid lg:grid-cols-[1fr_340px] gap-8">
            <div className="space-y-6">
              <div className="relative aspect-[16/9] rounded-[2rem] overflow-hidden shadow-xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width:1024px) 100vw, 70vw"
                />
              </div>

              <Card className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">توضیحات کامل</h2>
                <p className="leading-9 text-zinc-600 dark:text-zinc-400">
                  {service.fullDescription}
                </p>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="font-bold mb-4 text-emerald-700 dark:text-emerald-400">
                    مزایا
                  </h3>
                  <ul className="space-y-3">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex gap-2 text-sm">
                        <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card className="p-6">
                  <h3 className="font-bold mb-4 text-amber-700 dark:text-amber-400">
                    ملاحظات
                  </h3>
                  <ul className="space-y-3">
                    {service.drawbacks.map((b) => (
                      <li key={b} className="flex gap-2 text-sm">
                        <X className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>

              {service.beforeAfter.length > 0 && (
                <Card className="p-6">
                  <h3 className="font-bold mb-4">قبل و بعد</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.beforeAfter.map((ba, i) => (
                      <div key={i} className="grid grid-cols-2 gap-2">
                        <div className="relative aspect-square rounded-2xl overflow-hidden">
                          <Image
                            src={ba.before}
                            alt="قبل"
                            fill
                            className="object-cover"
                            sizes="200px"
                          />
                          <span className="absolute bottom-2 right-2 text-xs bg-black/60 text-white px-2 py-1 rounded-lg">
                            قبل
                          </span>
                        </div>
                        <div className="relative aspect-square rounded-2xl overflow-hidden">
                          <Image
                            src={ba.after}
                            alt="بعد"
                            fill
                            className="object-cover"
                            sizes="200px"
                          />
                          <span className="absolute bottom-2 right-2 text-xs bg-rose-600 text-white px-2 py-1 rounded-lg">
                            بعد
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {service.faqs.length > 0 && (
                <Card className="p-6 md:p-8">
                  <h3 className="font-bold mb-4">سوالات متداول</h3>
                  <div className="space-y-4">
                    {service.faqs.map((faq) => (
                      <details
                        key={faq.question}
                        className="group rounded-2xl border border-zinc-200 dark:border-zinc-700 p-4"
                      >
                        <summary className="cursor-pointer font-medium list-none flex justify-between">
                          {faq.question}
                          <span className="text-rose-500 group-open:rotate-45 transition">
                            +
                          </span>
                        </summary>
                        <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            <aside className="space-y-4">
              <Card className="p-6 sticky top-28">
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-5 w-5 text-rose-500" />
                    <div>
                      <p className="text-zinc-500">مدت زمان</p>
                      <p className="font-medium">{service.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Wallet className="h-5 w-5 text-rose-500" />
                    <div>
                      <p className="text-zinc-500">هزینه تقریبی</p>
                      <p className="font-medium text-rose-600">
                        {service.priceRange}
                      </p>
                    </div>
                  </div>
                </div>
                <Button
                  href={`/appointment?service=${service.id}`}
                  className="w-full"
                >
                  رزرو این خدمت
                </Button>
                <Button
                  href="/contact"
                  variant="outline"
                  className="w-full mt-3"
                >
                  مشاوره تلفنی
                </Button>
              </Card>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
