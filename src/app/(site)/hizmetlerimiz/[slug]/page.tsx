import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { db } from "@/db";
import { services, products } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { renderRichHtml, safeJsonParse } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProductCard } from "@/components/catalog/ProductCard";

export const dynamic = "force-dynamic";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, srv, allServices, sampleProducts] = await Promise.all([
    getSiteSettings(),
    db.select().from(services).where(eq(services.slug, slug)).get(),
    db
      .select()
      .from(services)
      .where(eq(services.status, "active"))
      .orderBy(asc(services.sortOrder)),
    db
      .select()
      .from(products)
      .where(eq(products.status, "active"))
      .limit(4),
  ]);

  if (!srv) notFound();

  const features = safeJsonParse<string[]>(srv.featuresJson, []);
  const siblingServices = allServices.filter(
    (s) => s.pillarTitle === srv.pillarTitle && s.id !== srv.id
  );

  return (
    <>
      <PageBanner
        title={srv.title}
        subtitle={srv.shortDescription || ""}
        badge={srv.pillarTitle.toUpperCase()}
        image={srv.coverImage || "/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp"}
        imageTag="Marinsis Mühendislik & Kurulum"
        breadcrumbs={[
          { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
          { label: srv.title },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-9 shadow-sm">
            <div
              className="rich-content text-sm"
              dangerouslySetInnerHTML={{
                __html: renderRichHtml(srv.contentHtml || srv.shortDescription),
              }}
            />

            {features.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-slate-100 pt-6">
                {features.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2.5 rounded-2xl bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div
              className="rounded-3xl p-6 text-white shadow-xl"
              style={{ backgroundColor: "var(--brand-dark)" }}
            >
              <h3 className="text-lg font-extrabold">
                {srv.title} İçin Teklif Alın
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                Teknenizin boyu ve mevcut altyapısına göre yerinde keşif ve anahtar teslim proje teklifi hazırlayalım.
              </p>
              <div className="mt-5 space-y-2.5">
                <Link
                  href={`/teklif-al?system=${encodeURIComponent(srv.title)}`}
                  className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-3 text-xs font-bold text-white"
                >
                  Özel Teklif Sihirbazı
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="vip-pill-btn w-full border border-white/20 bg-white/10 py-2.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" />
                  {settings.phone}
                </a>
              </div>
            </div>

            {siblingServices.length > 0 ? (
              <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                  İlgili Sistemler
                </h3>
                <div className="space-y-1.5">
                  {siblingServices.map((s) => (
                    <Link
                      key={s.id}
                      href={`/hizmetlerimiz/${s.slug}`}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[var(--brand-primary)] transition"
                    >
                      <span>{s.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>

        {/* Recommended Equipment */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Öne Çıkan Marine Ekipmanları
            </h2>
            <Link
              href="/urunler"
              className="text-xs font-bold text-[var(--brand-primary)] hover:underline"
            >
              Tüm Kataloğu Gör →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sampleProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={{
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
                }}
                showPublicPrices={settings.showPublicPrices}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
