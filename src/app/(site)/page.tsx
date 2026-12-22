import React from "react";
import Link from "next/link";
import { asc, desc, eq } from "drizzle-orm";
import {
  ArrowRight,
  Compass,
  Cpu,
  Volume2,
  ShieldCheck,
  Award,
  Anchor,
  Camera,
} from "lucide-react";
import { db } from "@/db";
import {
  products,
  services,
  projects,
  partnerBrands,
  galleryAlbums,
} from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { HeroSlider } from "@/components/hero/HeroSlider";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/catalog/ProductCard";
import { BrandShowcaseMarquee } from "@/components/home/BrandShowcaseMarquee";
import { safeJsonParse } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, featuredProducts, allServices, allBrands, featuredProjects, albums] =
    await Promise.all([
      getSiteSettings(),
      db
        .select()
        .from(products)
        .where(eq(products.status, "active"))
        .orderBy(desc(products.featured), asc(products.sortOrder))
        .limit(8),
      db
        .select()
        .from(services)
        .where(eq(services.status, "active"))
        .orderBy(asc(services.sortOrder)),
      db.select().from(partnerBrands).orderBy(asc(partnerBrands.sortOrder)),
      db
        .select()
        .from(projects)
        .where(eq(projects.status, "active"))
        .orderBy(desc(projects.featured), desc(projects.id))
        .limit(6),
      db
        .select()
        .from(galleryAlbums)
        .where(eq(galleryAlbums.status, "active"))
        .orderBy(asc(galleryAlbums.sortOrder))
        .limit(3),
    ]);

  const pillars = [
    {
      title: "Seyir, Balıkçılık & Haberleşme",
      slug: "seyir-balikcilik-ve-haberlesme-sistemleri",
      icon: Compass,
      desc: "Simrad, B&G ve Lowrance chartplotter, radar, otopilot, 3D sonar, VHF/AIS ve uydu haberleşme sistemleri.",
      image: "/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp",
      tags: ["Chartplotter", "Radar", "Otopilot", "VHF & AIS"],
    },
    {
      title: "Elektronik & Yat Otomasyonu",
      slug: "elektronik-ve-otomasyon-sistemleri",
      icon: Cpu,
      desc: "Control4, Crestron ve Naviop ile aydınlatma, iklimlendirme, tank/akü izleme ve tek dokunuşla tekne kontrolü.",
      image: "/uploads/marinsis/2021/12/control4-marinsis-bodrum-1.jpeg",
      tags: ["Control4", "Crestron", "Naviop", "NMEA 2000"],
    },
    {
      title: "Multimedya, Ses & Data",
      slug: "multimedia-ses-data-sistemleri",
      icon: Volume2,
      desc: "JL Audio, Rockford Fosgate marine ses, özel gizli Ayna TV sistemleri ve kesintisiz denizde internet / Wi-Fi.",
      image: "/uploads/marinsis/2021/12/ayna-tv-yat-tekne-bodrum-servis.jpeg",
      tags: ["JL Audio", "Ayna TV", "Marine Wi-Fi", "Uydu TV"],
    },
    {
      title: "Güvenlik, Yangın & Kamera",
      slug: "yangin-kamera-ve-alarm-sistemleri",
      icon: ShieldCheck,
      desc: "FLIR termal gece görüş, IP/marine kamera, makine dairesi yangın algılama ve akıllı tekne alarm sistemleri.",
      image: "/uploads/marinsis/2021/10/bodrum-yolcu-gemisi-cruise-ship-scaled.jpg",
      tags: ["FLIR Termal", "Yangın Algılama", "Ajax Alarm", "IP Kamera"],
    },
  ];

  return (
    <>
      {/* 1. Viewport-Bottom Locked Full-Bleed Animated Hero Slider + WebGL */}
      <HeroSlider slides={settings.heroSlides} />

      {/* 2. Smooth Leftward Partner Brands & Equipment Marquee */}
      <BrandShowcaseMarquee brands={allBrands} />

      {/* 3. 4-Pillar Marine Systems Bento Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                  UZMANLIK ALANLARIMIZ
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
                  Denizde Kusursuz Mühendislik Sistemleri
                </h2>
              </div>
              <Link
                href="/hizmetlerimiz"
                className="vip-pill-btn border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] self-start md:self-auto"
              >
                Tüm {allServices.length} Hizmeti İncele
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.slug} delayMs={idx * 70}>
                  <Link
                    href={`/hizmetlerimiz/${p.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="shine-media relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand-primary)] text-white shadow-lg">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="absolute bottom-3 left-4 right-4 flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[var(--brand-primary)] transition">
                          {p.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                          {p.desc}
                        </p>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)]">
                        Sistem Detaylarını Gör
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Marine Electronics Catalog (Price-Hidden VIP Model) */}
      <section className="border-y border-slate-200/80 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                  ÖNE ÇIKAN EKİPMANLAR
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
                  Simrad, B&amp;G &amp; Lowrance Ürün Kataloğu
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600">
                  İlgilendiğiniz ürünleri Teklif Sepetine ekleyin; Bodrum mühendislik ekibimiz teknenize özel kurulum ve fiyat teklifinizi hazırlasın.
                </p>
              </div>
              <Link
                href="/urunler"
                className="vip-pill-btn btn-shine bg-[var(--brand-dark)] px-6 py-3 text-xs font-bold text-white self-start md:self-auto"
              >
                Tüm 115+ Ürünü Keşfet
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={{
                  id: p.id,
                  title: p.title,
                  slug: p.slug,
                  sku: p.sku || "",
                  brand: p.brand,
                  primaryCategory: p.primaryCategory,
                  shortDescription: p.shortDescription || "",
                  coverImage: p.coverImage || "",
                  price: p.price,
                  currency: p.currency,
                  status: p.status,
                }}
                showPublicPrices={settings.showPublicPrices}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. About & Vessel Coverage Split Section (Equal-Height Top-to-Bottom Bento) */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left col-lg-7 */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-10 shadow-sm">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[var(--brand-primary)]">
                  <Anchor className="h-3.5 w-3.5" />
                  2000&apos;den Beri Bodrum / Muğla
                </span>
                <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Denizi Daha Da Çok Sevdirecek Çözümler Sunuyoruz
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  2000 yılından beri <strong>BilCELL / Marinsis</strong> olarak 25 yılı aşan mühendislik tecrübemizle; başta Muğla, Bodrum, Göcek, Marmaris ve tüm Türkiye marinalarında Motoryat, Yelkenli, Bodrum Gulet, Katamaran, Sürat Teknesi ve Superbotlar için temsilcisi olduğumuz dünya lideri markaların satış, kurulum ve satış sonrası servisini sunuyoruz.
                </p>

                {/* Real Marinsis KPIs */}
                <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { value: "350+", label: "Aktif Müşteri" },
                    { value: "215+", label: "Tamamlanan Proje" },
                    { value: "25+", label: "Yıllık Deneyim" },
                    { value: "30+", label: "Teknik Sertifika" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-slate-100 bg-slate-50/90 p-4 text-center"
                    >
                      <div className="text-2xl font-extrabold text-[var(--brand-primary)]">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[11px] font-semibold text-slate-600">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <Link
                  href="/hakkimizda"
                  className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-6 py-3 text-xs font-bold text-white"
                >
                  Hakkımızda &amp; Hikayemiz
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/teklif-al"
                  className="vip-pill-btn border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-slate-800 hover:border-slate-900"
                >
                  Ücretsiz Keşif &amp; Teklif
                </Link>
              </div>
            </div>

            {/* Right col-lg-5: Equal-Height 2-Row Bento Photo Stack */}
            <div className="lg:col-span-5 grid grid-rows-2 gap-4 h-full min-h-[380px]">
              <div className="shine-media relative overflow-hidden rounded-3xl border border-slate-200/80 shadow-md">
                <img
                  src="/uploads/marinsis/2021/11/hakkimizda_banner.webp"
                  alt="Marinsis Deniz Elektroniği"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 text-white">
                  <div className="text-xs font-bold">Motoryat &amp; Superbot Entegrasyonu</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="shine-media relative overflow-hidden rounded-3xl border border-slate-200/80 shadow-md">
                  <img
                    src="/uploads/marinsis/2021/10/yelkenli-marinsis-bodrum.jpeg"
                    alt="Yelkenli Elektroniği"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-white text-[11px] font-bold">
                    Yelkenli &amp; B&amp;G
                  </div>
                </div>
                <div className="shine-media relative overflow-hidden rounded-3xl border border-slate-200/80 shadow-md">
                  <img
                    src="/uploads/marinsis/2021/10/bodrum-gulet-marinsis.jpg"
                    alt="Bodrum Gulet Projeleri"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-white text-[11px] font-bold">
                    Bodrum Gulet
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Featured Reference Projects (Almasarrah 44m + Dağlarca Gulet) & Editorial Gallery Teaser */}
      <section className="border-t border-slate-200/80 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {featuredProjects.length > 0 ? (
            <div className="mb-14">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                    <Award className="h-4 w-4" />
                    ÖNE ÇIKAN REFERANS PROJELERİMİZ
                  </span>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Superyat, Kraliyet Yatı &amp; Gulet Referanslarımız
                  </h2>
                </div>
                <Link
                  href="/projelerimiz"
                  className="vip-pill-btn border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:border-[var(--brand-primary)] self-start sm:self-auto"
                >
                  Tüm Projelerimiz ({featuredProjects.length})
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.slice(0, 6).map((proj) => {
                  const systems = safeJsonParse<string[]>(proj.systemsJson, []);
                  return (
                    <div
                      key={proj.id}
                      className="group relative flex flex-col overflow-hidden rounded-3xl text-white shadow-2xl"
                      style={{ backgroundColor: "var(--brand-dark)" }}
                    >
                      <div className="shine-media relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                        <img
                          src={proj.coverImage || "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum.jpg"}
                          alt={proj.title}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B111A] via-black/20 to-transparent" />
                        <span className="absolute left-4 top-4 rounded-full bg-[var(--brand-primary)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
                          {proj.vesselType}
                        </span>
                        {/* Frameless Marinsis Watermark */}
                        <img
                          src={settings.logoDark}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-3.5 right-4 h-7 w-auto opacity-90"
                          style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.65))" }}
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand-accent)]">
                            {proj.location} {proj.projectDate ? `· ${proj.projectDate}` : ""}
                          </div>
                          <h3 className="mt-2 text-xl sm:text-2xl font-extrabold text-white">
                            {proj.title}
                          </h3>
                          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-white/75 line-clamp-3">
                            {proj.summary}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {systems.slice(0, 6).map((sys) => (
                              <span
                                key={sys}
                                className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-1 text-[10px] font-semibold text-white/90"
                              >
                                {sys}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                          <div className="text-[11px] text-white/60">
                            Müşteri: <strong className="text-white">{proj.clientName}</strong>
                          </div>
                          <Link
                            href={`/projelerimiz/${proj.slug}`}
                            className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-5 py-2 text-xs font-bold text-white"
                          >
                            Proje Dosyası
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Editorial Gallery Teaser */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                2026 EDİTORYAL GALERİ
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Uygulama &amp; Teknoloji Albümlerimiz
              </h2>
            </div>
            <Link
              href="/galeri"
              className="vip-pill-btn border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:border-[var(--brand-primary)]"
            >
              <Camera className="h-4 w-4 text-[var(--brand-primary)]" />
              Tüm Galeriyi Aç
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {albums.map((alb) => (
              <Link
                key={alb.id}
                href={`/galeri?album=${alb.slug}`}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-900 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="shine-media relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={alb.coverImage || "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum.jpg"}
                    alt={alb.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {alb.category}
                  </span>
                  <img
                    src={settings.logoDark}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3.5 h-6 w-auto opacity-85"
                    style={{ filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.65))" }}
                  />
                  <div className="absolute bottom-3 left-4 right-24">
                    <h3 className="text-sm font-bold text-white line-clamp-1">
                      {alb.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Yacht Brands, Priority Marinas & Captain/Concierge Network (Marinsis x BilCELL) */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/85 bg-white p-7 sm:p-10 shadow-sm space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                  MARİNSİS × BİLCELL · 2000&apos;DEN BERİ EGE DESTEK AĞI
                </span>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Yat Markaları, Kaptanlar &amp; Konsiyerj Firmaları İçin Özel Çözümler
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Yalıkavak Marina, Milta Bodrum Marina, Turunç Marina, Didim, Göcek ve Marmaris&apos;te
                  Ferretti, Beneteau, Dufour, Azimut, Sunseeker, Princess ve Lagoon teknelerinin OEM ses
                  sistemleri, otomasyon ve seyir elektroniğinde yat sahipleri, kaptanlar, miçolar ve
                  konsiyerj firmalarına 7/24 teknik destek sağlıyoruz.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href="/yat-markalari"
                  className="vip-pill-btn btn-shine bg-[var(--brand-dark)] px-5 py-2.5 text-xs font-bold text-white"
                >
                  18 Yat Markası Analizi
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/kaptan-ve-konsiyerj"
                  className="vip-pill-btn bg-[var(--brand-primary)] px-5 py-2.5 text-xs font-bold text-white"
                >
                  Kaptan &amp; Konsiyerj Destek
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-5">
              {[
                { label: "Ferretti Yachts", href: "/yat-markalari/ferretti-yachts" },
                { label: "Beneteau", href: "/yat-markalari/beneteau" },
                { label: "Dufour Yachts", href: "/yat-markalari/dufour-yachts" },
                { label: "Azimut Yachts", href: "/yat-markalari/azimut-yachts" },
                { label: "Sunseeker", href: "/yat-markalari/sunseeker" },
                { label: "Princess Yachts", href: "/yat-markalari/princess-yachts" },
                { label: "Riva & Pershing", href: "/yat-markalari/riva-yachts" },
                { label: "Sanlorenzo", href: "/yat-markalari/sanlorenzo" },
                { label: "Lagoon Katamaran", href: "/yat-markalari/lagoon-catamarans" },
                { label: "Yalıkavak Marina", href: "/marinalar/yalikavak-marina" },
                { label: "Milta Bodrum Marina", href: "/marinalar/milta-bodrum-marina" },
                { label: "Turunç Marina", href: "/marinalar/turunc-marina-marmaris" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:border-[var(--brand-primary)] hover:bg-red-50/40 hover:text-[var(--brand-primary)] transition"
                >
                  <Anchor className="h-3 w-3 text-[var(--brand-primary)]" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
