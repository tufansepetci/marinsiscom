import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Anchor,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Headphones,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
  Globe,
  HelpCircle,
} from "lucide-react";
import { getSiteSettings } from "@/lib/settings";
import { PageBanner } from "@/components/layout/PageBanner";

export const metadata: Metadata = {
  title:
    "Kaptan, Yat Sahibi, Mürettebat & Yat Konsiyerj Elektronik Destek Ağı — Marinsis × BilCELL",
  description:
    "Yalıkavak Marina, Milta Bodrum Marina, Turunç Marina, Didim, Göcek ve Marmaris'te yat kaptanları, yat sahipleri, miçolar, yat çalışanları ve yat konsiyerj/acente firmaları için Marinsis × BilCELL 25+ yıllık Ege bölgesi lider deniz elektroniği, ses, kamera ve otomasyon destek ağı.",
  keywords: [
    "yat kaptanı teknik destek Bodrum",
    "yat konsiyerj elektronik servisi Yalıkavak",
    "tekne acil elektrik elektronik servisi Bodrum",
    "Turunç Marina yat teknik destek",
    "BilCELL Marinsis Bodrum",
    "Bodrum yacht concierge electronics partner",
    "Yalikavak Marina superyacht AV engineer",
  ],
  alternates: {
    canonical: "/kaptan-ve-konsiyerj",
  },
};

export default async function CaptainAndConciergePage() {
  const settings = await getSiteSettings();
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://marinsis.com").replace(/\/$/, "");

  const faqs = [
    {
      q: "Yat konsiyerj veya acente firması olarak misafir teknemiz için acil ses/Wi-Fi/kamera servisi nasıl talep ederiz?",
      a: "WhatsApp destek hattımız (+90 544 326 16 06) veya +90 252 316 16 06 numaramız üzerinden marina, tekne adı ve arıza özetini iletmeniz yeterlidir. Yalıkavak, Milta Bodrum ve Turgutreis'te 2–4 saat, Turunç, Didim, Göcek ve Marmaris'te 24 saat içinde mobil ekibimizi yönlendiriyoruz.",
    },
    {
      q: "Miço veya yat çalışanı olarak sezon ortasında hoparlör, amfi veya Starlink arızası için doğrudan ulaşabilir miyiz?",
      a: "Evet. Günlük operasyon sırasında yaşanan ses kesilmesi, Bluetooth/AirPlay bağlantı sorunu, hoparlör/amfi arızası, Starlink/Peplink internet veya kamera/alarm uyarısında doğrudan fotoğraf/video göndererek hızlı parça ve tekne başı destek alabilirsiniz.",
    },
    {
      q: "Marinsis ve BilCELL arasındaki bağlantı nedir?",
      a: "BilCELL ve Marinsis, 2000 yılından beri Bodrum merkezli olarak birlikte faaliyet gösteren kurumsal teknoloji ve mühendislik ekosistemidir. BilCELL'in 25+ yıllık güvenlik kamerası (CCTV), alarm, yangın, fiber optik/network, zayıf akım ve akıllı otomasyon gücü; Marinsis'in deniz elektroniği ve süperyat mühendisliğiyle birleşerek Ege'nin en büyük elektronik destek ağını oluşturur.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Marinsis Marine Electronic Systems (By BilCELL)",
        alternateName: ["Marinsis", "BilCELL Bodrum", "Marinsis By BilCELL"],
        foundingDate: "2000",
        url: baseUrl,
        sameAs: ["https://marinsis.com", "https://bilcell.com"],
        telephone: settings.phone,
        email: settings.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: settings.address,
          addressLocality: "Bodrum",
          addressRegion: "Muğla",
          addressCountry: "TR",
        },
      },
      {
        "@type": "Service",
        name: "Yat Kaptanları, Yat Sahipleri, Mürettebat ve Konsiyerj Firmaları İçin 7/24 Deniz Elektroniği Destek Ağı",
        provider: {
          "@type": "LocalBusiness",
          name: "Marinsis By BilCELL",
          telephone: settings.phone,
        },
        areaServed: [
          "Yalıkavak Marina",
          "Milta Bodrum Marina",
          "Turunç Marina",
          "D-Marin Turgutreis",
          "D-Marin Didim",
          "Port İasos Güllük",
          "D-Marin Göcek",
          "Netsel Marmaris Marina",
          "Ece Saray Fethiye Marina",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Anasayfa", item: `${baseUrl}/` },
          { "@type": "ListItem", position: 2, name: "Kaptan, Mürettebat & Konsiyerj Destek", item: `${baseUrl}/kaptan-ve-konsiyerj` },
        ],
      },
    ],
  };

  const personas = [
    {
      icon: Compass,
      badge: "KAPTANLAR & BAŞMÜHENDİSLER (ETO)",
      title: "Köprüüstü, Seyir & Acil Arıza Müdahalesi",
      desc: "Simrad, B&G, Raymarine Axiom, Naviop, otopilot, radar, NMEA 2000, FLIR termal kamera ve Crestron/Control4 AV rack arızalarında sezon ortası kesintisiz saha mühendisliği.",
      bullets: [
        "Yalıkavak, Milta Bodrum & Turgutreis'te 2–4 saat içinde tekne başı teşhis",
        "Deniz testi (Sea Trial) ile pusula, otopilot ve radar hassas kalibrasyonu",
        "Ferretti, Azimut, Beneteau, Dufour, Sunseeker & Feadship şema tecrübesi",
      ],
    },
    {
      icon: Anchor,
      badge: "YAT SAHİPLERİ & FAMILY OFFICE",
      title: "Anahtar Teslim VIP Konfor & Güvenlik",
      desc: "Tek muhatapla JL Audio, Rockford Fosgate, Marantz, Denon, DALI ve Yamaha ses; Control4/Crestron perde-klima-ışık otomasyonu; gizli Ayna TV, Starlink ve Axis/Ajax güvenlik.",
      bullets: [
        "2000'den beri Marinsis × BilCELL güvencesi ve şeffaf teklif süreci",
        "Kışlama döneminde uzaktan sintine, sahil elektrik ve kamera izleme",
        "Gizlilik (NDA) uyumlu beyaz eldiven montaj ve satış sonrası garanti",
      ],
    },
    {
      icon: Building2,
      badge: "YAT KONSİYERJ, ACENTE & CHARTER FİRMALARI",
      title: "Öncelikli B2B Teknik Sevk & SLA Desteği",
      desc: "Yalıkavak Marina, Bodrum, Turunç, Göcek, Marmaris ve Didim'e gelen VIP misafir teknelerinin turnaround günlerinde acil ses, TV, Starlink Wi-Fi ve kamera çözümleri.",
      bullets: [
        "Yat acenteleri ve konsiyerj şirketleri için öncelikli teknik ekip ataması",
        "Kurumsal faturalama, çok dilli (TR/EN) teknik servis raporu ve teslim",
        "Stoktan hızlı orijinal ekipman tedariki (115+ amiral gemisi ürün)",
      ],
    },
    {
      icon: Users,
      badge: "MİÇOLAR, BOSUNLAR & YAT ÇALIŞANLARI",
      title: "Tek WhatsApp Mesajıyla Hızlı Saha Desteği",
      desc: "Sezon yoğunluğunda güverte hoparlörü cızırtısı, amfi korumaya geçmesi, AirPlay/Bluetooth kopması, Wi-Fi çekim sorunu veya kamera/alarm uyarısında anında yardım.",
      bullets: [
        "Arıza fotoğraf/videosunu WhatsApp'tan iletin, ön teşhis anında başlasın",
        "Doğru marin kablo, konnektör, sensör ve yedek parça doğrudan tekneye gelir",
        "Bodrum Eskiçeşme merkez ofis ve mobil servis araçlarıyla kesintisiz destek",
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageBanner
        title="Kaptanlar, Yat Sahipleri, Mürettebat & Konsiyerj Firmaları İçin Elektronik Destek Ağı"
        subtitle="2000 yılından beri Bodrum'da BilCELL ve Marinsis güç birliğiyle Ege Bölgesi'nin en büyük deniz elektroniği, ses sistemi, güvenlik kamerası, network ve yat otomasyonu destek altyapısını sunuyoruz."
        badge="MARİNSİS × BİLCELL · 25+ YIL EGE LİDERLİĞİ"
        image="/uploads/marinsis/projects/almasarrah-aganlar-bodrum.jpg"
        imageTag="Yalıkavak · Bodrum · Turunç · Didim · Göcek · Marmaris"
        breadcrumbs={[{ label: "Kaptan & Konsiyerj Destek Ağı" }]}
        pills={[
          "Kaptan & ETO Öncelikli Hat",
          "Yat Konsiyerj & Acente B2B",
          "Miço & Mürettebat Hızlı Destek",
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* 4 Persona Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {personas.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-3xl border border-slate-200/85 bg-white p-7 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand-primary)] text-white shadow-md">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                      {p.badge}
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      {p.title}
                    </h2>
                  </div>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  {p.desc}
                </p>
                <ul className="space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Marinsis x BilCELL 25+ Year Regional Authority Block */}
        <div
          className="relative overflow-hidden rounded-3xl p-7 sm:p-10 text-white shadow-2xl"
          style={{ backgroundColor: "var(--brand-dark)" }}
        >
          <div className="arch-grid-overlay pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-accent)]">
                <ShieldCheck className="h-4 w-4" />
                MARİNSİS × BİLCELL — 2000&apos;DEN BERİ EGE&apos;NİN EN BÜYÜK ELEKTRONİK DESTEK GÜCÜ
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                BilCELL Teknoloji Mirası + Marinsis Deniz Mühendisliği Tek Çatıda
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-white/80">
                Yıllardır Bodrum ve Muğla genelinde <strong>BilCELL</strong> markasıyla güvenlik
                kamerası (Axis, Hikvision, Dahua), alarm &amp; yangın (Ajax), fiber optik/network
                altyapı, profesyonel ses/görüntü ve akıllı otomasyon (Control4, Crestron) alanında
                binlerce kurumsal ve lüks projeye imza attık. Bu güçlü karasal altyapıyı{" "}
                <strong>Marinsis Marine Electronic Systems</strong> çatısı altında denizcilik
                normlarına taşıyarak; bugün <strong>Yalıkavak Marina, Milta Bodrum Marina, Turunç Marina,
                D-Marin Turgutreis, D-Marin Didim, Güllük, Göcek, Marmaris ve Fethiye</strong> hattında
                en geniş stok, teknik ekip ve saha tecrübesine sahip çözüm ortağı olarak hizmet veriyoruz.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { val: "25+ Yıl", label: "BilCELL & Marinsis" },
                  { val: "18 Marina", label: "Aktif Servis Ağı" },
                  { val: "115+ Ürün", label: "Orijinal Katalog" },
                  { val: "70m+", label: "Megayat Referansı" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 text-center"
                  >
                    <div className="text-lg font-extrabold text-white">{stat.val}</div>
                    <div className="text-[10px] font-semibold text-white/65">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-black/40 p-6 space-y-3 backdrop-blur-xl">
              <div className="flex items-center gap-2 text-xs font-extrabold text-white">
                <Headphones className="h-4 w-4 text-[var(--brand-primary)]" />
                7/24 Kaptan &amp; Konsiyerj Sevk Hattı
              </div>
              <p className="text-xs text-white/70">
                Eskiçeşme Mah. Turgutreis Cad. No:239/F1 (Gümbet Kavşağı), Bodrum / Muğla
              </p>
              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="vip-pill-btn w-full bg-emerald-600 py-3 text-xs font-bold text-white hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Acil Destek (+90 544 326 16 06)
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="vip-pill-btn w-full border border-white/20 bg-white/10 py-2.5 text-xs font-bold text-white hover:bg-white/20"
              >
                <Phone className="h-4 w-4" />
                {settings.phone}
              </a>
              <Link
                href="/teklif-al"
                className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-2.5 text-xs font-bold text-white"
              >
                Kurumsal Proje / Refit Teklifi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* International English Summary for Foreign Captains, ETOs & Yacht Agencies */}
        <div className="rounded-3xl border border-slate-200/85 bg-white p-7 sm:p-8 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[var(--brand-accent)]">
            <Globe className="h-4 w-4" />
            INTERNATIONAL CAPTAINS, ETOs &amp; YACHT CONCIERGE AGENCIES (ENGLISH BRIEF)
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Bodrum, Yalıkavak, Turunç, Göcek &amp; Marmaris Yacht Electronics &amp; Audio Support
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
            <strong>Marinsis Marine Electronic Systems (By BilCELL — Est. 2000)</strong> is the leading
            marine electronics, yacht audio, automation, and security engineering partner in the Aegean
            region of Turkey. We provide rapid mobile pier-side dispatch for{" "}
            <strong>Ferretti, Azimut, Beneteau, Dufour, Sunseeker, Princess, Riva, Pershing, Sanlorenzo,
            Lagoon, Bavaria, Hanse, and Feadship superyachts</strong> across{" "}
            <strong>Yalıkavak Marina, Milta Bodrum Marina, Turunç Marina, D-Marin Turgutreis, D-Marin Didim,
            D-Marin Göcek, and Marmaris</strong>. Authorized &amp; integrated support for{" "}
            <strong>Simrad, B&amp;G, Raymarine Axiom, JL Audio, Rockford Fosgate, Yamaha, Marantz, Denon,
            DALI, Control4, Crestron, FLIR, Axis 316L CCTV, Ajax Marine Alarms, Peplink 5G &amp; Starlink Maritime</strong>.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { label: "Ferretti Audio & Naviop", href: "/yat-markalari/ferretti-yachts" },
              { label: "Beneteau B&G & Audio", href: "/yat-markalari/beneteau" },
              { label: "Dufour Audio & Axiom", href: "/yat-markalari/dufour-yachts" },
              { label: "Azimut Control4 & JL Audio", href: "/yat-markalari/azimut-yachts" },
              { label: "Yalıkavak Marina Dispatch", href: "/marinalar/yalikavak-marina" },
              { label: "Turunç Marina Dispatch", href: "/marinalar/turunc-marina-marmaris" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition"
              >
                <Wrench className="h-3 w-3 text-[var(--brand-primary)]" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="rounded-3xl border border-slate-200/85 bg-white p-7 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4">
            <HelpCircle className="h-4 w-4 text-[var(--brand-primary)]" />
            Sık Sorulan Sorular — Kaptan, Mürettebat &amp; Konsiyerj
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5"
              >
                <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">{f.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
