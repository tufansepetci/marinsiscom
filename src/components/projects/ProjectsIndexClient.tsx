"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Anchor } from "lucide-react";

export interface ProjectIndexItem {
  id: number;
  title: string;
  slug: string;
  clientName: string;
  vesselType: string;
  vesselName: string;
  projectDate: string;
  location: string;
  summary: string;
  coverImage: string;
  systems: string[];
}

export function ProjectsIndexClient({
  projects,
  logoDark,
}: {
  projects: ProjectIndexItem[];
  logoDark: string;
}) {
  const [filter, setFilter] = useState("Tümü");

  const categories = ["Tümü", "Megayat & Superyat", "Kraliyet Yatı & Gulet", "Yelkenli Superyat"];

  const filtered = useMemo(() => {
    if (filter === "Tümü") return projects;
    return projects.filter((p) => {
      const vt = `${p.vesselType} ${p.title}`.toLowerCase();
      if (filter === "Yelkenli Superyat") return vt.includes("yelken");
      if (filter === "Kraliyet Yatı & Gulet")
        return vt.includes("gulet") || vt.includes("kraliyet") || vt.includes("ahşap");
      return vt.includes("megayat") || vt.includes("motoryat") || vt.includes("azimut") || vt.includes("leopard");
    });
  }, [projects, filter]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
      {/* Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                filter === cat
                  ? "bg-[var(--brand-primary)] text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              {cat}
              {cat === "Tümü" ? ` (${projects.length})` : ""}
            </button>
          ))}
        </div>
        <span className="text-xs font-semibold text-slate-500">
          Toplam <strong className="text-slate-900">{filtered.length}</strong> amiral referans dosyası
        </span>
      </div>

      {/* Executive Obsidian Showcase Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((proj) => (
          <Link
            key={proj.id}
            href={`/projelerimiz/${proj.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-3xl text-white shadow-xl transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            style={{ backgroundColor: "var(--brand-dark)" }}
          >
            <div className="shine-media relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
              <img
                src={proj.coverImage || "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum.jpg"}
                alt={proj.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B111A] via-black/25 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-[var(--brand-primary)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
                {proj.vesselType}
              </span>
              <img
                src={logoDark}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 right-4 h-7 w-auto opacity-90"
                style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.65))" }}
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-white/65">
                  <span className="inline-flex items-center gap-1 text-[var(--brand-accent)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {proj.location}
                  </span>
                  {proj.projectDate ? (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {proj.projectDate}
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-2.5 text-lg font-extrabold text-white group-hover:text-[var(--brand-accent)] transition">
                  {proj.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-white/75">
                  {proj.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.systems.slice(0, 5).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-0.5 text-[10px] font-semibold text-white/90"
                    >
                      {s}
                    </span>
                  ))}
                  {proj.systems.length > 5 ? (
                    <span className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-0.5 text-[10px] font-bold text-[var(--brand-accent)]">
                      +{proj.systems.length - 5}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="inline-flex items-center gap-1.5 text-white/60 truncate pr-2">
                  <Anchor className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
                  <span className="truncate">{proj.vesselName}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-bold text-[var(--brand-primary)] group-hover:text-white transition">
                  Dosyayı İncele
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
