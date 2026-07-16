import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getGallery } from "@/lib/db";
import { GalleryManager } from "@/components/admin/GalleryManager";

export default async function AdminGalleryPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");
  return <GalleryManager items={await getGallery()} />;
}
