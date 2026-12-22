import React from "react";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { getSession } from "@/lib/auth";
import { PageBanner } from "@/components/layout/PageBanner";
import { QuoteWizardClient } from "@/components/quote/QuoteWizardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Özel Sistem & Proje Teklif Sihirbazı",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ system?: string; product?: string; marina?: string }>;
}) {
  const [params, settings, session] = await Promise.all([
    searchParams,
    getSiteSettings(),
    getSession(),
  ]);

  let initialProductTitle: string | undefined;
  if (params.product) {
    const found = await db
      .select({ title: products.title })
      .from(products)
      .where(eq(products.slug, params.product))
      .get();
    if (found) initialProductTitle = found.title;
  }

  return (
    <>
      <PageBanner
        title="Özel Marine Sistem & Teklif Sihirbazı"
        subtitle="Tekne tipinizi, boyunuzu, istediğiniz sistem paketlerini ve sepetinizdeki ekipmanları seçin; Bodrum mühendislik ekibimiz size özel proje teklifi hazırlasın."
        badge="FİYAT GİZLİ VIP PROJELENDİRME"
        image="/uploads/marinsis/2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg"
        imageTag="24 Saatte Şeffaf Teklif"
        breadcrumbs={[{ label: "Teklif Al" }]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <QuoteWizardClient
          phone={settings.phone}
          whatsapp={settings.whatsapp}
          authorityLabel={settings.authorityLabel}
          authorityNumber={settings.authorityNumber}
          initialSystem={params.system}
          initialProductTitle={initialProductTitle}
          initialMarina={params.marina}
          defaultUser={session ? { name: session.name, email: session.email } : null}
        />
      </section>
    </>
  );
}
