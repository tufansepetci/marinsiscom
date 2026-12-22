import React from "react";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settings";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [admin, settings] = await Promise.all([requireAdmin(), getSiteSettings()]);
  if (!admin) {
    redirect("/login?next=/admin");
  }

  return (
    <AdminShell
      adminName={admin.name}
      logoDark={settings.logoDark}
      authorityLabel={settings.authorityLabel}
      authorityNumber={settings.authorityNumber}
    >
      {children}
    </AdminShell>
  );
}
