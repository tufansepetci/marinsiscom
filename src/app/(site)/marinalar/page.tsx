import React from "react";
import type { Metadata } from "next";
import { TURKEY_MARINAS, MARINA_SERVICES } from "@/lib/marinas";
import { PageBanner } from "@/components/layout/PageBanner";
import { MarinasHubClient } from "@/components/marinas/MarinasHubClient";

export const metadata: Metadata = {
  title: "Ege & Türkiye Marina Servis Ağı — Bodrum, Yalıkavak, Didim, Güllük, Göcek, Marmaris, Fethiye",
  description:
    "Yalıkavak Marina, Milta Bodrum, D-Marin Turgutreis, D-Marin Didim, Güllük, Göcek, Marmaris, Fethiye ve tüm Türkiye marinalarında tekne ses sistemi, Control4/Crestron otomasyon, FLIR/Axis kamera, Ajax alarm, Starlink ve seyir elektroniği servisi.",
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
        subtitle="Bodrum merkezli mobil mühendislik ekibimizle Yalıkavak, Milta, Turgutreis, D-Marin Didim, Güllük, Göcek, Marmaris, Fethiye ve tüm Türkiye marinalarında yerinde keşif, montaj ve 7/24 teknik destek."
        badge="17 MARİNA · 204 ÖZEL HİZMET NOKTASI"
        image="/uploads/marinsis/projects/joy-70m-feadship.jpg"
        imageTag="Bodrum · Didim · Güllük · Göcek · Marmaris · Fethiye"
        breadcrumbs={[{ label: "Marinalar & Servis Bölgeleri" }]}
        pills={["Aynı Gün Bodrum & Güllük", "24 Saat Didim / Göcek / Marmaris", "Türkiye Geneli Refit"]}
      />

      <MarinasHubClient marinas={TURKEY_MARINAS} services={MARINA_SERVICES} />
    </>
  );
}
