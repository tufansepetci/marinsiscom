"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check, ArrowRight, ShieldCheck, Phone } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { formatPrice } from "@/lib/utils";

export function ProductDetailClient({
  product,
  gallery,
  logoDark,
  showPublicPrices,
  phone,
}: {
  product: {
    id: number;
    title: string;
    slug: string;
    sku: string;
    brand: string;
    primaryCategory: string;
    shortDescription: string;
    price: number | null;
    currency: string;
  };
  gallery: string[];
  logoDark: string;
  showPublicPrices: boolean;
  phone: string;
}) {
  const { addItem } = useQuoteCart();
  const [activeImg, setActiveImg] = useState(
    gallery[0] || "/uploads/marinsis/2021/11/simradnssevo3s.webp"
  );
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      sku: product.sku,
      brand: product.brand,
      coverImage: activeImg,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      {/* Ambient Blurred Stage Gallery (ZERO Black Letterbox Voids) */}
      <div className="lg:col-span-6 space-y-3">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 aspect-[4/3] shadow-lg">
          <img
            src={activeImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 blur-2xl scale-110"
          />
          <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
            <img
              src={activeImg}
              alt={product.title}
              className="max-h-full max-w-full rounded-2xl bg-white/95 object-contain p-4 shadow-xl"
            />
          </div>
          <img
            src={logoDark}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-5 z-20 h-7 w-auto opacity-85"
            style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.6))" }}
          />
        </div>

        {gallery.length > 1 ? (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {gallery.map((img, i) => (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => setActiveImg(img)}
                className={`h-16 w-20 shrink-0 overflow-hidden rounded-xl border bg-white p-1 transition ${
                  activeImg === img
                    ? "border-[var(--brand-primary)] ring-2 ring-[var(--brand-primary)]/25"
                    : "border-slate-200 opacity-75 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Product Info & Quote Actions */}
      <div className="lg:col-span-6 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[var(--brand-dark)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            {product.brand}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
            {product.primaryCategory}
          </span>
          {product.sku ? (
            <span className="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-500">
              SKU: {product.sku}
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900">
          {product.title}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {product.shortDescription ||
            "Marinsis yetkili tedarik ve Bodrum mühendislik kurulum desteğiyle sunulan profesyonel deniz elektroniği ekipmanı."}
        </p>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Fiyatlandırma &amp; Projelendirme
          </div>
          <div className="mt-1 text-xl font-extrabold text-[var(--brand-primary)]">
            {showPublicPrices && product.price
              ? formatPrice(product.price, product.currency)
              : "Size Özel Fiyatlandırılır / Proje Teklifi"}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Teknenizin mevcut NMEA 2000 ağına uyumluluk, montaj ve kalibrasyon dahil anahtar teslim fiyat teklifi.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleAdd}
            className={`vip-pill-btn btn-shine px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-lg ${
              added ? "bg-emerald-600" : "bg-[var(--brand-primary)]"
            }`}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" />
                Teklif Sepetine Eklendi
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                Teklif Sepetine Ekle
              </>
            )}
          </button>

          <Link
            href={`/teklif-al?product=${encodeURIComponent(product.slug)}`}
            className="vip-pill-btn border border-slate-300 bg-white px-6 py-3 text-xs sm:text-sm font-bold text-slate-900 hover:border-slate-900"
          >
            Doğrudan Teklif Al
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-slate-100 pt-5 text-xs">
          <div className="flex items-center gap-2.5 text-slate-600">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
            <span>Orijinal Marka Garantisi &amp; Yetkili Servis</span>
          </div>
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2.5 font-semibold text-slate-800 hover:text-[var(--brand-primary)]"
          >
            <Phone className="h-4 w-4 shrink-0 text-[var(--brand-accent)]" />
            <span>Teknik Destek: {phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
