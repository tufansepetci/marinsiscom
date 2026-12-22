import React from "react";
import Link from "next/link";
import { desc, sql } from "drizzle-orm";
import {
  Package,
  FileText,
  Users,
  Mail,
  Settings,
  Images,
  Compass,
  Plus,
  ArrowRight,
} from "lucide-react";
import { db } from "@/db";
import { products, quotes, users, contactMessages } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [
    admin,
    prodCount,
    quoteCount,
    userCount,
    msgCount,
    recentQuotes,
    recentUsers,
  ] = await Promise.all([
    requireAdmin(),
    db.select({ c: sql<number>`count(*)` }).from(products).get(),
    db.select({ c: sql<number>`count(*)` }).from(quotes).get(),
    db.select({ c: sql<number>`count(*)` }).from(users).get(),
    db.select({ c: sql<number>`count(*)` }).from(contactMessages).get(),
    db.select().from(quotes).orderBy(desc(quotes.id)).limit(5),
    db.select().from(users).orderBy(desc(users.id)).limit(5),
  ]);

  const kpis = [
    {
      label: "Katalog Ürünleri",
      value: prodCount?.c || 0,
      href: "/admin/products",
      icon: Package,
      color: "bg-red-50 text-[var(--brand-primary)]",
    },
    {
      label: "Teklif Talepleri",
      value: quoteCount?.c || 0,
      href: "/admin/quotes",
      icon: FileText,
      color: "bg-sky-50 text-[var(--brand-accent)]",
    },
    {
      label: "Kayıtlı Üyeler",
      value: userCount?.c || 0,
      href: "/admin/users",
      icon: Users,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "İletişim Mesajları",
      value: msgCount?.c || 0,
      href: "/admin/messages",
      icon: Mail,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Dark Brand Command Hero */}
      <div
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 text-white shadow-xl"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        <div className="arch-grid-overlay pointer-events-none absolute inset-0" />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Marinsis VIP Komuta Merkezi · Sistem Aktif
            </div>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold">
              Hoş geldiniz, {admin?.name}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-white/70">
              77+ deniz elektroniği ürünü, hizmetler, teklif talepleri ve canlı tema ayarlarını buradan yönetin.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/admin/products"
              className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-4 py-2.5 text-xs text-white"
            >
              <Plus className="h-4 w-4" />
              Yeni Ürün Ekle
            </Link>
            <Link
              href="/admin/settings"
              className="vip-pill-btn border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white hover:bg-white/20"
            >
              <Settings className="h-4 w-4" />
              Site Tasarımı
            </Link>
            <Link
              href="/admin/quotes"
              className="vip-pill-btn border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white hover:bg-white/20"
            >
              Teklif Talepleri
            </Link>
          </div>
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Link
              key={k.label}
              href={k.href}
              className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="text-xs font-semibold text-slate-500">{k.label}</div>
                <div className="mt-1 text-3xl font-extrabold text-slate-900">
                  {k.value}
                </div>
              </div>
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${k.color}`}>
                <Icon className="h-6 w-6" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity Split Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-slate-900">
              Son Teklif Talepleri
            </h2>
            <Link
              href="/admin/quotes"
              className="text-xs font-bold text-[var(--brand-primary)] hover:underline"
            >
              Tümünü Gör →
            </Link>
          </div>
          {recentQuotes.length === 0 ? (
            <p className="rounded-2xl bg-slate-50 p-6 text-center text-xs text-slate-500">
              Henüz teklif talebi gelmedi.
            </p>
          ) : (
            <div className="space-y-2.5">
              {recentQuotes.map((q) => (
                <Link
                  key={q.id}
                  href="/admin/quotes"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 hover:border-slate-300 transition"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-extrabold text-slate-900">
                      {q.quoteNo} · {q.fullName}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {q.vesselType} ({q.vesselLength}) · {q.marinaLocation}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--brand-dark)] px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                    {q.status}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-slate-900">
              Son Kayıtlı Hesaplar
            </h2>
            <Link
              href="/admin/users"
              className="text-xs font-bold text-[var(--brand-primary)] hover:underline"
            >
              Tümünü Gör →
            </Link>
          </div>
          <div className="space-y-2.5">
            {recentUsers.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-extrabold text-slate-900">
                    {u.name}
                  </div>
                  <div className="truncate text-[11px] text-slate-500">
                    {u.email}
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-slate-200 px-2.5 py-1 text-[10px] font-bold uppercase text-slate-700">
                  {u.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Studio Launchers */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Tasarım & Ayarlar Stüdyosu",
            desc: "Renkler, Hero Slider, KVKK & Fiyat Modu",
            href: "/admin/settings",
            icon: Settings,
          },
          {
            title: "Katalog Yöneticisi",
            desc: "77+ ürün, 1-tık durum & çoklu fotoğraf",
            href: "/admin/products",
            icon: Package,
          },
          {
            title: "Galeri Albümleri",
            desc: "2026 Lightbox albümleri ve fotoğraf yükleme",
            href: "/admin/gallery",
            icon: Images,
          },
          {
            title: "Hizmet Sayfaları",
            desc: "15 deniz elektroniği hizmeti WYSIWYG editör",
            href: "/admin/services",
            icon: Compass,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-[var(--brand-primary)] hover:shadow-md"
            >
              <Icon className="h-6 w-6 text-[var(--brand-primary)]" />
              <div className="mt-3 text-sm font-extrabold text-slate-900">
                {card.title}
              </div>
              <p className="mt-1 text-xs text-slate-500">{card.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-primary)]">
                Aç <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
