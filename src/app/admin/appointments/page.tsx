import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getAppointments, getDoctors, getServices } from "@/lib/db";
import { AppointmentsManager } from "@/components/admin/AppointmentsManager";

export default async function AdminAppointmentsPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");

  const [appointments, doctors, services] = await Promise.all([
    getAppointments(),
    getDoctors(),
    getServices(),
  ]);

  return (
    <AppointmentsManager
      appointments={appointments}
      doctors={doctors}
      services={services}
    />
  );
}
