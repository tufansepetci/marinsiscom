import React from "react";
import { getSiteSettings } from "@/lib/settings";
import { AuthPortalClient } from "@/components/auth/AuthPortalClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Üye Kaydı — Marinsis",
};

export default async function RegisterPage() {
  const settings = await getSiteSettings();
  return (
    <AuthPortalClient
      mode="register"
      authorityLabel={settings.authorityLabel}
      authorityNumber={settings.authorityNumber}
      logoDark={settings.logoDark}
    />
  );
}
