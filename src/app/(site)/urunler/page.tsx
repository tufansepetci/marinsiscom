import React from "react";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { PageBanner } from "@/components/layout/PageBanner";
import { CatalogClient } from "@/components/catalog/CatalogClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Ürün Kataloğu — Simrad, B&G, Lowrance",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string; category?: string }>;
}) {
  const [params, settings, allProducts] = await Promise.all([
    searchParams,
    getSiteSettings(),
    db
      .select()
      .from(products)
      .where(eq(products.status, "active"))
      .orderBy(desc(products.featured), asc(products.sortOrder)),
  ]);

  const brands = Array.from(new Set(allProducts.map((p) => p.brand))).sort();
  const categories = Array.from(
    new Set(allProducts.map((p) => p.primaryCategory))
  ).sort();

  return (
    <>
      <PageBanner
        title="Marine Elektronik Ürün Kataloğu"
        subtitle="Simrad, B&G, Lowrance, Raymarine Axiom, Rockford Fosgate, JL Audio, Control4, Crestron, Yamaha, Marantz, Denon, DALI, FLIR, Axis, Ajax ve Starlink Maritime ürünlerini inceleyin; Teklif Sepetine ekleyerek özel proje fiyatı alın."
        badge="YETKİLİ TEDARİK KATALOĞU"
        image="/uploads/marinsis/2021/11/simradnssevo3s.webp"
        imageTag={`${allProducts.length}+ Orijinal Marine Ekipman`}
        breadcrumbs={[{ label: "Ürün Kataloğu" }]}
        pills={["Simrad & B&G", "Raymarine Axiom", "Rockford & JL Audio", "Control4 & Crestron", "FLIR & Axis"]}
      />

      <CatalogClient
        products={allProducts.map((p) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          sku: p.sku || "",
          brand: p.brand,
          primaryCategory: p.primaryCategory,
          shortDescription: p.shortDescription || "",
          coverImage: p.coverImage || "",
          price: p.price,
          currency: p.currency,
          status: p.status,
        }))}
        brands={brands}
        categories={categories}
        showPublicPrices={settings.showPublicPrices}
        initialBrand={params.brand || "Tümü"}
        initialCategory={params.category || "Tümü"}
      />
    </>
  );
}
