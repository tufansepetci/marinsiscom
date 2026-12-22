import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { YACHT_BRANDS } from "@/lib/yacht-brands";
import { TURKEY_MARINAS } from "@/lib/marinas";
import { PageBanner } from "@/components/layout/PageBanner";
import { YachtBrandsHubClient } from "@/components/yachts/YachtBrandsHubClient";

export const metadata: Metadata = {
  title:
    "Yat Markaları Ses Sistemi, Otomasyon & Elektronik Servisi — Ferretti, Beneteau, Dufour, Azimut, Lagoon",
  description:
    "Yalıkavak Marina, Milta Bodrum ve Turunç Marina'daki Ferretti, Beneteau, Dufour, Azimut, Sunseeker, Princess, Riva, Pershing, Sanlorenzo, Lagoon, Jeanneau ve Bavaria yatların OEM ses sistemleri, JL Audio/Rockford Fosgate/Control4 yükseltmeleri ve Marinsis × BilCELL teknik servisi.",
  alternates: {
    canonical: "/yat-markalari",
  },
};

export default function YachtBrandsPage() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://marinsis.com").replace(/\/$/, "");
  const marinaNameMap: Record<string, string> = {};
  for (const m of TURKEY_MARINAS) {
    marinaNameMap[m.slug] = m.shortName;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: "Marinsis By BilCELL — Yat Markaları Ses & Elektronik Mühendislik Merkezi",
        telephone: "+90 252 316 16 06",
        email: "info@marinsis.com",
        areaServed: [
          "Yalıkavak Marina",
          "Milta Bodrum Marina",
          "Turunç Marina",
          "D-Marin Turgutreis",
          "D-Marin Didim",
          "D-Marin Göcek",
          "Netsel Marmaris",
        ],
        knowsAbout: YACHT_BRANDS.map((b) => `${b.name} marine electronics & audio`),
      },
      {
        "@type": "ItemList",
        name: "Marinsis Hizmet Verdiği Yat Markaları (18)",
        itemListElement: YACHT_BRANDS.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.name,
          url: `${baseUrl}/yat-markalari/${b.slug}`,
        })),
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
        title="Yat Markalarına Özel Ses, Otomasyon & Elektronik Rehberi"
        subtitle="Ferretti, Beneteau, Dufour, Azimut, Sunseeker, Princess, Riva, Pershing, Sanlorenzo, Lagoon ve Bodrum guletlerinin fabrika çıkışı (OEM) ses ve elektronik altyapılarını analiz ediyor; Yalıkavak, Bodrum, Turunç, Didim ve Göcek'te uzman servis ve yükseltme sunuyoruz."
        badge="18 YAT MARKASI · OEM SES & REFİT ANALİZİ"
        image="/uploads/marinsis/projects/aresya-azimut-100.jpg"
        imageTag="Ferretti · Beneteau · Dufour · Azimut · Sunseeker · Lagoon"
        breadcrumbs={[{ label: "Yat Markaları & Ses Analizi" }]}
        pills={[
          "Marinsis × BilCELL (2000'den Beri)",
          "Yalıkavak · Bodrum · Turunç",
          "Kaptan & Konsiyerj Desteği",
        ]}
      />

      <YachtBrandsHubClient brands={YACHT_BRANDS} marinaNameMap={marinaNameMap} />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div
          className="rounded-3xl p-7 sm:p-10 text-white shadow-xl flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
          style={{ backgroundColor: "var(--brand-dark)" }}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-accent)]">
              <ShieldCheck className="h-4 w-4" />
              MARİNSİS × BİLCELL EGE DESTEK AĞI
            </div>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold">
              Yat Kaptanı, Yat Sahibi, Miço veya Konsiyerj Firması mısınız?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
              2000 yılından beri Bodrum&apos;da <strong>BilCELL</strong> ve <strong>Marinsis</strong> gücüyle bölgenin en büyük elektronik, güvenlik kamerası, network, ses ve yat otomasyonu destek ağına sahibiz.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/kaptan-ve-konsiyerj"
              className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-6 py-3 text-xs font-bold text-white"
            >
              Kaptan &amp; Konsiyerj Destek Ağı
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/marinalar"
              className="vip-pill-btn border border-white/20 bg-white/10 px-6 py-3 text-xs font-bold text-white hover:bg-white/20"
            >
              18 Marina Servis Ağı
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
