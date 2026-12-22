import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { asc, desc, eq } from "drizzle-orm";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Anchor,
  Phone,
  Award,
  Sparkles,
} from "lucide-react";
import { db } from "@/db";
import { products } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import {
  TURKEY_MARINAS,
  MARINA_SERVICES,
  getMarinaBySlug,
} from "@/lib/marinas";
import { getYachtBrandBySlug, type YachtBrandProfile } from "@/lib/yacht-brands";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProductCard } from "@/components/catalog/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ marina: string }>;
}): Promise<Metadata> {
  const { marina: marinaSlug } = await params;
  const marina = getMarinaBySlug(marinaSlug);
  if (!marina) return { title: "Marina Bulunamadı" };

  return {
    title: `${marina.name} Yat Elektroniği, Ses Sistemi, Kamera & Otomasyon Servisi`,
    description: `${marina.name} (${marina.city}) için Marinsis yerinde deniz elektroniği, Rockford Fosgate, JL Audio, Yamaha, Control4, Crestron, FLIR, Axis, Ajax alarm, Raymarine Axiom, Simrad ve Starlink kurulum servisi.`,
    alternates: {
      canonical: `/marinalar/${marina.slug}`,
    },
  };
}

export default async function MarinaDetailPage({
  params,
}: {
  params: Promise<{ marina: string }>;
}) {
  const { marina: marinaSlug } = await params;
  const marina = getMarinaBySlug(marinaSlug);
  if (!marina) notFound();

  const [settings, featuredProducts] = await Promise.all([
    getSiteSettings(),
    db
      .select()
      .from(products)
      .where(eq(products.status, "active"))
      .orderBy(desc(products.featured), asc(products.sortOrder))
      .limit(8),
  ]);

  const nearbyMarinas = TURKEY_MARINAS.filter((m) => m.slug !== marina.slug).slice(0, 6);
  const marinaYachtBrands = (marina.commonYachtBrands || [])
    .map((slug) => getYachtBrandBySlug(slug))
    .filter((b): b is YachtBrandProfile => Boolean(b));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: `Marinsis — ${marina.name} Deniz Elektroniği Servisi`,
        description: marina.summary,
        telephone: settings.phone,
        email: settings.email,
        areaServed: {
          "@type": "Place",
          name: `${marina.name}, ${marina.city}`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: settings.address,
          addressLocality: "Bodrum",
          addressRegion: "Muğla",
          addressCountry: "TR",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Anasayfa", item: "https://marinsis.com/" },
          { "@type": "ListItem", position: 2, name: "Marinalar", item: "https://marinsis.com/marinalar" },
          { "@type": "ListItem", position: 3, name: marina.name, item: `https://marinsis.com/marinalar/${marina.slug}` },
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
        title={`${marina.name} — Deniz Elektroniği & VIP Yat Servisi`}
        subtitle={marina.summary}
        badge={`${marina.regionGroup.toUpperCase()} · ${marina.serviceTier.toUpperCase()}`}
        image="/uploads/marinsis/projects/joy-70m-feadship.jpg"
        imageTag={`${marina.name} · ${marina.responseTime}`}
        breadcrumbs={[
          { label: "Marinalar", href: "/marinalar" },
          { label: marina.name },
        ]}
        pills={[marina.city, marina.responseTime, marina.maxLength]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* GEO Answer-First Executive Summary Block */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-sm">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
              {marina.name.toUpperCase()} YERİNDE MÜHENDİSLİK ÖZETİ
            </div>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-slate-900">
              {marina.name} İçin Neden Marinsis?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              2000 yılından beri Bodrum merkezli <strong>Marinsis / BilCELL</strong> ekibi, <strong>{marina.name}</strong> ({marina.city}) bölgesindeki motoryat, yelkenli, katamaran, gulet ve süperyatlara yerinde keşif, orijinal ekipman tedariki, montaj ve satış sonrası teknik servis sunmaktadır.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {marina.localHighlights.map((hl) => (
                <div
                  key={hl}
                  className="flex items-start gap-2.5 rounded-2xl bg-slate-50 p-3.5 font-semibold text-slate-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
            {marina.nearbyReference ? (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs">
                  <Award className="h-5 w-5 text-[var(--brand-accent)] shrink-0" />
                  <span>
                    Bölge Referansımız: <strong>{marina.nearbyReference.title}</strong>
                  </span>
                </div>
                <Link
                  href={`/projelerimiz/${marina.nearbyReference.slug}`}
                  className="text-xs font-bold text-[var(--brand-primary)] hover:underline shrink-0"
                >
                  Proje Dosyasını Gör →
                </Link>
              </div>
            ) : null}
          </div>

          <aside
            className="lg:col-span-4 rounded-3xl p-6 text-white shadow-xl flex flex-col justify-between"
            style={{ backgroundColor: "var(--brand-dark)" }}
          >
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
                HIZLI SERVİS &amp; KEŞİF
              </div>
              <h3 className="mt-2 text-lg font-extrabold">
                {marina.shortName} Tekneniz İçin Keşif Planlayın
              </h3>
              <div className="mt-4 space-y-2.5 text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[var(--brand-primary)]" />
                  <span>{marina.responseTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Anchor className="h-4 w-4 text-[var(--brand-accent)]" />
                  <span>{marina.maxLength}</span>
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-2.5">
              <Link
                href={`/teklif-al?marina=${encodeURIComponent(marina.name)}`}
                className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-3 text-xs font-bold text-white"
              >
                {marina.shortName} İçin Teklif Al
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="vip-pill-btn w-full border border-white/20 bg-white/10 py-2.5 text-xs font-bold text-white hover:bg-white/20"
              >
                <Phone className="h-3.5 w-3.5" />
                {settings.phone}
              </a>
            </div>
          </aside>
        </div>

        {/* Marina Yacht Fleet & Audio Systems Intelligence Block */}
        {marinaYachtBrands.length > 0 ? (
          <div className="rounded-3xl border border-slate-200/85 bg-white p-7 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                  FİLO &amp; SES SİSTEMİ ANALİZİ
                </span>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
                  {marina.name} Bölgesinde En Sık Servis Verdiğimiz Yat Markaları &amp; Ses Sistemleri
                </h2>
              </div>
              <Link
                href="/yat-markalari"
                className="text-xs font-bold text-[var(--brand-primary)] hover:underline shrink-0"
              >
                Tüm 18 Yat Markası Analizi →
              </Link>
            </div>

            {marina.typicalAudioSystems?.length ? (
              <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mr-1">
                  Yaygın Ses &amp; AV Altyapıları:
                </span>
                {marina.typicalAudioSystems.map((sys) => (
                  <span
                    key={sys}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-800"
                  >
                    {sys}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {marinaYachtBrands.map((yb) => (
                <Link
                  key={yb.slug}
                  href={`/yat-markalari/${yb.slug}`}
                  className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 hover:border-[var(--brand-primary)] hover:bg-white hover:shadow-sm transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-slate-900 group-hover:text-[var(--brand-primary)] transition">
                      {yb.name}
                    </span>
                    <span className="rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {yb.segment}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-600 line-clamp-2">
                    OEM: {yb.oemAudioSystems[0]}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--brand-primary)]">
                    Marka &amp; Ses Rehberini İncele
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="rounded-2xl bg-slate-900 p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="text-xs leading-relaxed text-white/85">
                <strong className="text-white">Kaptan, Miço veya Yat Konsiyerj Firması mısınız?</strong>{" "}
                Marinsis × BilCELL 25+ yıllık Bodrum mühendislik gücüyle {marina.shortName} teknelerine 7/24 öncelikli acil elektronik destek sağlıyoruz.
              </div>
              <Link
                href="/kaptan-ve-konsiyerj"
                className="vip-pill-btn bg-[var(--brand-primary)] px-4 py-2 text-xs font-bold text-white shrink-0"
              >
                Kaptan &amp; Konsiyerj Hattı
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ) : null}

        {/* All 12 Marina-Specific SEO/GEO Services */}
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
            {marina.name.toUpperCase()} UZMANLIK MODÜLLERİ
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 mb-6">
            {marina.name} Bölgesinde Sunduğumuz Hizmetler ({MARINA_SERVICES.length})
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MARINA_SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/marinalar/${marina.slug}/${srv.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--brand-primary)] hover:shadow-md"
              >
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-[var(--brand-primary)] transition">
                    {marina.shortName} {srv.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                    {srv.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {srv.brands.slice(0, 4).map((b) => (
                      <span
                        key={b}
                        className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-primary)]">
                  Detayları &amp; Ürünleri Gör
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Equipment */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              {marina.shortName} İçin En Çok Tercih Edilen Ekipmanlar
            </h2>
            <Link
              href="/urunler"
              className="text-xs font-bold text-[var(--brand-primary)] hover:underline"
            >
              Tüm Kataloğu Gör →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((p) => (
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

        {/* Nearby Marinas Cross-Links */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-extrabold text-slate-900 mb-3">
            Diğer Ege &amp; Türkiye Marina Servis Noktalarımız
          </h3>
          <div className="flex flex-wrap gap-2">
            {nearbyMarinas.map((nm) => (
              <Link
                key={nm.slug}
                href={`/marinalar/${nm.slug}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition"
              >
                {nm.name} ({nm.city})
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
