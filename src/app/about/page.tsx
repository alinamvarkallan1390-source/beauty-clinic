import Image from "next/image";
import { getDoctors } from "@/lib/db";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Card, Section } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/shared/JsonLd";
import { Award, GraduationCap, Medal, Building2 } from "lucide-react";

export const metadata = buildMetadata({
  title: "درباره پزشک",
  description:
    "رزومه، مدارک، افتخارات و معرفی کلینیک دکتر سارا نیک‌آیین، متخصص پوست و زیبایی.",
  path: "/about",
});

export default async function AboutPage() {
  const doctors = await getDoctors();
  const doctor = doctors[0];

  if (!doctor) {
    return (
      <Container className="py-20">
        <p>اطلاعات پزشک یافت نشد.</p>
      </Container>
    );
  }

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "درباره پزشک", path: "/about" },
        ])}
      />
      <PageHero
        title="درباره پزشک"
        description="رزومه کامل، مدارک علمی و معرفی کلینیک"
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "درباره پزشک" },
        ]}
      />

      <Section className="pt-4">
        <Container>
          <div className="grid lg:grid-cols-[360px_1fr] gap-8">
            <Card className="p-6 h-fit sticky top-28">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-5">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover"
                  sizes="360px"
                  priority
                />
              </div>
              <h2 className="text-xl font-bold">{doctor.name}</h2>
              <p className="text-sm text-zinc-500 mt-1">{doctor.title}</p>
              <p className="text-sm text-rose-600 mt-3 font-medium">
                {doctor.experience} سال سابقه تخصصی
              </p>
              <Button href="/appointment" className="w-full mt-6">
                رزرو نوبت با پزشک
              </Button>
            </Card>

            <div className="space-y-6">
              <Card className="p-6 md:p-8">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-rose-500" />
                  معرفی
                </h3>
                <p className="leading-9 text-zinc-600 dark:text-zinc-400">
                  {doctor.bio}
                </p>
              </Card>

              <Card className="p-6 md:p-8">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-rose-500" />
                  مدارک و تحصیلات
                </h3>
                <ul className="space-y-3">
                  {doctor.credentials.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-3 text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Award className="h-5 w-5 text-rose-500" />
                    افتخارات
                  </h3>
                  <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                    {doctor.honors.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </Card>
                <Card className="p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Medal className="h-5 w-5 text-rose-500" />
                    گواهینامه‌ها
                  </h3>
                  <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                    {doctor.certificates.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </Card>
              </div>

              <Card className="p-6 md:p-8">
                <h3 className="text-lg font-bold mb-4">معرفی کلینیک</h3>
                <p className="leading-9 text-zinc-600 dark:text-zinc-400">
                  {doctor.clinicIntro}
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
