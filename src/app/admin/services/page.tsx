import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getServices } from "@/lib/db";
import { ServicesManager } from "@/components/admin/ServicesManager";

export default async function AdminServicesPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");
  return <ServicesManager services={await getServices()} />;
}
