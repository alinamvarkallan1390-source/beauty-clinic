import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getUsers } from "@/lib/db";
import { Card } from "@/components/ui/Card";

export default async function AdminUsersPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");
  const users = await getUsers();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">کاربران</h1>
      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500">
            <tr>
              <th className="text-right p-3">نام</th>
              <th className="text-right p-3">ایمیل</th>
              <th className="text-right p-3">نقش</th>
              <th className="text-right p-3">تلفن</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-zinc-100 dark:border-zinc-800">
                <td className="p-3">{u.name}</td>
                <td className="p-3" dir="ltr">
                  {u.email}
                </td>
                <td className="p-3">{u.role}</td>
                <td className="p-3" dir="ltr">
                  {u.phone || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
