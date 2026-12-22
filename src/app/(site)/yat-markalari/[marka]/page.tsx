import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { asc, desc, eq } from "drizzle-orm";
import {
  ArrowRight,
  CheckCircle2,
  Volume2,
  AlertTriangle,
  Sparkles,
  Phone,
  MessageCircle,
  MapPin,
  HelpCircle,
  Award,
  Compass,
} from "lucide-react";
import { db } from "@/db";
import { products, projects } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { YACHT_BRANDS, getYachtBrandBySlug } from "@/lib/yacht-brands";
import { getMarinaBySlug, type MarinaInfo } from "@/lib/marinas";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProductCard } from "@/components/catalog/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ marka: string }>;
}): Promise<Metadata> {
  const { marka } = await params;
  const brand = getYachtBrandBySlug(marka);
  if (!brand) return { title: "Yat Markası Bulunamadı" };

  return {
    title: `${brand.name} Ses Sistemi, Otomasyon & Elektronik Servisi — Yalıkavak, Bodrum, Turunç`,
    description: `${brand.name} (${brand.popularModels.slice(0, 3).join(", ")}) için fabrika çıkışı OEM ses & elektronik analizi, JL Audio, Rockford Fosgate, Control4, Simrad, B&G yükseltme ve Marinsis × BilCELL 7/24 Ege marina servisi.`,
    keywords: [
      brand.name,
      `${brand.shortName} ses sistemi`,
      `${brand.shortName} elektronik servisi Bodrum`,
      `${brand.shortName} Yalıkavak Marina`,
      `${brand.shortName} Turunç Marina`,
      ...brand.englishKeywords,
    ],
    alternates: {
      canonical: `/yat-markalari/${brand.slug}`,
    },
  };
}

export default async function YachtBrandDetailPage({
  params,
}: {
  params: Promise<{ marka: string }>;
}) {
  const { marka } = await params;
  const brand = getYachtBrandBySlug(marka);
  if (!brand) notFound();

  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://marinsis.com").replace(/\/$/, "");

  const [settings, allActiveProducts, relatedProject] = await Promise.all([
    getSiteSettings(),
    db
      .select()
      .from(products)
      .where(eq(products.status, "active"))
      .orderBy(desc(products.featured), asc(products.sortOrder)),
    brand.relatedProjectSlug
      ? db
          .select()
          .from(projects)
          .where(eq(projects.slug, brand.relatedProjectSlug))
          .get()
      : Promise.resolve(undefined),
  ]);

  const matchingProducts = allActiveProducts
    .filter((p) => brand.matchingProductBrands.includes(p.brand))
    .slice(0, 8);
  const displayProducts =
    matchingProducts.length > 0 ? matchingProducts : allActiveProducts.slice(0, 4);

  const priorityMarinas = brand.primaryMarinas
    .map((slug) => getMarinaBySlug(slug))
    .filter((m): m is MarinaInfo => Boolean(m));

  const otherBrands = YACHT_BRANDS.filter((b) => b.slug !== brand.slug).slice(0, 8);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${brand.name} Ses Sistemi, Otomasyon ve Deniz Elektroniği Servisi`,
        description: brand.summary,
        serviceType: "Marine Electronics, Yacht Audio & Automation Engineering",
        provider: {
          "@type": "LocalBusiness",
          name: "Marinsis Marine Electronic Systems (By BilCELL)",
          telephone: settings.phone,
          email: settings.email,
          sameAs: ["https://marinsis.com", "https://bilcell.com"],
        },
        areaServed: priorityMarinas.map((m) => ({
          "@type": "Place",
          name: `${m.name}, ${m.city}`,
        })),
        knowsAbout: [
          brand.name,
          ...brand.popularModels,
          ...brand.matchingProductBrands,
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: brand.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Anasayfa", item: `${baseUrl}/` },
          { "@type": "ListItem", position: 2, name: "Yat Markaları", item: `${baseUrl}/yat-markalari` },
          { "@type": "ListItem", position: 3, name: brand.name, item: `${baseUrl}/yat-markalari/${brand.slug}` },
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
        title={`${brand.name} — Ses Sistemi, Otomasyon & Elektronik Servisi`}
        subtitle={brand.summary}
        badge={`${brand.segment.toUpperCase()} · ${brand.origin.toUpperCase()}`}
        image={
          relatedProject?.coverImage ||
          "/uploads/marinsis/projects/joy-70m-feadship.jpg"
        }
        imageTag={`${brand.shortName} · Marinsis × BilCELL`}
        breadcrumbs={[
          { label: "Yat Markaları", href: "/yat-markalari" },
          { label: brand.name },
        ]}
        pills={[
          ...brand.popularModels.slice(0, 3),
          "Yalıkavak · Bodrum · Turunç",
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Answer-First GEO Executive Brief + Sticky Concierge Sidebar */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-3xl border border-slate-200/85 bg-white p-7 sm:p-9 shadow-sm space-y-5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                <Sparkles className="h-3.5 w-3.5" />
                {brand.name.toUpperCase()} MÜHENDİSLİK &amp; KAPTAN ÖZETİ
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {brand.name} Tekneniz İçin Ege Bölgesinin En Kapsamlı Elektronik &amp; Ses Desteği
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {brand.captainNote} 2000 yılından beri Bodrum&apos;da <strong>BilCELL</strong> ve{" "}
                <strong>Marinsis</strong> markalarıyla yürüttüğümüz saha mühendisliği sayesinde{" "}
                <strong>{brand.name}</strong> yat sahipleri, kaptanlar, miçolar ve yat konsiyerj
                firmaları için tek muhatapla arıza giderme, yedek parça ve anahtar teslim refit sunuyoruz.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {brand.popularModels.map((model) => (
                  <span
                    key={model}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-700"
                  >
                    {model}
                  </span>
                ))}
              </div>

              {relatedProject ? (
                <div className="rounded-2xl bg-slate-900 p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs">
                    <Award className="h-5 w-5 text-[var(--brand-accent)] shrink-0" />
                    <span>
                      Aktif Referans Projemiz: <strong>{relatedProject.title}</strong>
                    </span>
                  </div>
                  <Link
                    href={`/projelerimiz/${relatedProject.slug}`}
                    className="text-xs font-bold text-[var(--brand-primary)] hover:underline shrink-0"
                  >
                    Proje Dosyasını İncele →
                  </Link>
                </div>
              ) : null}
            </div>

            {/* 3-Part OEM Audio / Aegean Faults / Upgrades Matrix */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200/85 bg-white p-6 shadow-sm space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  <Volume2 className="h-4 w-4 text-[var(--brand-primary)]" />
                  Fabrika Çıkışı (OEM) Ses &amp; Elektronik
                </div>
                <ul className="space-y-2 text-xs text-slate-600">
                  {[...brand.oemAudioSystems, ...brand.oemNavAndAutomation].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200/85 bg-white p-6 shadow-sm space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  Ege Koşullarında Sık Görülen Arızalar
                </div>
                <ul className="space-y-2 text-xs text-slate-600">
                  {brand.commonAegeanIssues.map((issue) => (
                    <li key={issue} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/85 bg-white p-6 sm:p-7 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                <Compass className="h-4 w-4" />
                Marinsis × BilCELL {brand.shortName} Yükseltme (Upgrade) &amp; Refit Paketleri
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {brand.recommendedUpgrades.map((upg) => (
                  <div
                    key={upg}
                    className="flex items-start gap-2.5 rounded-2xl bg-slate-50 p-4 text-xs font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                    <span>{upg}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky VIP Concierge Sidebar */}
          <aside
            className="lg:col-span-4 rounded-3xl p-6 sm:p-7 text-white shadow-xl flex flex-col justify-between"
            style={{ backgroundColor: "var(--brand-dark)" }}
          >
            <div className="space-y-4">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
                MARİNSİS × BİLCELL 7/24 DESTEK
              </div>
              <h3 className="text-xl font-extrabold">
                {brand.shortName} Tekneniz İçin Yerinde Keşif &amp; Servis Planlayın
              </h3>
              <p className="text-xs leading-relaxed text-white/75">
                Yat sahibi, kaptan, başmühendis, miço veya konsiyerj acentesi olarak tek mesajla
                Yalıkavak, Milta Bodrum, Turunç, Didim, Göcek ve Marmaris&apos;e mobil mühendislik
                ekibi talep edebilirsiniz.
              </p>

              <div className="border-t border-white/10 pt-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/55 mb-2">
                  Öncelikli Servis Marinaları
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {priorityMarinas.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/marinalar/${m.slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary)]/25 transition"
                    >
                      <MapPin className="h-3 w-3 text-[var(--brand-primary)]" />
                      {m.shortName}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/55 mb-1.5">
                  International Captain &amp; Crew Keywords
                </div>
                <p className="text-[11px] text-white/65 leading-relaxed">
                  {brand.englishKeywords.join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <Link
                href={`/teklif-al?system=${encodeURIComponent(brand.name + " Ses ve Elektronik Servisi")}`}
                className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-3 text-xs font-bold text-white"
              >
                {brand.shortName} İçin Özel Teklif Al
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
              <Link
                href="/kaptan-ve-konsiyerj"
                className="block text-center text-[11px] font-bold text-white/75 hover:text-white pt-1"
              >
                Kaptan, Mürettebat &amp; Konsiyerj Destek Ağı →
              </Link>
            </div>
          </aside>
        </div>

        {/* Brand-Specific FAQs (GEO Structured Q&A) */}
        {brand.faqs.length > 0 ? (
          <div className="rounded-3xl border border-slate-200/85 bg-white p-7 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4">
              <HelpCircle className="h-4 w-4 text-[var(--brand-primary)]" />
              {brand.name} Kaptan &amp; Tekne Sahiplerinin Sık Sorduğu Sorular
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {brand.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5"
                >
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Live Matching Products from Catalog */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                UYUMLU MARİNSİS EKİPMANLARI
              </span>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
                {brand.name} İçin Önerilen Ses, Otomasyon &amp; Seyir Ürünleri ({displayProducts.length})
              </h2>
            </div>
            <Link
              href="/urunler"
              className="text-xs font-bold text-[var(--brand-primary)] hover:underline"
            >
              Tüm 115+ Ekipmanı Gör →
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

        {/* Cross-Links to Other Yacht Brands */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-extrabold text-slate-900 mb-3">
            Diğer Yat Markaları Ses &amp; Elektronik Rehberlerimiz
          </h3>
          <div className="flex flex-wrap gap-2">
            {otherBrands.map((ob) => (
              <Link
                key={ob.slug}
                href={`/yat-markalari/${ob.slug}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition"
              >
                {ob.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
