import { getDoctors, getServices } from "@/lib/db";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Section } from "@/components/ui/Card";
import { JsonLd } from "@/components/shared/JsonLd";
import { AppointmentForm } from "@/components/appointment/AppointmentForm";

export const metadata = buildMetadata({
  title: "رزرو نوبت",
  description: "رزرو آنلاین نوبت مشاوره و درمان‌های زیبایی کلینیک نیک‌آیین.",
  path: "/appointment",
});

export default async function AppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;
  const [doctors, services] = await Promise.all([getDoctors(), getServices()]);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "رزرو نوبت", path: "/appointment" },
        ])}
      />
      <PageHero
        title="رزرو نوبت آنلاین"
        description="خدمت، تاریخ و ساعت مورد نظر خود را انتخاب کنید"
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "رزرو نوبت" },
        ]}
      />
      <Section className="pt-2">
        <Container>
          <AppointmentForm
            doctors={doctors}
            services={services}
            defaultServiceId={sp.service}
          />
        </Container>
      </Section>
    </>
  );
}
