import React from "react";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { products, services, partnerBrands } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { getSession } from "@/lib/auth";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteMotionLayer } from "@/components/motion/SiteMotionLayer";
import { CookieConsentBanner } from "@/components/legal/CookieConsentBanner";
import { QuoteCartDrawer } from "@/components/cart/QuoteCartDrawer";
import { MarineAIAdvisorLoader } from "@/components/ai/MarineAIAdvisorLoader";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, session, allServices, allProducts, allBrands] =
    await Promise.all([
      getSiteSettings(),
      getSession(),
      db
        .select({
          id: services.id,
          title: services.title,
          slug: services.slug,
          pillarTitle: services.pillarTitle,
          shortDescription: services.shortDescription,
          coverImage: services.coverImage,
        })
        .from(services)
        .where(eq(services.status, "active"))
        .orderBy(asc(services.sortOrder)),
      db
        .select({
          id: products.id,
          title: products.title,
          slug: products.slug,
          sku: products.sku,
          brand: products.brand,
          primaryCategory: products.primaryCategory,
          coverImage: products.coverImage,
        })
        .from(products)
        .where(eq(products.status, "active"))
        .orderBy(desc(products.featured), asc(products.sortOrder)),
      db
        .select({ name: partnerBrands.name })
        .from(partnerBrands)
        .orderBy(asc(partnerBrands.sortOrder)),
    ]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        settings={settings}
        session={session}
        services={allServices.map((s) => ({
          ...s,
          shortDescription: s.shortDescription || "",
          coverImage: s.coverImage || "/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp",
        }))}
        products={allProducts.map((p) => ({
          ...p,
          sku: p.sku || "",
          coverImage: p.coverImage || "/uploads/marinsis/2021/11/simradnssevo3s.webp",
        }))}
      />
      <main className="flex-1">
        <SiteMotionLayer>{children}</SiteMotionLayer>
      </main>
      <SiteFooter
        settings={settings}
        brandNames={allBrands.map((b) => b.name)}
      />
      <QuoteCartDrawer />
      <CookieConsentBanner enabled={settings.showCookieBanner} />
      <MarineAIAdvisorLoader />
    </div>
  );
}
