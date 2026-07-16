import { getGallery } from "@/lib/db";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Section } from "@/components/ui/Card";
import { JsonLd } from "@/components/shared/JsonLd";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata = buildMetadata({
  title: "گالری",
  description: "گالری تصاویر قبل و بعد درمان و فضای کلینیک زیبایی نیک‌آیین.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const items = await getGallery();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "گالری", path: "/gallery" },
        ])}
      />
      <PageHero
        title="گالری"
        description="نمونه‌کارها، قبل و بعد درمان و فضای کلینیک"
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "گالری" },
        ]}
      />
      <Section className="pt-2">
        <Container>
          <GalleryClient items={items} />
        </Container>
      </Section>
    </>
  );
}
