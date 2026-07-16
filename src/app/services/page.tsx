import Link from "next/link";
import Image from "next/image";
import { getServices } from "@/lib/db";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Card, Section } from "@/components/ui/Card";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata = buildMetadata({
  title: "خدمات زیبایی",
  description:
    "لیست کامل خدمات کلینیک: بوتاکس، فیلر، زاویه‌سازی، هایفو، لیزر، جوانسازی و بیشتر.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  const sorted = [...services].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "خدمات", path: "/services" },
        ])}
      />
      <PageHero
        title="خدمات زیبایی"
        description="درمان‌های تخصصی غیرتهاجمی با prioritی ایمنی و نتیجه طبیعی"
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "خدمات" },
        ]}
      />
      <Section className="pt-2">
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((service) => (
              <Link key={service.id} href={`/services/${service.slug}`}>
                <Card className="overflow-hidden h-full hover:-translate-y-1 transition-transform duration-300 group">
                  <div className="relative h-48">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-500"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <h2 className="text-lg font-bold mb-2">{service.title}</h2>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-7 line-clamp-3">
                      {service.shortDescription}
                    </p>
                    <div className="mt-4 flex justify-between text-sm">
                      <span className="text-rose-600 font-medium">
                        {service.priceRange}
                      </span>
                      <span className="text-zinc-500">{service.duration}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
