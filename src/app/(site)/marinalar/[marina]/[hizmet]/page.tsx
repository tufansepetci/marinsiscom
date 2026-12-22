import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { asc, desc, eq } from "drizzle-orm";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  HelpCircle,
  MapPin,
} from "lucide-react";
import { db } from "@/db";
import { products } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import {
  TURKEY_MARINAS,
  MARINA_SERVICES,
  getMarinaBySlug,
  getMarinaServiceBySlug,
} from "@/lib/marinas";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProductCard } from "@/components/catalog/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ marina: string; hizmet: string }>;
}): Promise<Metadata> {
  const { marina: marinaSlug, hizmet: serviceSlug } = await params;
  const marina = getMarinaBySlug(marinaSlug);
  const service = getMarinaServiceBySlug(serviceSlug);
  if (!marina || !service) return { title: "Sayfa Bulunamadı" };

  return {
    title: `${marina.name} ${service.title} — ${service.brands.slice(0, 3).join(", ")}`,
    description: `${marina.name} (${marina.city}) bölgesinde ${service.title.toLowerCase()}. ${service.brands.join(", ")} yetkili kurulum, yerinde keşif ve 7/24 Marinsis deniz elektroniği teknik servisi.`,
    alternates: {
      canonical: `/marinalar/${marina.slug}/${service.slug}`,
    },
  };
}

export default async function MarinaServiceDetailPage({
  params,
}: {
  params: Promise<{ marina: string; hizmet: string }>;
}) {
  const { marina: marinaSlug, hizmet: serviceSlug } = await params;
  const marina = getMarinaBySlug(marinaSlug);
  const service = getMarinaServiceBySlug(serviceSlug);
  if (!marina || !service) notFound();

  const [settings, allActiveProducts] = await Promise.all([
    getSiteSettings(),
    db
      .select()
      .from(products)
      .where(eq(products.status, "active"))
      .orderBy(desc(products.featured), asc(products.sortOrder)),
  ]);

  const matchingProducts = allActiveProducts
    .filter(
      (p) =>
        service.brands.includes(p.brand) ||
        service.categories.includes(p.primaryCategory)
    )
    .slice(0, 8);

  const displayProducts =
    matchingProducts.length > 0 ? matchingProducts : allActiveProducts.slice(0, 4);

  const otherServices = MARINA_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 6);
  const otherMarinas = TURKEY_MARINAS.filter((m) => m.slug !== marina.slug).slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${marina.name} ${service.title}`,
        description: `${marina.name} (${marina.city}) — ${service.summary}`,
        provider: {
          "@type": "LocalBusiness",
          name: "Marinsis Marine Electronic Systems",
          telephone: settings.phone,
          email: settings.email,
        },
        areaServed: {
          "@type": "Place",
          name: `${marina.name}, ${marina.city}`,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: `${marina.shortName}: ${f.q}`,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Anasayfa", item: "https://marinsis.com/" },
          { "@type": "ListItem", position: 2, name: "Marinalar", item: "https://marinsis.com/marinalar" },
          { "@type": "ListItem", position: 3, name: marina.name, item: `https://marinsis.com/marinalar/${marina.slug}` },
          { "@type": "ListItem", position: 4, name: service.shortTitle, item: `https://marinsis.com/marinalar/${marina.slug}/${service.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageBanner
        title={`${marina.name} ${service.title}`}
        subtitle={`${marina.city} bölgesinde ${service.summary}`}
        badge={`${marina.name.toUpperCase()} · ${marina.serviceTier.toUpperCase()}`}
        image="/uploads/marinsis/2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg"
        imageTag={`${marina.shortName} · ${marina.responseTime}`}
        breadcrumbs={[
          { label: "Marinalar", href: "/marinalar" },
          { label: marina.name, href: `/marinalar/${marina.slug}` },
          { label: service.shortTitle },
        ]}
        pills={[...service.brands.slice(0, 4), marina.responseTime]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Deliverables + Concierge Sidebar */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-sm space-y-6">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                YERİNDE TEKNİK UYGULAMA KAPSAMI
              </span>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-slate-900">
                {marina.name} İçin {service.shortTitle} Çözümlerimiz
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                <strong>Marinsis</strong> Bodrum merkezli mühendislik ekibi olarak, <strong>{marina.name}</strong> ({marina.city}) içinde bağlı motoryat, yelkenli, gulet ve süperyatlara {service.brands.join(", ")} markalarında orijinal ürün tedariki, yerinde keşif, temiz marin kablolama ve devreye alma hizmeti sunuyoruz.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.deliverables.map((d) => (
                <div
                  key={d}
                  className="flex items-start gap-2.5 rounded-2xl bg-slate-50 p-4 text-xs font-semibold text-slate-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                  <span>{d}</span>
                </div>
              ))}
            </div>

            {/* GEO Structured Q&A Block */}
            {service.faqs.length > 0 ? (
              <div className="border-t border-slate-100 pt-6">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-4">
                  <HelpCircle className="h-4 w-4 text-[var(--brand-primary)]" />
                  Sık Sorulan Teknik Sorular ({marina.shortName})
                </div>
                <div className="space-y-3">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
                    >
                      <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                        {faq.q}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside
            className="lg:col-span-4 rounded-3xl p-6 text-white shadow-xl flex flex-col justify-between"
            style={{ backgroundColor: "var(--brand-dark)" }}
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
                <MapPin className="h-3.5 w-3.5" />
                {marina.name}
              </div>
              <h3 className="mt-2 text-lg font-extrabold">
                {service.shortTitle} İçin Hemen Keşif &amp; Teklif Alın
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                {marina.responseTime}. Teknenizin boyu ve marka tercihine göre yerinde keşif ile net proje fiyatı sunuyoruz.
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {service.brands.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <Link
                href={`/teklif-al?marina=${encodeURIComponent(marina.name)}&system=${encodeURIComponent(service.title)}`}
                className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-3 text-xs font-bold text-white"
              >
                {marina.shortName} İçin Teklif Oluştur
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="vip-pill-btn border border-white/20 bg-white/10 py-2.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Ara
                </a>
                <a
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vip-pill-btn bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Live Matching Products from Catalog */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                İLGİLİ KATALOG EKİPMANLARI
              </span>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
                {service.shortTitle} İçin Önerilen Ürünler ({displayProducts.length})
              </h2>
            </div>
            <Link
              href="/urunler"
              className="text-xs font-bold text-[var(--brand-primary)] hover:underline"
            >
              Tüm Kataloğu İncele →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayProducts.map((p) => (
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

        {/* Internal SEO Cross-Linking Mesh */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-extrabold text-slate-900 mb-3">
              {marina.name} Diğer Hizmetlerimiz
            </h3>
            <div className="flex flex-wrap gap-2">
              {otherServices.map((os) => (
                <Link
                  key={os.slug}
                  href={`/marinalar/${marina.slug}/${os.slug}`}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition"
                >
                  {os.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-extrabold text-slate-900 mb-3">
              Diğer Marinalarda {service.shortTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {otherMarinas.map((om) => (
                <Link
                  key={om.slug}
                  href={`/marinalar/${om.slug}/${service.slug}`}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition"
                >
                  {om.shortName} {service.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
