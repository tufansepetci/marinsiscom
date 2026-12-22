"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Volume2,
  Cpu,
  Anchor,
  Compass,
  ShieldCheck,
} from "lucide-react";
import type { YachtBrandProfile } from "@/lib/yacht-brands";

export function YachtBrandsHubClient({
  brands,
  marinaNameMap,
}: {
  brands: YachtBrandProfile[];
  marinaNameMap: Record<string, string>;
}) {
  const [segment, setSegment] = useState<string>("Tümü");
  const [query, setQuery] = useState("");

  const segments = [
    "Tümü",
    "Motoryat",
    "Yelkenli",
    "Katamaran",
    "Süperyat",
    "Gulet & Custom",
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return brands.filter((b) => {
      if (segment !== "Tümü" && b.segment !== segment) return false;
      if (q) {
        const hay = [
          b.name,
          b.origin,
          b.segment,
          ...b.popularModels,
          ...b.oemAudioSystems,
          ...b.oemNavAndAutomation,
          ...b.recommendedUpgrades,
          ...b.matchingProductBrands,
          ...b.primaryMarinas.map((m) => marinaNameMap[m] || m),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [brands, segment, query, marinaNameMap]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Executive Search & Filter Bar */}
      <div
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 text-white shadow-2xl"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        <div className="arch-grid-overlay pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
              <Compass className="h-3.5 w-3.5" />
              OEM SES &amp; ELEKTRONİK MİMARİ REHBERİ
            </div>
            <h2 className="mt-3 text-xl sm:text-2xl font-extrabold">
              Yat Markanızı Seçin: Fabrika Çıkışı Ses, Otomasyon &amp; Refit Analizi
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-white/75">
              Yalıkavak Marina, Milta Bodrum Marina, Turunç Marina, Didim ve Göcek&apos;teki Ferretti, Beneteau, Dufour, Azimut, Sunseeker, Princess, Lagoon ve süperyatların OEM ses sistemlerini ve Marinsis × BilCELL yükseltme paketlerini inceleyin.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ferretti, Beneteau, Dufour, JL Audio..."
              className="w-full rounded-full border border-white/20 bg-white/10 py-3 pl-11 pr-4 text-xs sm:text-sm text-white placeholder:text-white/50 outline-none focus:border-[var(--brand-primary)]"
            />
          </div>
        </div>

        <div className="relative z-10 mt-5 flex flex-wrap gap-2">
          {segments.map((seg) => (
            <button
              key={seg}
              type="button"
              onClick={() => setSegment(seg)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                segment === seg
                  ? "bg-[var(--brand-primary)] text-white shadow-md"
                  : "border border-white/15 bg-white/[0.06] text-white/80 hover:bg-white/15"
              }`}
            >
              {seg}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((b) => (
          <div
            key={b.slug}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-full bg-red-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                  {b.segment}
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  {b.origin}
                </span>
              </div>

              <Link href={`/yat-markalari/${b.slug}`}>
                <h3 className="text-lg font-extrabold text-slate-900 hover:text-[var(--brand-primary)] transition">
                  {b.name}
                </h3>
              </Link>

              <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                {b.summary}
              </p>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-[11px] text-slate-700">
                <div className="flex items-start gap-2">
                  <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
                  <span className="line-clamp-2">
                    <strong>OEM Ses:</strong> {b.oemAudioSystems[0]}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-accent)]" />
                  <span className="line-clamp-2">
                    <strong>Köprüüstü:</strong> {b.oemNavAndAutomation[0]}
                  </span>
                </div>
              </div>

              {/* Priority Marinas */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {b.primaryMarinas.slice(0, 3).map((mSlug) => (
                  <Link
                    key={mSlug}
                    href={`/marinalar/${mSlug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition"
                  >
                    <Anchor className="h-2.5 w-2.5" />
                    {marinaNameMap[mSlug] || mSlug}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <Link
                href={`/yat-markalari/${b.slug}`}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--brand-primary)] hover:underline"
              >
                Ses &amp; Elektronik Rehberi
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/teklif-al?system=${encodeURIComponent(b.name + " Ses ve Elektronik Servisi")}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-slate-950"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Servis İste
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
          Aradığınız kritere uygun yat markası bulunamadı. Farklı bir marka veya ses sistemi adı deneyin ya da doğrudan{" "}
          <Link href="/teklif-al" className="font-bold text-[var(--brand-primary)] underline">
            Teklif Sihirbazı
          </Link>{" "}
          üzerinden teknenizi iletin.
        </div>
      ) : null}
    </section>
  );
}
