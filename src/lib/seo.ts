import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";

const defaultTitle = "کلینیک زیبایی نیک‌آیین | متخصص پوست و زیبایی";
const defaultDescription =
  "کلینیک تخصصی پوست و زیبایی با خدمات بوتاکس، فیلر، هایفو، لیزر و جوانسازی تحت نظر پزشک متخصص.";

export function buildMetadata({
  title,
  description,
  path = "",
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
} = {}): Metadata {
  const fullTitle = title ? `${title} | کلینیک زیبایی نیک‌آیین` : defaultTitle;
  const desc = description || defaultDescription;
  const url = absoluteUrl(path);
  const ogImage = image || absoluteUrl("/og-default.jpg");

  return {
    title: fullTitle,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: "کلینیک زیبایی نیک‌آیین",
      locale: "fa_IR",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "کلینیک زیبایی نیک‌آیین",
    url: absoluteUrl("/"),
    telephone: "+982191002020",
    address: {
      "@type": "PostalAddress",
      addressLocality: "تهران",
      addressCountry: "IR",
      streetAddress: "الهیه، خیابان فرشته، پلاک ۱۲",
    },
    medicalSpecialty: "Dermatology",
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
