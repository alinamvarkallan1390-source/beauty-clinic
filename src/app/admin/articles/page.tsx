import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getArticles } from "@/lib/db";
import { ArticlesManager } from "@/components/admin/ArticlesManager";

export default async function AdminArticlesPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");
  return <ArticlesManager articles={await getArticles()} />;
}
