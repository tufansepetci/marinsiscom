import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface BrandShowcaseItem {
  id: number;
  name: string;
  slug: string;
  logoUrl: string;
  category: string | null;
}

const BRAND_MATERIALS: Record<
  string,
  { line: string; href: string; badge: string }
> = {
  simrad: {
    badge: "Seyir & Radar",
    line: "Chartplotter · HALO Radar · Otopilot · 3D Sonar",
    href: "/urunler?brand=Simrad",
  },
  bandg: {
    badge: "Yelken Elektroniği",
    line: "Zeus³S · H5000 · Rüzgar Sensörü · Otopilot",
    href: "/urunler?brand=B%26G",
  },
  lowrance: {
    badge: "Balıkçılık & Sonar",
    line: "Balık Bulucu · Active Imaging · Transducer",
    href: "/urunler?brand=Lowrance",
  },
  intellian: {
    badge: "Uydu & Haberleşme",
    line: "Ka/Ku-Band Uydu Anteni · TVRO & VSAT",
    href: "/hizmetlerimiz/haberlesme-sistemleri",
  },
  "jl-audio": {
    badge: "Marine Ses",
    line: "Marine Hoparlör · Subwoofer · Amfi · Güverte Ses",
    href: "/hizmetlerimiz/ses-sistemleri",
  },
  "rockford-fosgate": {
    badge: "Marine Ses",
    line: "Suya Dayanıklı Hoparlör · Amfi · Medya Ünitesi",
    href: "/hizmetlerimiz/ses-sistemleri",
  },
  control4: {
    badge: "Yat Otomasyonu",
    line: "Akıllı Yat Otomasyonu · Aydınlatma · İklim",
    href: "/hizmetlerimiz/otomasyon-sistemleri",
  },
  crestron: {
    badge: "Superyat Otomasyon",
    line: "Kabin Kontrolü · Perde & Işık · Multimedya",
    href: "/hizmetlerimiz/otomasyon-sistemleri",
  },
  flir: {
    badge: "Termal Güvenlik",
    line: "Termal Gece Görüş Kamerası · Seyir Güvenliği",
    href: "/hizmetlerimiz/kamera-sistemleri",
  },
  naviop: {
    badge: "Gemi İzleme",
    line: "Tank & Akü Takibi · Dijital Anahtarlama",
    href: "/hizmetlerimiz/otomasyon-sistemleri",
  },
  kongsberg: {
    badge: "Deniz Teknolojisi",
    line: "Dinamik Konumlandırma · Köprüüstü Kontrol",
    href: "/hizmetlerimiz/seyir-sistemleri",
  },
  raytheon: {
    badge: "Ticari Navigasyon",
    line: "Ticari Gemi Radarı · ECDIS · Cayro Pusula",
    href: "/hizmetlerimiz/seyir-sistemleri",
  },
  airmar: {
    badge: "Transducer & Sensör",
    line: "CHIRP Transducer · Derinlik · Hava İstasyonu",
    href: "/urunler?category=Sens%C3%B6rler",
  },
  "c-map": {
    badge: "Dijital Harita",
    line: "Deniz Haritaları · Batimetri · Otomatik Rota",
    href: "/hizmetlerimiz/seyir-sistemleri",
  },
  actisense: {
    badge: "NMEA 2000 Ağı",
    line: "NMEA 2000 / 0183 Ağ Geçidi · Veri Çoklayıcı",
    href: "/hizmetlerimiz/elektronik-sistemleri",
  },
  focal: {
    badge: "Kabin Akustiği",
    line: "High-End Kabin Hoparlör · Hi-Fi Marine Ses",
    href: "/hizmetlerimiz/ses-sistemleri",
  },
  hatteland: {
    badge: "Köprüüstü Ekran",
    line: "Marine Sertifikalı Monitör · Panel PC",
    href: "/hizmetlerimiz/seyir-sistemleri",
  },
  ajax: {
    badge: "Güvenlik & Alarm",
    line: "Akıllı Tekne Alarmı · Su Baskını Sensörü",
    href: "/hizmetlerimiz/alarm-sistemleri",
  },
  dahua: {
    badge: "Kamera Sistemleri",
    line: "Marine IP Kamera · NVR Kayıt · Uzaktan İzleme",
    href: "/hizmetlerimiz/kamera-sistemleri",
  },
  hikvision: {
    badge: "Kamera Sistemleri",
    line: "Gece Görüşlü Güverte & Makine Kameraları",
    href: "/hizmetlerimiz/kamera-sistemleri",
  },
  ubiquiti: {
    badge: "Marine Data & Wi-Fi",
    line: "Marine Wi-Fi · 4G/5G Router · Tekne Data Ağı",
    href: "/hizmetlerimiz/data-sistemleri",
  },
};

export function BrandShowcaseMarquee({
  brands,
}: {
  brands: BrandShowcaseItem[];
}) {
  if (brands.length === 0) return null;

  const doubled = [...brands, ...brands];

  return (
    <section className="border-b border-slate-200/80 bg-white py-7 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
            YETKİLİ ÇÖZÜM &amp; TEKNOLOJİ ORTAKLARIMIZ ({brands.length} GLOBAL MARKA)
          </span>
          <h2 className="mt-0.5 text-lg sm:text-xl font-extrabold text-slate-900">
            Markalar &amp; Kapsadıkları Deniz Elektroniği Ekipmanları
          </h2>
        </div>
        <Link
          href="/urunler"
          className="text-xs font-bold text-[var(--brand-primary)] hover:underline shrink-0"
        >
          Markaya Göre Ürün Kataloğu →
        </Link>
      </div>

      {/* Smooth Continuous Leftward Marquee */}
      <div className="brand-marquee-viewport">
        <div className="brand-marquee-track py-1">
          {doubled.map((b, idx) => {
            const meta = BRAND_MATERIALS[b.slug] || {
              badge: b.category || "Marine Elektronik",
              line: "Satış · Projelendirme · Yetkili Servis",
              href: "/urunler",
            };
            const isPaddedPng = b.logoUrl.includes("-bodrum-marinsis.png");

            return (
              <Link
                key={`${b.id}-${idx}`}
                href={meta.href}
                className="shine-media group flex w-[320px] sm:w-[360px] shrink-0 flex-col rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-primary)]/55 hover:bg-white hover:shadow-lg"
              >
                {/* Full-Width Large Logo Stage (Zero Wasted Space) */}
                <div className="flex h-[74px] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white px-4">
                  <img
                    src={b.logoUrl}
                    alt={b.name}
                    className={
                      isPaddedPng
                        ? "h-16 max-w-full object-contain scale-[1.55] transition-transform duration-300 group-hover:scale-[1.65]"
                        : "max-h-12 max-w-[82%] object-contain transition-transform duration-300 group-hover:scale-105"
                    }
                  />
                </div>

                {/* Brand Title + Category Pill on One Tight Row */}
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="truncate text-[15px] font-extrabold text-slate-900 group-hover:text-[var(--brand-primary)] transition">
                    {b.name}
                  </span>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="rounded-full bg-[var(--brand-dark)] px-2.5 py-0.5 text-[11px] font-bold text-white whitespace-nowrap">
                      {meta.badge}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[var(--brand-primary)] transition" />
                  </div>
                </div>

                {/* Larger, Crisp Single-Line Equipment/Materials Summary */}
                <div className="mt-1.5 truncate whitespace-nowrap text-[13px] font-semibold text-slate-700">
                  {meta.line}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
