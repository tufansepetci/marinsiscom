"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Search,
  ArrowRight,
  Clock,
  Anchor,
  Compass,
  CheckCircle2,
} from "lucide-react";
import type { MarinaInfo, MarinaServiceDef } from "@/lib/marinas";

export function MarinasHubClient({
  marinas,
  services,
}: {
  marinas: MarinaInfo[];
  services: MarinaServiceDef[];
}) {
  const router = useRouter();
  const [selectedMarina, setSelectedMarina] = useState(marinas[0]?.slug || "yalikavak-marina");
  const [selectedService, setSelectedService] = useState(services[0]?.slug || "ses-sistemi-montaji");
  const [regionFilter, setRegionFilter] = useState<string>("Tümü");
  const [query, setQuery] = useState("");

  const regions = [
    "Tümü",
    "Bodrum Yarımadası",
    "Didim & Güllük",
    "Göcek, Marmaris & Fethiye",
    "İzmir, Çeşme & Kuşadası",
    "Türkiye Geneli",
  ];

  const filteredMarinas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return marinas.filter((m) => {
      if (regionFilter !== "Tümü" && m.regionGroup !== regionFilter) return false;
      if (q) {
        const hay = `${m.name} ${m.city} ${m.regionGroup} ${m.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [marinas, regionFilter, query]);

  const handleGo = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/marinalar/${selectedMarina}/${selectedService}`);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Interactive Marina x Service Finder (SEO & GEO Entry Engine) */}
      <div
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 text-white shadow-2xl"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        <div className="arch-grid-overlay pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
            <Compass className="h-3.5 w-3.5" />
            MARİNA × HİZMET / MARKA HIZLI BULUCU
          </div>
          <h2 className="mt-3 text-xl sm:text-2xl font-extrabold">
            Bulunduğunuz Marinayı ve İhtiyacınız Olan Sistemi Seçin
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-white/70 max-w-2xl">
            Bodrum, Yalıkavak, Turgutreis, Didim, Güllük, Göcek, Marmaris, Fethiye ve tüm Türkiye marinalarında yerinde keşif, ses, otomasyon, kamera, alarm, Starlink ve seyir servisi.
          </p>

          <form
            onSubmit={handleGo}
            className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-12 items-end"
          >
            <div className="md:col-span-5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-white/65 mb-1.5">
                Marina / Bölge Seçin
              </label>
              <select
                value={selectedMarina}
                onChange={(e) => setSelectedMarina(e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-xs sm:text-sm font-semibold text-white outline-none focus:border-[var(--brand-primary)]"
              >
                {marinas.map((m) => (
                  <option key={m.slug} value={m.slug} className="text-slate-900">
                    {m.name} ({m.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-white/65 mb-1.5">
                Hizmet / Marka Seçin
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-xs sm:text-sm font-semibold text-white outline-none focus:border-[var(--brand-primary)]"
              >
                {services.map((s) => (
                  <option key={s.slug} value={s.slug} className="text-slate-900">
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-3 text-xs sm:text-sm font-bold text-white shadow-lg"
              >
                Sayfaya Git
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Popular Direct Search Shortcuts */}
          <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="font-bold text-white/55">Popüler Aramalar:</span>
            {[
              { label: "Yalıkavak Marina Ses Sistemi", href: "/marinalar/yalikavak-marina/ses-sistemi-montaji" },
              { label: "Milta Bodrum Marina Servisi", href: "/marinalar/milta-bodrum-marina" },
              { label: "Turunç Marina Ses & Elektronik", href: "/marinalar/turunc-marina-marmaris/ses-sistemi-montaji" },
              { label: "D-Marin Didim Control4", href: "/marinalar/d-marin-didim/control4-crestron-yat-otomasyonu" },
              { label: "Göcek Starlink & İnternet", href: "/marinalar/d-marin-gocek/starlink-ve-deniz-interneti" },
              { label: "Ferretti · Beneteau · Dufour Analizi →", href: "/yat-markalari" },
            ].map((sc) => (
              <Link
                key={sc.href}
                href={sc.href}
                className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-semibold text-white/85 hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary)]/20 transition"
              >
                {sc.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Region Filters & Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegionFilter(r)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                regionFilter === r
                  ? "bg-[var(--brand-dark)] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Marina veya şehir ara..."
            className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-xs outline-none focus:border-[var(--brand-primary)]"
          />
        </div>
      </div>

      {/* Marina Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredMarinas.map((m) => (
          <div
            key={m.slug}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                  <MapPin className="h-3 w-3" />
                  {m.city}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700">
                  {m.serviceTier}
                </span>
              </div>

              <Link href={`/marinalar/${m.slug}`}>
                <h3 className="text-lg font-extrabold text-slate-900 hover:text-[var(--brand-primary)] transition">
                  {m.name}
                </h3>
              </Link>

              <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                {m.summary}
              </p>

              <div className="mt-4 space-y-1.5 text-[11px] text-slate-600">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
                  <span>{m.responseTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Anchor className="h-3.5 w-3.5 shrink-0 text-[var(--brand-accent)]" />
                  <span>{m.maxLength}</span>
                </div>
              </div>

              {/* Typical Audio Systems & Services inside Card */}
              {m.typicalAudioSystems?.length ? (
                <div className="mt-3 text-[10px] font-semibold text-slate-500">
                  <span className="font-bold text-slate-700">Sık Ses &amp; AV:</span>{" "}
                  {m.typicalAudioSystems.slice(0, 3).join(" · ")}
                </div>
              ) : null}

              {/* Quick Service Links inside Card */}
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                {services.slice(0, 4).map((s) => (
                  <Link
                    key={s.slug}
                    href={`/marinalar/${m.slug}/${s.slug}`}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition"
                  >
                    {s.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <Link
                href={`/marinalar/${m.slug}`}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--brand-primary)] hover:underline"
              >
                Marina Hizmetleri (12)
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/teklif-al?marina=${encodeURIComponent(m.name)}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-slate-950"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Keşif İste
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
