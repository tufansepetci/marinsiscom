"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Anchor,
  CheckCircle2,
  Phone,
  MessageCircle,
  Trash2,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { KvkkConsentField } from "@/components/legal/KvkkConsentField";
import { AuthorityBadge } from "@/components/legal/AuthorityBadge";

const VESSEL_TYPES = [
  { label: "Motoryat", desc: "12m – 45m+ özel motoryatlar" },
  { label: "Yelkenli Yat", desc: "Gezi & yarış yelkenlileri" },
  { label: "Bodrum Gulet", desc: "Klasik & modern guletler" },
  { label: "Katamaran", desc: "Yelkenli & power katamaran" },
  { label: "Sürat Teknesi / RIB", desc: "Day cruiser & tender" },
  { label: "Ticari / Superbot", desc: "Yolcu gemisi & ticari tekne" },
];

const SYSTEM_PACKAGES = [
  "Seyir Sistemleri (Chartplotter / Radar / Otopilot)",
  "Balıkçılık & 3D Sonar Sistemleri",
  "VHF / AIS / Uydu Haberleşme",
  "Yat Otomasyonu (Control4 / Crestron / Naviop)",
  "Marine Ses & Gizli Ayna TV Multimedya",
  "Kamera, FLIR Termal & Yangın / Alarm Güvenlik",
  "Marine Data, Starlink & Wi-Fi Altyapısı",
];

const BRAND_CHOICES = [
  "Simrad",
  "B&G",
  "Lowrance",
  "Intellian",
  "JL Audio",
  "Control4",
  "Crestron",
  "FLIR",
  "Naviop",
  "Marinsis Önerisi",
];

export function QuoteWizardClient({
  phone,
  whatsapp,
  authorityLabel,
  authorityNumber,
  initialSystem,
  initialProductTitle,
  initialMarina,
  defaultUser,
}: {
  phone: string;
  whatsapp: string;
  authorityLabel: string;
  authorityNumber: string;
  initialSystem?: string;
  initialProductTitle?: string;
  initialMarina?: string;
  defaultUser?: { name: string; email: string } | null;
}) {
  const { items, removeItem, clearCart } = useQuoteCart();

  const [vesselType, setVesselType] = useState("Motoryat");
  const [vesselLength, setVesselLength] = useState("15m – 24m");
  const [marinaLocation, setMarinaLocation] = useState(initialMarina || "Bodrum");
  const [systems, setSystems] = useState<string[]>(
    initialSystem ? [initialSystem] : [SYSTEM_PACKAGES[0]]
  );
  const [preferredBrands, setPreferredBrands] = useState<string[]>(["Simrad"]);
  const [timeline, setTimeline] = useState("1 – 3 Ay İçinde");
  const [notes, setNotes] = useState(
    initialProductTitle
      ? `İlgilendiğim ürün: ${initialProductTitle}\n`
      : ""
  );
  const [fullName, setFullName] = useState(defaultUser?.name || "");
  const [email, setEmail] = useState(defaultUser?.email || "");
  const [phoneInput, setPhoneInput] = useState("");
  const [company, setCompany] = useState("");
  const [kvkkAccepted, setKvkkAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successQuoteNo, setSuccessQuoteNo] = useState<string | null>(null);

  const toggleItem = (list: string[], setter: (v: string[]) => void, val: string) => {
    setter(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!kvkkAccepted) {
      setError("Devam etmek için KVKK Aydınlatma Metnini onaylamalısınız.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vesselType,
          vesselLength,
          marinaLocation,
          systems,
          preferredBrands,
          cartItems: items.map((i) => ({
            productId: i.productId,
            title: i.title,
            sku: i.sku,
            qty: i.qty,
          })),
          timeline,
          notes,
          fullName,
          email,
          phone: phoneInput,
          company,
          kvkkAccepted,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Teklif talebi gönderilemedi.");
        return;
      }
      setSuccessQuoteNo(data.quoteNo);
      clearCart();
    } catch {
      setError("Bağlantı hatası oluştu. Lütfen tekrar deneyin.");
    } finally {
      setSubmitting(false);
    }
  };

  if (successQuoteNo) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 text-center shadow-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
          Teklif Talebiniz Alındı!
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Bodrum mühendislik ekibimiz talebinizi inceleyip en geç 24 saat içinde size özel teknik ve ticari teklifle dönüş yapacaktır.
        </p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-100 px-5 py-2 text-sm font-extrabold text-[var(--brand-primary)]">
          Teklif Referans No: {successQuoteNo}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/urunler"
            className="vip-pill-btn bg-[var(--brand-dark)] px-6 py-3 text-xs font-bold text-white"
          >
            Ürün Kataloğuna Dön
          </Link>
          <Link
            href="/"
            className="vip-pill-btn border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-slate-800"
          >
            Anasayfa
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
      {/* Left 8 Columns: Guided Progressive Wizard */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-8 space-y-6 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm"
      >
        {/* Step 1: Vessel Type (Single-Select Precision Cards) */}
        <div>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-primary)] text-white text-[11px]">
              1
            </span>
            Tekne Tipi &amp; Temel Bilgiler
          </div>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {VESSEL_TYPES.map((vt) => {
              const active = vesselType === vt.label;
              return (
                <button
                  key={vt.label}
                  type="button"
                  onClick={() => setVesselType(vt.label)}
                  className={`rounded-2xl border p-3.5 text-left transition ${
                    active
                      ? "border-[var(--brand-primary)] bg-red-50/60 ring-2 ring-[var(--brand-primary)]/15"
                      : "border-slate-200 bg-slate-50/60 hover:border-slate-300"
                  }`}
                >
                  <div className="text-xs font-extrabold text-slate-900">
                    {vt.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {vt.desc}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tekne Boyu
              </label>
              <select
                value={vesselLength}
                onChange={(e) => setVesselLength(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-800 outline-none focus:border-[var(--brand-primary)]"
              >
                <option>10m Altı</option>
                <option>10m – 15m</option>
                <option>15m – 24m</option>
                <option>24m – 35m</option>
                <option>35m+ Superyat / Ticari</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Bağlama Limanı / Marina
              </label>
              <input
                type="text"
                value={marinaLocation}
                onChange={(e) => setMarinaLocation(e.target.value)}
                placeholder="Bodrum, Yalıkavak, Göcek..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Hedef Kurulum Takvimi
              </label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-800 outline-none focus:border-[var(--brand-primary)]"
              >
                <option>Acil (1 Ay İçinde)</option>
                <option>1 – 3 Ay İçinde</option>
                <option>Kışlama / Refit Dönemi</option>
                <option>Yeni İnşa (Tersane Projesi)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Step 2: Desired Systems & Brands */}
        <div className="border-t border-slate-100 pt-6">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-primary)] text-white text-[11px]">
              2
            </span>
            İstenen Sistem Paketleri &amp; Marka Tercihi
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {SYSTEM_PACKAGES.map((pkg) => {
              const selected = systems.includes(pkg);
              return (
                <button
                  key={pkg}
                  type="button"
                  onClick={() => toggleItem(systems, setSystems, pkg)}
                  className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                    selected
                      ? "border-[var(--brand-dark)] bg-[var(--brand-dark)] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                  }`}
                >
                  {pkg}
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <div className="text-xs font-bold text-slate-700 mb-2">
              Marka Tercihi
            </div>
            <div className="flex flex-wrap gap-1.5">
              {BRAND_CHOICES.map((b) => {
                const selected = preferredBrands.includes(b);
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => toggleItem(preferredBrands, setPreferredBrands, b)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                      selected
                        ? "bg-[var(--brand-primary)] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 3: Quote Cart Items (if any) */}
        {items.length > 0 ? (
          <div className="border-t border-slate-100 pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-primary)] text-white text-[11px]">
                  3
                </span>
                Teklif Sepetinizdeki Ekipmanlar ({items.length})
              </div>
              <Link
                href="/urunler"
                className="text-xs font-bold text-[var(--brand-primary)] hover:underline"
              >
                + Ürün Ekle
              </Link>
            </div>
            <div className="space-y-2">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="h-10 w-10 rounded-lg bg-white object-contain p-1 border border-slate-100"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-slate-900">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {item.brand} · Adet: {item.qty}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    className="text-slate-400 hover:text-red-600"
                    aria-label="Kaldır"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Step 4: Contact & KVKK */}
        <div className="border-t border-slate-100 pt-6">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)] mb-4">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-primary)] text-white text-[11px]">
              {items.length > 0 ? "4" : "3"}
            </span>
            İletişim Bilgileri &amp; Proje Notları
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Ad Soyad *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Adınız Soyadınız"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Telefon *
              </label>
              <input
                type="tel"
                required
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="+90 5XX XXX XX XX"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                E-Posta *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@domain.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tekne Adı / Tersane / Firma
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Opsiyonel"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
              />
            </div>
          </div>

          <div className="mt-3.5">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Ek Teknik Notlar / Mevcut Sistem Bilgisi
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Teknedeki mevcut ekran/otopilot markası veya özel talepleriniz..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
            />
          </div>

          <div className="mt-4">
            <KvkkConsentField
              checked={kvkkAccepted}
              onChange={setKvkkAccepted}
              id="quote-kvkk"
            />
          </div>

          {error ? (
            <div className="mt-3 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="vip-pill-btn btn-shine mt-5 w-full bg-[var(--brand-primary)] py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Talebiniz İletiliyor...
              </>
            ) : (
              <>
                Özel Proje &amp; Sistem Teklifimi Gönder
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Right 4 Columns: Zero White-Void Top-to-Bottom Aligned Stack */}
      <aside className="lg:col-span-4 flex flex-col justify-between gap-5 h-full">
        {/* Card 1: Live Interactive Selection Summary */}
        <div
          className="rounded-3xl p-6 text-white shadow-xl"
          style={{ backgroundColor: "var(--brand-dark)" }}
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
            <Sparkles className="h-3.5 w-3.5" />
            Canlı Seçim Özeti
          </div>
          <h3 className="mt-2 text-lg font-extrabold">
            {vesselType} · {vesselLength}
          </h3>
          <p className="text-xs text-white/65 mt-0.5">
            Lokasyon: {marinaLocation || "Belirtilmedi"} · {timeline}
          </p>

          <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-xs">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                Seçili Sistemler ({systems.length})
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {systems.length > 0 ? (
                  systems.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white"
                    >
                      {s.split("(")[0].trim()}
                    </span>
                  ))
                ) : (
                  <span className="text-white/50">Henüz sistem seçilmedi</span>
                )}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                Marka Tercihi
              </div>
              <div className="mt-1 text-white/90 font-semibold">
                {preferredBrands.join(", ") || "Marinsis Önerisi"}
              </div>
            </div>

            <div className="rounded-xl bg-white/[0.06] p-3 border border-white/10">
              <div className="text-[10px] uppercase tracking-wider text-white/55">
                Teklif Sepeti
              </div>
              <div className="text-xs font-bold text-white mt-0.5">
                {items.length > 0
                  ? `${items.length} ürün teklife otomatik eklenecek`
                  : "İsterseniz katalogdan ürün de ekleyebilirsiniz"}
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: 3-Step Process Card */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
            Süreç Nasıl İşler?
          </div>
          <ol className="mt-4 space-y-3.5 text-xs">
            {[
              {
                n: "01",
                t: "Talebiniz Mühendis Ekibe Düşer",
                d: "Tekne tipi, boyu ve seçtiğiniz ekipmanlar anında incelenir.",
              },
              {
                n: "02",
                t: "Uyumluluk & Yerinde Keşif Planı",
                d: "NMEA 2000 ağı, enerji ve montaj uyumluluğu projelendirilir.",
              },
              {
                n: "03",
                t: "24 Saatte Şeffaf Teklif Sunumu",
                d: "Cihaz + montaj + devreye alma dahil net kurumsal teklif iletilir.",
              },
            ].map((st) => (
              <li key={st.n} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-extrabold text-[var(--brand-primary)]">
                  {st.n}
                </span>
                <div>
                  <div className="font-bold text-slate-900">{st.t}</div>
                  <div className="text-slate-500 mt-0.5">{st.d}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Card 3: Direct Bodrum Concierge & Trust Card */}
        <div className="rounded-3xl border border-slate-200/80 bg-slate-900 p-6 text-white shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <Anchor className="h-4 w-4" />
            Bodrum Direkt Teknik Concierge
          </div>
          <p className="mt-2 text-xs text-white/75 leading-relaxed">
            Acil servis veya tersane refit planlaması için doğrudan mühendislik hattımıza bağlanabilirsiniz.
          </p>
          <div className="mt-4 space-y-2">
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="vip-pill-btn w-full bg-white text-xs font-bold text-slate-900 py-2.5"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
              {phone}
            </a>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="vip-pill-btn w-full bg-emerald-600 text-xs font-bold text-white py-2.5"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp ile Hızlı Görüş
            </a>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10">
            <AuthorityBadge
              label={authorityLabel}
              number={authorityNumber}
              variant="pill"
            />
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-white/60">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
            <span>KVKK Korumalı · 25+ Yıllık Bodrum Güvencesi</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
