"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Building2,
  Palette,
  Sliders,
  ShieldCheck,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import {
  DEFAULT_SITE_SETTINGS,
  type SiteSettingsData,
  type HeroSlide,
} from "@/lib/settings-types";
import { RichTextEditor } from "./RichTextEditor";

export function AdminSettingsClient({
  initialSettings,
}: {
  initialSettings: SiteSettingsData;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"brand" | "theme" | "hero" | "legal">("brand");
  const [form, setForm] = useState<SiteSettingsData>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    setSavedToast(false);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSavedToast(true);
        router.refresh();
        setTimeout(() => setSavedToast(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  const resetTheme = () => {
    setForm((f) => ({
      ...f,
      brandPrimary: DEFAULT_SITE_SETTINGS.brandPrimary,
      brandAccent: DEFAULT_SITE_SETTINGS.brandAccent,
      brandDark: DEFAULT_SITE_SETTINGS.brandDark,
      brandSurface: DEFAULT_SITE_SETTINGS.brandSurface,
    }));
  };

  const updateSlide = (idx: number, patch: Partial<HeroSlide>) => {
    setForm((f) => ({
      ...f,
      heroSlides: f.heroSlides.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const addSlide = () => {
    setForm((f) => ({
      ...f,
      heroSlides: [
        ...f.heroSlides,
        {
          id: `slide-${Date.now()}`,
          badge: "YENİ ÇÖZÜM",
          title: "Yeni Hero Başlığı",
          subtitle: "Kısa açıklama metni...",
          image: "/uploads/marinsis/2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg",
          shortLabel: "Yeni Slayt",
          tag: "Marinsis",
          ctaLabel: "Teklif Al",
          ctaHref: "/teklif-al",
          secondaryLabel: "Ürünler",
          secondaryHref: "/urunler",
          fxMode: "ocean",
        },
      ],
    }));
  };

  const removeSlide = (idx: number) => {
    setForm((f) => ({
      ...f,
      heroSlides: f.heroSlides.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
            4 SEKMELİ CANLI STÜDYO
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Site Tasarımı &amp; Ayarlar
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {savedToast ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Canlı Siteye Uygulandı
            </span>
          ) : null}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-6 py-2.5 text-xs text-white shadow-md"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Ayarları Kaydet
          </button>
        </div>
      </div>

      {/* 4 Studio Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
        {[
          { id: "brand", label: "Marka, İletişim & Belge", icon: Building2 },
          { id: "theme", label: "Tema Renkleri & Görünüm", icon: Palette },
          { id: "hero", label: "Hero Slider Yönetimi", icon: Sliders },
          { id: "legal", label: "KVKK & Çerez Metinleri", icon: ShieldCheck },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                active
                  ? "bg-[var(--brand-dark)] text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Brand & Contact */}
      {tab === "brand" ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { key: "siteTitle", label: "Site Başlığı" },
            { key: "companyName", label: "Şirket Ünvanı" },
            { key: "tagline", label: "Marka Sloganı" },
            { key: "authorityLabel", label: "Yetki / Servis Belgesi Başlığı" },
            { key: "authorityNumber", label: "Yetki / Belge No veya Alt Bilgi" },
            { key: "phone", label: "Telefon" },
            { key: "whatsapp", label: "WhatsApp (905XXXXXXXXX)" },
            { key: "email", label: "E-Posta" },
            { key: "address", label: "Adres" },
            { key: "workingHours", label: "Çalışma Saatleri" },
            { key: "instagram", label: "Instagram URL" },
            { key: "facebook", label: "Facebook URL" },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {f.label}
              </label>
              <input
                type="text"
                value={String(form[f.key as keyof SiteSettingsData] || "")}
                onChange={(e) =>
                  setForm({ ...form, [f.key]: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs outline-none focus:border-[var(--brand-primary)]"
              />
            </div>
          ))}
        </div>
      ) : null}

      {/* Tab 2: Theme Colors & Feature Toggles */}
      {tab === "theme" ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900">
                Canlı CSS Renk Tokenları
              </h2>
              <button
                type="button"
                onClick={resetTheme}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[var(--brand-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Varsayılana Sıfırla
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: "brandPrimary", label: "Ana Marka Rengi (--brand-primary)" },
                { key: "brandAccent", label: "İkincil Vurgu (--brand-accent)" },
                { key: "brandDark", label: "Koyu Yüzey (--brand-dark)" },
                { key: "brandSurface", label: "Açık Arkaplan (--brand-surface)" },
              ].map((c) => (
                <div key={c.key} className="rounded-2xl border border-slate-200 p-3">
                  <label className="block text-[11px] font-bold text-slate-600 mb-2">
                    {c.label}
                  </label>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="color"
                      value={String(form[c.key as keyof SiteSettingsData])}
                      onChange={(e) =>
                        setForm({ ...form, [c.key]: e.target.value })
                      }
                      className="h-9 w-12 cursor-pointer rounded-lg border border-slate-200"
                    />
                    <input
                      type="text"
                      value={String(form[c.key as keyof SiteSettingsData])}
                      onChange={(e) =>
                        setForm({ ...form, [c.key]: e.target.value })
                      }
                      className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 font-mono text-xs uppercase"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <label className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 cursor-pointer">
                <div>
                  <div className="text-xs font-extrabold text-slate-900">
                    Açık Fiyat Modu (Public Price Mode)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Kapalıyken ürünlerde &ldquo;Size Özel Fiyatlandırılır&rdquo; yazar.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.showPublicPrices}
                  onChange={(e) =>
                    setForm({ ...form, showPublicPrices: e.target.checked })
                  }
                  className="h-4 w-4 accent-[var(--brand-primary)]"
                />
              </label>

              <label className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 cursor-pointer">
                <div>
                  <div className="text-xs font-extrabold text-slate-900">
                    Çerez Onay Banner&apos;ını Göster
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Ziyaretçilere KVKK &amp; çerez tercih barını gösterir.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.showCookieBanner}
                  onChange={(e) =>
                    setForm({ ...form, showCookieBanner: e.target.checked })
                  }
                  className="h-4 w-4 accent-[var(--brand-primary)]"
                />
              </label>
            </div>
          </div>

          {/* Live Interactive Brand Preview Card */}
          <div className="lg:col-span-5">
            <div
              className="rounded-3xl p-6 text-white shadow-xl"
              style={{ backgroundColor: form.brandDark }}
            >
              <div className="text-[11px] font-bold uppercase tracking-widest opacity-70">
                Canlı Tema Önizleme
              </div>
              <h3 className="mt-2 text-xl font-extrabold">{form.companyName}</h3>
              <p className="mt-1 text-xs opacity-75">{form.tagline}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span
                  className="rounded-full px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: form.brandPrimary }}
                >
                  Ana Buton (Teklif Al)
                </span>
                <span
                  className="rounded-full px-4 py-2 text-xs font-bold text-white"
                  style={{ backgroundColor: form.brandAccent }}
                >
                  Vurgu Rozeti
                </span>
              </div>
              <div
                className="mt-5 rounded-2xl p-4 text-slate-900 text-xs"
                style={{ backgroundColor: form.brandSurface }}
              >
                <strong>Sayfa Yüzeyi Önizlemesi:</strong> Katalog kartları ve içerik blokları bu zemin tonunda görünür.
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Tab 3: Hero Slider Manager */}
      {tab === "hero" ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addSlide}
              className="vip-pill-btn bg-[var(--brand-dark)] px-4 py-2 text-xs text-white"
            >
              <Plus className="h-4 w-4" />
              Yeni Slayt Ekle
            </button>
          </div>
          {form.heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="text-xs font-extrabold text-slate-800">
                  Slayt #{idx + 1} — {slide.shortLabel}
                </div>
                <button
                  type="button"
                  onClick={() => removeSlide(idx)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Kaldır
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={slide.badge}
                  onChange={(e) => updateSlide(idx, { badge: e.target.value })}
                  placeholder="Üst Rozet"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={slide.shortLabel}
                  onChange={(e) => updateSlide(idx, { shortLabel: e.target.value })}
                  placeholder="Dock Kısa Başlık"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={slide.tag}
                  onChange={(e) => updateSlide(idx, { tag: e.target.value })}
                  placeholder="Dock Alt Etiket"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => updateSlide(idx, { title: e.target.value })}
                  placeholder="Ana Başlık"
                  className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold"
                />
                <select
                  value={slide.fxMode || "ocean"}
                  onChange={(e) =>
                    updateSlide(idx, {
                      fxMode: e.target.value as "ocean" | "radar" | "horizon",
                    })
                  }
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="ocean">WebGL FX: Ege Deniz Akışı</option>
                  <option value="radar">WebGL FX: Radar Tarama</option>
                  <option value="horizon">WebGL FX: Ufuk Işığı</option>
                </select>
                <input
                  type="text"
                  value={slide.subtitle}
                  onChange={(e) => updateSlide(idx, { subtitle: e.target.value })}
                  placeholder="Alt Açıklama"
                  className="sm:col-span-3 rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={slide.image}
                  onChange={(e) => updateSlide(idx, { image: e.target.value })}
                  placeholder="Görsel URL"
                  className="sm:col-span-3 rounded-xl border border-slate-200 px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* Tab 4: KVKK & Cookie Texts */}
      {tab === "legal" ? (
        <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <RichTextEditor
            label="KVKK Aydınlatma Metni (/kvkk)"
            value={form.kvkkHtml}
            onChange={(html) => setForm({ ...form, kvkkHtml: html })}
            minHeight={220}
          />
          <RichTextEditor
            label="Çerez Politikası (/cerez-politikasi)"
            value={form.cookiePolicyHtml}
            onChange={(html) => setForm({ ...form, cookiePolicyHtml: html })}
            minHeight={220}
          />
        </div>
      ) : null}
    </div>
  );
}
