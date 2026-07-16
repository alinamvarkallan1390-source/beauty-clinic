import { Hero } from "@/components/home/Hero";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { AboutPreview } from "@/components/home/AboutPreview";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ArticlesPreview } from "@/components/home/ArticlesPreview";
import { CTA } from "@/components/home/CTA";
import {
  getArticles,
  getDoctors,
  getGallery,
  getServices,
  getSettings,
} from "@/lib/db";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "خانه",
  path: "/",
});

export default async function HomePage() {
  const [settings, services, doctors, gallery, articles] = await Promise.all([
    getSettings(),
    getServices(),
    getDoctors(),
    getGallery(),
    getArticles(),
  ]);

  const featured = services
    .filter((s) => s.featured)
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .slice(0, 6);

  const published = articles
    .filter((a) => a.published)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 3);

  return (
    <>
      <Hero
        title={settings.heroTitle}
        subtitle={settings.heroSubtitle}
        image={settings.heroImage}
      />
      <ServicesPreview services={featured} />
      {doctors[0] && <AboutPreview doctor={doctors[0]} />}
      <GalleryPreview items={gallery} />
      <ArticlesPreview articles={published} />
      <CTA />
    </>
  );
}
