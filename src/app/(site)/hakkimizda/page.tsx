import React from "react";
import Link from "next/link";
import { asc } from "drizzle-orm";
import { ArrowRight, Anchor, Award, CheckCircle2 } from "lucide-react";
import { db } from "@/db";
import { partnerBrands } from "@/db/schema";
import { PageBanner } from "@/components/layout/PageBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Hakkımızda — 2000'den Beri Marine Elektronik",
};

export default async function AboutPage() {
  const brands = await db
    .select()
    .from(partnerBrands)
    .orderBy(asc(partnerBrands.sortOrder));

  return (
    <>
      <PageBanner
        title="2000'den Beri Denizde Güvenilir Mühendislik"
        subtitle="BilCELL / Marinsis olarak 25 yılı aşan tecrübemizle Bodrum ve tüm Türkiye marinalarında motoryat, yelkenli, gulet ve ticari teknelere deniz elektroniği çözümleri sunuyoruz."
        badge="KURUMSAL · BODRUM / MUĞLA"
        image="/uploads/marinsis/2021/11/hakkimizda_banner.webp"
        imageTag="Marinsis By BilCELL · Est. 2000"
        breadcrumbs={[{ label: "Hakkımızda" }]}
        pills={["350+ Aktif Müşteri", "215+ Tamamlanan Proje", "30+ Sertifika"]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-10 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                <Anchor className="h-4 w-4" />
                Hikayemiz &amp; Uzmanlığımız
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Denizi Daha Da Çok Sevdirecek Elektronik Çözümler
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                2000 yılından beri <strong>BilCELL / Marinsis</strong> firması olarak 25 yılı aşan tecrübemizle, denizde yer alan tüm saygın müşterilerimize kaliteli mühendislik ve teknik servis hizmeti sunmaktayız. Başta Muğla ve Bodrum çevresi olmak üzere ülkemizin tüm tekne üreticilerinden, tersanelerden ve tekne sahiplerinden gelen taleplere göre temsilcisi olduğumuz dünya lideri ekipmanların satışını, projelendirmesini ve satış sonrası desteğini yürütmekteyiz.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  "Motoryat & Superbot Köprüüstü Kurulumu",
                  "Yelkenli & Katamaran B&G Performans Sistemleri",
                  "Bodrum Gulet Otomasyon, Ses & Gizli TV",
                  "Ticari & Yolcu Gemisi Radar / Güvenlik Sistemleri",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-2xl bg-slate-50 p-3 font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-5 border-t border-slate-100">
              <Link
                href="/teklif-al"
                className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-6 py-3 text-xs font-bold text-white"
              >
                Teklif Sihirbazı
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/iletisim"
                className="vip-pill-btn border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-slate-800"
              >
                Bodrum Ofisimizle İletişime Geçin
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-rows-2 gap-4 min-h-[360px]">
            <div className="shine-media overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <img
                src="/uploads/marinsis/2021/10/marinsis-bodrum-cup-01.png"
                alt="Marinsis Bodrum Cup"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="shine-media overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <img
                src="/uploads/marinsis/2020/09/daglarca-marinsis-bodrum.jpg"
                alt="Dağlarca Gulet Bodrum"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* All Partner Brands */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
            <Award className="h-4 w-4" />
            Çözüm Ortaklarımız
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 mb-6">
            Dünyanın Lider Deniz Elektroniği Markaları ({brands.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {brands.map((b) => (
              <div
                key={b.id}
                className="flex h-16 items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2"
                title={b.name}
              >
                <img
                  src={b.logoUrl}
                  alt={b.name}
                  className="max-h-9 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
