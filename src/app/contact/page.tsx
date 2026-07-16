import { getSettings } from "@/lib/db";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Card, Section } from "@/components/ui/Card";
import { JsonLd } from "@/components/shared/JsonLd";
import { ContactForm } from "@/components/contact/ContactForm";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const metadata = buildMetadata({
  title: "تماس با ما",
  description: "راه‌های ارتباطی، آدرس و فرم تماس کلینیک زیبایی نیک‌آیین.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", path: "/" },
          { name: "تماس با ما", path: "/contact" },
        ])}
      />
      <PageHero
        title="تماس با ما"
        description="سوالی دارید؟ خوشحال می‌شویم راهنمایی‌تان کنیم"
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "تماس با ما" },
        ]}
      />
      <Section className="pt-2">
        <Container>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <Card className="p-6 space-y-4">
                <div className="flex gap-3">
                  <MapPin className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">آدرس</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {settings.address}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="h-5 w-5 text-rose-500 shrink-0" />
                  <div>
                    <p className="font-medium mb-1">تلفن</p>
                    <a
                      href={`tel:${settings.phone}`}
                      className="text-sm text-zinc-600 dark:text-zinc-400"
                      dir="ltr"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail className="h-5 w-5 text-rose-500 shrink-0" />
                  <div>
                    <p className="font-medium mb-1">ایمیل</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {settings.email}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="h-5 w-5 text-rose-500 shrink-0" />
                  <div>
                    <p className="font-medium mb-1">ساعات کاری</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {settings.workingHours}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-2 overflow-hidden">
                <iframe
                  title="نقشه کلینیک"
                  src={settings.mapEmbed}
                  className="w-full h-64 rounded-2xl border-0"
                  loading="lazy"
                />
              </Card>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-2xl bg-emerald-500 text-white text-sm"
                >
                  واتساپ
                </a>
                <a
                  href={settings.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-2xl bg-sky-500 text-white text-sm"
                >
                  تلگرام
                </a>
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-2xl bg-gradient-to-l from-purple-500 to-pink-500 text-white text-sm"
                >
                  اینستاگرام
                </a>
              </div>
            </div>

            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
