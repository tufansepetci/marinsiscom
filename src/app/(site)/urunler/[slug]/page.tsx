import React from "react";
import { notFound } from "next/navigation";
import { and, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { safeJsonParse, renderRichHtml } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProductDetailClient } from "@/components/catalog/ProductDetailClient";
import { ProductCard } from "@/components/catalog/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, product] = await Promise.all([
    getSiteSettings(),
    db.select().from(products).where(eq(products.slug, slug)).get(),
  ]);

  if (!product) notFound();

  const related = await db
    .select()
    .from(products)
    .where(and(eq(products.brand, product.brand), ne(products.id, product.id)))
    .limit(4);

  const gallery = safeJsonParse<string[]>(product.galleryJson, []);
  if (gallery.length === 0 && product.coverImage) gallery.push(product.coverImage);
  const specs = safeJsonParse<Array<{ label: string; value: string }>>(
    product.specsJson,
    []
  );

  return (
    <>
      <PageBanner
        title={product.title}
        subtitle={`${product.brand} · ${product.primaryCategory} — Marinsis yetkili tedarik ve montaj çözümleri.`}
        badge={`${product.brand.toUpperCase()} MARINE ELECTRONICS`}
        image={product.coverImage || "/uploads/marinsis/2021/11/simradnssevo3s.webp"}
        imageTag={product.sku ? `SKU: ${product.sku}` : product.brand}
        breadcrumbs={[
          { label: "Ürün Kataloğu", href: "/urunler" },
          { label: product.title },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <ProductDetailClient
          product={{
            id: product.id,
            title: product.title,
            slug: product.slug,
            sku: product.sku || "",
            brand: product.brand,
            primaryCategory: product.primaryCategory,
            shortDescription: product.shortDescription || "",
            price: product.price,
            currency: product.currency,
          }}
          gallery={gallery}
          logoDark={settings.logoDark}
          showPublicPrices={settings.showPublicPrices}
          phone={settings.phone}
        />

        {/* Specs & Rich Description */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900 mb-4">
              Teknik Açıklama &amp; Genel Bakış
            </h2>
            <div
              className="rich-content text-sm"
              dangerouslySetInnerHTML={{
                __html: renderRichHtml(
                  product.descriptionHtml || product.shortDescription
                ),
              }}
            />
          </div>

          <div className="lg:col-span-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h2 className="text-base font-extrabold text-slate-900 mb-4">
              Ürün Künyesi
            </h2>
            <dl className="divide-y divide-slate-100 text-xs">
              {specs.map((sp, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 gap-3">
                  <dt className="text-slate-500 font-medium">{sp.label}</dt>
                  <dd className="font-bold text-slate-900 text-right">{sp.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 ? (
          <div className="mt-14">
            <h2 className="text-xl font-extrabold text-slate-900 mb-6">
              Benzer {product.brand} Ekipmanları
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <ProductCard
                  key={r.id}
                  product={{
                    id: r.id,
                    title: r.title,
                    slug: r.slug,
                    sku: r.sku || "",
                    brand: r.brand,
                    primaryCategory: r.primaryCategory,
                    shortDescription: r.shortDescription || "",
                    coverImage: r.coverImage || "",
                    price: r.price,
                    currency: r.currency,
                    status: r.status,
                  }}
                  showPublicPrices={settings.showPublicPrices}
                />
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}
