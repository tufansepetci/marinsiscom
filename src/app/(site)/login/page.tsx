import React from "react";
import { getSiteSettings } from "@/lib/settings";
import { AuthPortalClient } from "@/components/auth/AuthPortalClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Üye Girişi — Marinsis",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const [params, settings] = await Promise.all([searchParams, getSiteSettings()]);
  return (
    <AuthPortalClient
      mode="login"
      authorityLabel={settings.authorityLabel}
      authorityNumber={settings.authorityNumber}
      logoDark={settings.logoDark}
      nextUrl={params.next}
    />
  );
}
