"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  MessageCircle,
  Quote,
  Cookie,
} from "lucide-react";
import type { SiteSettingsData } from "@/lib/settings-types";
import { AuthorityBadge } from "@/components/legal/AuthorityBadge";

export function SiteFooter({
  settings,
  brandNames,
}: {
  settings: SiteSettingsData;
  brandNames: string[];
}) {
  const [testIdx, setTestIdx] = useState(0);
  const testimonials =
    settings.testimonials.length > 0
      ? settings.testimonials
      : [
          {
            author: "Kaptan Murat K.",
            role: "32m Motoryat — Bodrum",
            text: "Simrad NSO evo3S ve HALO radar yenileme sürecimiz planlanan tarihten önce kusursuz teslim edildi.",
          },
        ];

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const id = setInterval(() => {
      setTestIdx((i) => (i + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(id);
  }, [testimonials.length]);

  const marqueeItems = [
    ...brandNames.slice(0, 14),
    "Seyir Sistemleri",
    "Yat Otomasyonu",
    "Radar & 3D Sonar",
    "Bodrum · Yetkili Servis",
  ];

  const activeTestimonial = testimonials[testIdx];

  return (
    <footer
      className="relative overflow-hidden text-white pt-14"
      style={{ backgroundColor: "var(--brand-dark)" }}
    >
      {/* Band 1: Subtle Ambient Aurora Background */}
      <div
        aria-hidden="true"
        className="aurora-orb pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--brand-primary)" }}
      />
      <div
        aria-hidden="true"
        className="aurora-orb pointer-events-none absolute bottom-10 -right-24 h-96 w-96 rounded-full opacity-15 blur-3xl"
        style={{ background: "var(--brand-accent)", animationDelay: "-6s" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Band 2: Split-Glass Pre-Footer Concierge CTA Card */}
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.05] shadow-2xl backdrop-blur-xl">
          <div
            className="h-1 w-full"
            style={{
              background:
                "linear-gradient(90deg, var(--brand-primary), var(--brand-accent), var(--brand-primary))",
            }}
          />
          <img
            src="/uploads/marinsis/2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div aria-hidden="true" className="arch-grid-overlay pointer-events-none absolute inset-0" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white/90">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Bodrum Mühendislik &amp; Servis Hattı Aktif
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Tekneniz İçin Anahtar Teslim Elektronik Mimari Planlayalım
              </h2>
              <p className="mt-2 text-sm text-white/75 max-w-xl">
                25+ yıllık Bodrum deneyimimizle motoryat, yelkenli, gulet ve ticari teknelerde yerinde keşif, orijinal ürün tedariki ve 7/24 satış sonrası destek.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["350+ Aktif Müşteri", "215+ Tamamlanan Proje", "20+ Global Marka"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-black/45 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between text-xs text-white/75 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Hızlı Concierge Erişimi
                  </span>
                  <span>{settings.workingHours}</span>
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                  <Link
                    href="/teklif-al"
                    className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-3 text-xs font-bold text-white shadow-lg"
                  >
                    Özel Proje &amp; Sistem Teklifi Al
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`https://wa.me/${settings.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vip-pill-btn w-full border border-emerald-400/35 bg-emerald-500/20 py-3 text-xs font-bold text-emerald-100 hover:bg-emerald-500/30"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Teknik Destek
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Band 3: Corporate Brand Ribbon */}
        <div className="mt-10 flex flex-col gap-5 border-b border-white/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <img
              src={settings.logoDark}
              alt="Marinsis"
              className="h-10 w-auto object-contain self-start"
            />
            <p className="text-xs text-white/65 max-w-sm leading-relaxed">
              {settings.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <AuthorityBadge
              label={settings.authorityLabel}
              number={settings.authorityNumber}
              variant="plaque"
            />
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              <Phone className="h-4 w-4 text-[var(--brand-primary)]" />
              {settings.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Band 4: Infinite Horizontal Marquee Ticker */}
      <div className="relative z-10 border-b border-white/10 bg-white/[0.025] py-3.5">
        <div className="marquee-viewport">
          <div className="marquee-track items-center text-xs font-bold uppercase tracking-widest text-white/65">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Band 5: Main 4-Column Footer Grid + Rotating Testimonials + Legal Bottom Bar */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: About & Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-white/90">
              Marinsis Bodrum
            </h3>
            <p className="text-xs leading-relaxed text-white/65">
              2000 yılından beri BilCELL / Marinsis olarak motoryat, yelkenli, gulet ve ticari teknelere deniz elektroniği satışı, projelendirme ve satış sonrası destek sunuyoruz.
            </p>
            <div className="space-y-2 pt-1 text-xs text-white/75">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[var(--brand-accent)]" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              {settings.instagram ? (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-[var(--brand-primary)] hover:text-white transition"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
              ) : null}
              {settings.facebook ? (
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-[var(--brand-primary)] hover:text-white transition"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
              ) : null}
            </div>
          </div>

          {/* Col 2: Quick Catalog & Systems */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-white/90 mb-3">
              Sistemler &amp; Katalog
            </h3>
            <ul className="space-y-2 text-xs text-white/65">
              <li>
                <Link href="/urunler" className="hover:text-white transition">
                  Tüm Ürünler (115+)
                </Link>
              </li>
              <li>
                <Link href="/urunler?brand=Simrad" className="hover:text-white transition">
                  Simrad Sistemleri
                </Link>
              </li>
              <li>
                <Link href="/urunler?brand=B%26G" className="hover:text-white transition">
                  B&amp;G Yelken Elektroniği
                </Link>
              </li>
              <li>
                <Link href="/urunler?brand=Lowrance" className="hover:text-white transition">
                  Lowrance Sonar &amp; Balıkçılık
                </Link>
              </li>
              <li>
                <Link href="/hizmetlerimiz" className="hover:text-white transition">
                  Tüm Hizmetlerimiz
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Corporate & Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-white/90 mb-3">
              Kurumsal
            </h3>
            <ul className="space-y-2 text-xs text-white/65">
              <li>
                <Link href="/hakkimizda" className="hover:text-white transition">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/projelerimiz" className="hover:text-white transition">
                  Projelerimiz
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-white transition">
                  Fotoğraf Galerisi
                </Link>
              </li>
              <li>
                <Link href="/teklif-al" className="hover:text-white transition">
                  Teklif Sihirbazı
                </Link>
              </li>
              <li>
                <Link href="/yat-markalari" className="hover:text-white transition">
                  Yat Markaları (18)
                </Link>
              </li>
              <li>
                <Link href="/kaptan-ve-konsiyerj" className="hover:text-white transition">
                  Kaptan &amp; Konsiyerj
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-white transition">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Rotating Client Testimonials */}
          <div className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-accent)]">
                    Müşteri &amp; Kaptan Görüşleri
                  </span>
                  <Quote className="h-4 w-4 text-[var(--brand-primary)]" />
                </div>
                <p className="text-xs leading-relaxed text-white/85 min-h-[60px]">
                  &ldquo;{activeTestimonial.text}&rdquo;
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <div>
                  <div className="text-xs font-bold text-white">
                    {activeTestimonial.author}
                  </div>
                  <div className="text-[11px] text-white/55">
                    {activeTestimonial.role}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setTestIdx(i)}
                      aria-label={`Görüş ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === testIdx
                          ? "w-5 bg-[var(--brand-primary)]"
                          : "w-1.5 bg-white/25"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Aegean & Turkey Marina SEO Quick Links Strip */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-white/55 mb-2.5">
            Ege &amp; Türkiye Marina Servis Ağımız
          </div>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {[
              { label: "Yalıkavak Marina", href: "/marinalar/yalikavak-marina" },
              { label: "Milta Bodrum", href: "/marinalar/milta-bodrum-marina" },
              { label: "D-Marin Turgutreis", href: "/marinalar/d-marin-turgutreis" },
              { label: "Ağanlar / İçmeler", href: "/marinalar/aganlar-yachts-bodrum" },
              { label: "D-Marin Didim", href: "/marinalar/d-marin-didim" },
              { label: "Güllük & Port İasos", href: "/marinalar/port-iasos-gulluk" },
              { label: "D-Marin Göcek", href: "/marinalar/d-marin-gocek" },
              { label: "Turunç Marina", href: "/marinalar/turunc-marina-marmaris" },
              { label: "Netsel Marmaris", href: "/marinalar/netsel-marmaris-marina" },
              { label: "Fethiye Ece Saray", href: "/marinalar/ece-saray-fethiye-marina" },
              { label: "Çeşme & Kuşadası", href: "/marinalar/ic-cesme-marina" },
              { label: "Tüm 18 Marina →", href: "/marinalar" },
            ].map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-white/75 hover:border-[var(--brand-primary)] hover:text-white transition"
              >
                {m.label}
              </Link>
            ))}
          </div>

          <div className="text-[11px] font-extrabold uppercase tracking-widest text-white/55 mt-5 mb-2.5">
            Yat Markaları Ses &amp; Elektronik Rehberleri (Marinsis × BilCELL)
          </div>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {[
              { label: "Ferretti Yachts", href: "/yat-markalari/ferretti-yachts" },
              { label: "Beneteau", href: "/yat-markalari/beneteau" },
              { label: "Dufour Yachts", href: "/yat-markalari/dufour-yachts" },
              { label: "Azimut Yachts", href: "/yat-markalari/azimut-yachts" },
              { label: "Sunseeker", href: "/yat-markalari/sunseeker" },
              { label: "Princess", href: "/yat-markalari/princess-yachts" },
              { label: "Riva", href: "/yat-markalari/riva-yachts" },
              { label: "Pershing", href: "/yat-markalari/pershing-yachts" },
              { label: "Sanlorenzo", href: "/yat-markalari/sanlorenzo" },
              { label: "Lagoon Katamaran", href: "/yat-markalari/lagoon-catamarans" },
              { label: "Jeanneau", href: "/yat-markalari/jeanneau" },
              { label: "Bavaria", href: "/yat-markalari/bavaria-yachts" },
              { label: "Kaptan & Konsiyerj →", href: "/kaptan-ve-konsiyerj" },
              { label: "Tüm 18 Marka →", href: "/yat-markalari" },
            ].map((yb) => (
              <Link
                key={yb.href}
                href={yb.href}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-white/75 hover:border-[var(--brand-accent)] hover:text-white transition"
              >
                {yb.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {settings.companyName}. Tüm hakları saklıdır.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/kvkk" className="hover:text-white transition">
              KVKK Aydınlatma Metni
            </Link>
            <Link href="/cerez-politikasi" className="hover:text-white transition">
              Çerez Politikası
            </Link>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("site:open-cookie-settings"))
              }
              className="inline-flex items-center gap-1.5 font-semibold text-white/75 hover:text-white transition"
            >
              <Cookie className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
              Çerez Tercihleri
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
