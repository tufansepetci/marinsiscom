import React from "react";
import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { ArrowRight, Compass, CheckCircle2 } from "lucide-react";
import { db } from "@/db";
import { services } from "@/db/schema";
import { PageBanner } from "@/components/layout/PageBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Hizmetlerimiz — Marine Elektronik Sistemleri",
};

export default async function ServicesPage() {
  const allServices = await db
    .select()
    .from(services)
    .where(eq(services.status, "active"))
    .orderBy(asc(services.sortOrder));

  const pillars = Array.from(
    allServices.reduce((map, s) => {
      const list = map.get(s.pillarTitle) || [];
      list.push(s);
      map.set(s.pillarTitle, list);
      return map;
    }, new Map<string, typeof allServices>())
  );

  return (
    <>
      <PageBanner
        title="Hizmetlerimiz & Sistem Çözümlerimiz"
        subtitle="Seyir, balıkçılık, haberleşme, elektronik, otomasyon, multimedya, ses, data ve güvenlik alanlarında anahtar teslim deniz elektroniği mühendisliği."
        badge="4 ANA MÜHENDİSLİK PİLLARI"
        image="/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp"
        imageTag="Bodrum · Keşif, Montaj & Servis"
        breadcrumbs={[{ label: "Hizmetlerimiz" }]}
        pills={[`${allServices.length} Uzmanlık Alanı`, "NMEA 2000", "7/24 Teknik Destek"]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {pillars.map(([pillarTitle, items]) => (
          <div key={pillarTitle}>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--brand-primary)] text-white shadow-md">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {pillarTitle}
                </h2>
                <p className="text-xs text-slate-500">
                  {items.length} uzman çözüm modülü
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/hizmetlerimiz/${srv.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="shine-media relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={srv.coverImage || "/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp"}
                      alt={srv.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[var(--brand-primary)] transition">
                        {srv.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                        {srv.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        Anahtar Teslim
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-primary)]">
                        İncele
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
