import React from "react";
import type { Metadata } from "next";
import { TURKEY_MARINAS, MARINA_SERVICES } from "@/lib/marinas";
import { PageBanner } from "@/components/layout/PageBanner";
import { MarinasHubClient } from "@/components/marinas/MarinasHubClient";

export const metadata: Metadata = {
  title: "Ege & Türkiye Marina Servis Ağı — Yalıkavak, Bodrum, Turunç, Didim, Güllük, Göcek, Marmaris, Fethiye",
  description:
    "Yalıkavak Marina, Milta Bodrum, Turunç Marina, D-Marin Turgutreis, D-Marin Didim, Güllük, Göcek, Marmaris, Fethiye ve tüm Türkiye marinalarında Ferretti, Beneteau, Dufour, Azimut, Lagoon tekne ses sistemi, otomasyon, kamera, alarm, Starlink ve seyir elektroniği servisi.",
};

export default function MarinasPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: "Marinsis Marine Electronic Systems — Ege & Türkiye Marina Servisi",
        telephone: "+90 252 316 16 06",
        email: "info@marinsis.com",
        areaServed: TURKEY_MARINAS.map((m) => `${m.name}, ${m.city}`),
      },
      {
        "@type": "ItemList",
        name: "Marinsis Hizmet Verdiğimiz Marinalar",
        itemListElement: TURKEY_MARINAS.map((m, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: m.name,
          url: `https://marinsis.com/marinalar/${m.slug}`,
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
        title="Ege & Türkiye Marina Servis Ağımız"
        subtitle="Bodrum merkezli Marinsis × BilCELL mobil mühendislik ekibimizle Yalıkavak, Milta Bodrum, Turunç Marina, Turgutreis, D-Marin Didim, Güllük, Göcek, Marmaris, Fethiye ve tüm Türkiye marinalarında yerinde keşif, montaj ve 7/24 teknik destek."
        badge="18 MARİNA · 216 ÖZEL HİZMET NOKTASI"
        image="/uploads/marinsis/projects/joy-70m-feadship.jpg"
        imageTag="Yalıkavak · Bodrum · Turunç · Didim · Göcek · Marmaris"
        breadcrumbs={[{ label: "Marinalar & Servis Bölgeleri" }]}
        pills={["Aynı Gün Bodrum & Güllük", "24 Saat Turunç / Didim / Göcek / Marmaris", "Türkiye Geneli Refit"]}
      />

      <MarinasHubClient marinas={TURKEY_MARINAS} services={MARINA_SERVICES} />
    </>
  );
}
