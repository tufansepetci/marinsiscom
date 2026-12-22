import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, desc, eq, ne } from "drizzle-orm";
import {
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Volume2,
  Sliders,
  Camera,
  Flame,
  BellRing,
  Tv,
  Wifi,
  Cpu,
  ShieldCheck,
  Phone,
  MessageCircle,
  ExternalLink,
  Award,
  MapPin,
  Calendar,
  Anchor,
  Building2,
} from "lucide-react";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { renderRichHtml, safeJsonParse } from "@/lib/utils";
import { AuthorityBadge } from "@/components/legal/AuthorityBadge";
import { ProjectShowcaseClient } from "@/components/projects/ProjectShowcaseClient";

export const dynamic = "force-dynamic";

function getSystemMeta(name: string) {
  const n = name.toLowerCase();
  if (n.includes("ses") || n.includes("audio") || n.includes("rockford")) {
    return { icon: Volume2, tag: "Marine Akustik & Çok Bölgeli Ses" };
  }
  if (n.includes("otomasyon") || n.includes("control4") || n.includes("perde") || n.includes("panjur")) {
    return { icon: Sliders, tag: "Akıllı Yat Kontrol & Senaryo" };
  }
  if (n.includes("kamera")) {
    return { icon: Camera, tag: "IP Marine Güvenlik & İzleme" };
  }
  if (n.includes("yangın")) {
    return { icon: Flame, tag: "Denizcilik Normu Yangın Algılama" };
  }
  if (n.includes("alarm")) {
    return { icon: BellRing, tag: "Çok Bölgeli Akıllı Güvenlik" };
  }
  if (n.includes("tv") || n.includes("televizyon") || n.includes("multimedya") || n.includes("multimedia")) {
    return { icon: Tv, tag: "Yat TV, Uydu & Multimedya" };
  }
  if (n.includes("data") || n.includes("internet") || n.includes("wi-fi")) {
    return { icon: Wifi, tag: "Kesintisiz Denizde Data & Wi-Fi" };
  }
  return { icon: Cpu, tag: "Marine Elektronik Entegrasyon" };
}

function extractExternalLinks(html: string): Array<{ url: string; label: string }> {
  const results: Array<{ url: string; label: string }> = [];
  const regex = /<a\s+[^>]*href="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    const url = match[1];
    const label = match[2].replace(/<[^>]+>/g, "").trim() || url;
    if (!results.some((r) => r.url === url)) {
      results.push({ url, label });
    }
  }
  return results;
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, project] = await Promise.all([
    getSiteSettings(),
    db.select().from(projects).where(eq(projects.slug, slug)).get(),
  ]);

  if (!project) notFound();

  const otherProjects = await db
    .select()
    .from(projects)
    .where(and(eq(projects.status, "active"), ne(projects.id, project.id)))
    .orderBy(desc(projects.featured), desc(projects.id))
    .limit(3);

  const gallery = safeJsonParse<string[]>(project.galleryJson, []);
  if (gallery.length === 0 && project.coverImage) gallery.push(project.coverImage);
  const systems = safeJsonParse<string[]>(project.systemsJson, []);
  const externalLinks = extractExternalLinks(project.contentHtml || "");
  const coverImg =
    project.coverImage || "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum.jpg";

  return (
    <>
      {/* 1. Full-Bleed Cinematic Obsidian Superyacht Monograph Hero */}
      <section
        className="relative overflow-hidden text-white pt-10 pb-12 sm:pt-14 sm:pb-16"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        {/* Ambient Color-Bleed + Sharp Editorial Backdrop */}
        <img
          src={coverImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 blur-xl scale-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, rgba(8,13,22,0.95) 0%, rgba(11,17,26,0.84) 52%, rgba(11,17,26,0.92) 100%)",
          }}
        />
        <div aria-hidden="true" className="arch-grid-overlay pointer-events-none absolute inset-0 opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--brand-primary)" }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Glass Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-xs text-white/80 backdrop-blur-md"
          >
            <Link href="/" className="hover:text-white transition">
              Anasayfa
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/45" />
            <Link href="/projelerimiz" className="hover:text-white transition">
              Referans Projelerimiz
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/45" />
            <span className="font-semibold text-white">{project.vesselName || project.title}</span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--brand-primary) 26%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--brand-primary) 55%, transparent)",
                  }}
                >
                  <Award className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                  AMİRAL REFERANS PROJE DOSYASI
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold text-[var(--brand-accent)]">
                  {project.vesselType}
                </span>
              </div>

              <h1
                className="hero-headline-sweep font-extrabold tracking-tight"
                style={{ fontSize: "clamp(1.95rem, 3.8vw, 3.3rem)", lineHeight: 1.12 }}
              >
                {project.title}
              </h1>

              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-white/80">
                {project.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/teklif-al?system=${encodeURIComponent(systems[0] || "Yat Otomasyonu")}`}
                  className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_10px_28px_rgba(237,43,46,0.38)]"
                >
                  Benzer Proje İçin Teklif Al
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {externalLinks[0] ? (
                  <a
                    href={externalLinks[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vip-pill-btn border border-white/25 bg-white/10 px-5 py-3 text-xs sm:text-sm font-bold text-white backdrop-blur-md hover:bg-white/20"
                  >
                    <ExternalLink className="h-4 w-4 text-[var(--brand-accent)]" />
                    Uluslararası Kayıt / Haber
                  </a>
                ) : null}
              </div>
            </div>

            {/* Right Framed Yacht Preview */}
            <div className="lg:col-span-5">
              <div className="shine-media relative overflow-hidden rounded-3xl border border-white/20 bg-black/40 shadow-2xl">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={coverImg}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4 flex items-end justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]" />
                    {project.location}
                  </span>
                  <img
                    src={settings.logoDark}
                    alt=""
                    aria-hidden="true"
                    className="h-7 w-auto opacity-90"
                    style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.7))" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4-Cell Architectural Glass Specification Strip */}
          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Anchor, label: "Tekne & Sınıf", value: `${project.vesselName || project.title} · ${project.vesselType}` },
              { icon: Building2, label: "Tersane / Müşteri", value: project.clientName || "Özel Superyat" },
              { icon: MapPin, label: "Uygulama Lokasyonu", value: project.location || "Bodrum / Muğla" },
              { icon: Calendar, label: "Proje Dönemi & Kapsam", value: `${project.projectDate || "Anahtar Teslim"} · ${systems.length} Sistem` },
            ].map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xl"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)]/20 text-[var(--brand-primary)] border border-[var(--brand-primary)]/35">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-white/55">
                      {spec.label}
                    </div>
                    <div className="mt-0.5 text-xs font-extrabold text-white leading-snug">
                      {spec.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Turnkey Engineering Systems Matrix */}
      {systems.length > 0 ? (
        <section className="border-b border-slate-200/80 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                  MARINSIS ANAHTAR TESLİM MÜHENDİSLİK KAPSAMI
                </span>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
                  Bu Teknede Uygulanan Sistemler ({systems.length})
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700 border border-emerald-200 self-start sm:self-auto">
                <CheckCircle2 className="h-4 w-4" />
                Projelendirme · Montaj · Devreye Alma Tamamlandı
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {systems.map((sys) => {
                const meta = getSystemMeta(sys);
                const Icon = meta.icon;
                return (
                  <div
                    key={sys}
                    className="shine-media group flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 transition hover:-translate-y-0.5 hover:border-[var(--brand-primary)]/50 hover:bg-white hover:shadow-md"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                      style={{ backgroundColor: "var(--brand-dark)" }}
                    >
                      <Icon className="h-5 w-5 text-[var(--brand-accent)]" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-slate-900">
                        {sys}
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                        {meta.tag}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* 3. Main 2-Column Editorial Dossier + Zero-White-Void VIP Sidebar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left 8 Columns: Interactive Gallery Stage + Editorial Story + External Press Card */}
          <div className="lg:col-span-8 flex flex-col gap-7">
            <ProjectShowcaseClient
              title={project.title}
              images={gallery}
              logoDark={settings.logoDark}
            />

            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-9 shadow-sm">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
                <span className="h-0.5 w-6 bg-[var(--brand-primary)] rounded-full" />
                PROJE HİKAYESİ &amp; TEKNİK DETAYLAR
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-5">
                Mühendislik Yaklaşımımız &amp; Teslimat Özeti
              </h2>
              <div
                className="rich-content text-sm"
                dangerouslySetInnerHTML={{
                  __html: renderRichHtml(project.contentHtml || project.summary),
                }}
              />
            </div>

            {externalLinks.length > 0 ? (
              <div
                className="rounded-3xl p-6 sm:p-7 text-white shadow-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                style={{ backgroundColor: "var(--brand-dark)" }}
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
                    ULUSLARARASI KAYIT &amp; BASIN DOĞRULAMA
                  </div>
                  <div className="mt-1 text-base font-extrabold text-white">
                    {project.vesselName || project.title} — Dış Kaynak Bağlantıları
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {externalLinks.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vip-pill-btn border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {lnk.label.length > 34 ? `${lnk.label.slice(0, 34)}…` : lnk.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Right 4 Columns: Zero White-Void Top-to-Bottom Aligned Stack */}
          <aside className="lg:col-span-4 flex flex-col justify-between gap-6 h-full">
            {/* Card 1: Obsidian Technical Dossier Plaque */}
            <div
              className="rounded-3xl p-6 text-white shadow-xl"
              style={{ backgroundColor: "var(--brand-dark)" }}
            >
              <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
                TEKNİK PROJE KÜNYESİ
              </div>
              <h3 className="mt-1.5 text-lg font-extrabold text-white">
                {project.vesselName || project.title}
              </h3>

              <dl className="mt-5 divide-y divide-white/10 text-xs">
                <div className="flex justify-between gap-3 py-2.5">
                  <dt className="text-white/55">Müşteri / Tersane</dt>
                  <dd className="font-bold text-white text-right">{project.clientName}</dd>
                </div>
                <div className="flex justify-between gap-3 py-2.5">
                  <dt className="text-white/55">Tekne Sınıfı</dt>
                  <dd className="font-bold text-white text-right">{project.vesselType}</dd>
                </div>
                <div className="flex justify-between gap-3 py-2.5">
                  <dt className="text-white/55">Lokasyon</dt>
                  <dd className="font-bold text-white text-right">{project.location}</dd>
                </div>
                {project.projectDate ? (
                  <div className="flex justify-between gap-3 py-2.5">
                    <dt className="text-white/55">Dönem</dt>
                    <dd className="font-bold text-white text-right">{project.projectDate}</dd>
                  </div>
                ) : null}
                <div className="flex justify-between gap-3 py-2.5">
                  <dt className="text-white/55">Uygulanan Sistem</dt>
                  <dd className="font-bold text-[var(--brand-primary)] text-right">
                    {systems.length} Modül
                  </dd>
                </div>
              </dl>

              <div className="mt-5 pt-4 border-t border-white/10">
                <AuthorityBadge
                  label={settings.authorityLabel}
                  number={settings.authorityNumber}
                  variant="plaque"
                  className="w-full"
                />
              </div>
            </div>

            {/* Card 2: Marinsis Engineering Guarantee */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                <ShieldCheck className="h-4 w-4" />
                Marinsis Mühendislik Standardı
              </div>
              <ul className="mt-4 space-y-3 text-xs text-slate-700">
                {[
                  "Tersane & marinada yerinde mühendislik keşfi",
                  "Orijinal marine sertifikalı ekipman tedariki",
                  "Control4, JL Audio, Rockford, Simrad & B&G uzmanlığı",
                  "Devreye alma sonrası 7/24 Bodrum & Ege teknik servisi",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span className="font-medium leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3: Direct Superyacht Concierge CTA */}
            <div className="rounded-3xl border border-slate-200/80 bg-slate-900 p-6 text-white shadow-lg">
              <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                BODRUM SUPERYAT CONCIERGE
              </div>
              <h3 className="mt-1.5 text-base font-extrabold">
                Tekneniz İçin Benzer Sistem Mimarisi Planlayalım
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                Yeni inşa veya refit projeniz için mühendislik ekibimizle doğrudan görüşün.
              </p>
              <div className="mt-5 space-y-2.5">
                <Link
                  href="/teklif-al"
                  className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-3 text-xs font-bold text-white"
                >
                  Özel Proje Teklifi Al
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="vip-pill-btn border border-white/20 bg-white/10 py-2.5 text-xs font-bold text-white hover:bg-white/20"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Ara
                  </a>
                  <a
                    href={`https://wa.me/${settings.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vip-pill-btn bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* 4. Other Flagship Reference Projects Showcase */}
        {otherProjects.length > 0 ? (
          <div className="mt-16 border-t border-slate-200 pt-12">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
                  PORTFÖYÜMÜZDEN DİĞER PROJELER
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                  Diğer Amiral Referans Projelerimiz
                </h2>
              </div>
              <Link
                href="/projelerimiz"
                className="vip-pill-btn border border-slate-300 bg-white px-5 py-2 text-xs font-bold text-slate-800 hover:border-[var(--brand-primary)] self-start sm:self-auto"
              >
                Tüm Projeleri Gör
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {otherProjects.map((op) => (
                <Link
                  key={op.id}
                  href={`/projelerimiz/${op.slug}`}
                  className="group relative flex flex-col overflow-hidden rounded-3xl text-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
                  style={{ backgroundColor: "var(--brand-dark)" }}
                >
                  <div className="shine-media relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={op.coverImage || "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum.jpg"}
                      alt={op.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B111A] via-transparent to-transparent" />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[var(--brand-primary)] px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {op.vesselType}
                    </span>
                    <img
                      src={settings.logoDark}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3.5 h-6 w-auto opacity-85"
                      style={{ filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.65))" }}
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--brand-accent)]">
                      {op.location}
                    </div>
                    <h3 className="mt-1 text-base font-extrabold text-white group-hover:text-[var(--brand-accent)] transition line-clamp-1">
                      {op.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-white/70 line-clamp-2">
                      {op.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}
