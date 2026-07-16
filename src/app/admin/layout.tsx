import { getSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Login page renders without shell; shell used by child layouts where needed
  // We detect via a simple approach: children of login don't need shell.
  // Using a client path check inside shell already hides public header.
  // For login page we skip shell by checking session absence is ok.
  const session = await getSession();

  // Always wrap with shell if session exists; login page has its own full-screen UI
  // and will be nested — we use a marker via path in shell. Simpler: always pass through
  // and let login page be full-bleed without shell by conditional in a client wrapper.

  if (!session) {
    return <>{children}</>;
  }

  return <AdminShell userName={session.name}>{children}</AdminShell>;
}
