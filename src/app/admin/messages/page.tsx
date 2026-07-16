import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getMessages } from "@/lib/db";
import { MessagesManager } from "@/components/admin/MessagesManager";

export default async function AdminMessagesPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");
  const messages = await getMessages();
  return <MessagesManager messages={messages} />;
}
