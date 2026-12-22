"use client";

import React from "react";
import Link from "next/link";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";

export function QuoteCartDrawer() {
  const { items, totalCount, drawerOpen, setDrawerOpen, updateQty, removeItem, clearCart } =
    useQuoteCart();

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] flex justify-end bg-black/55 backdrop-blur-sm">
      <div
        className="fixed inset-0"
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div
          className="flex items-center justify-between px-5 py-4 text-white"
          style={{ backgroundColor: "var(--brand-dark)" }}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[var(--brand-primary)]" />
            <div>
              <h3 className="text-sm font-bold">Teklif Sepetim</h3>
              <p className="text-[11px] text-white/65">
                {totalCount} ürün seçildi · Özel fiyatlandırma
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Kapat"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-800">
                Teklif sepetiniz şu an boş
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Katalogdan ilgilendiğiniz Simrad, B&amp;G veya Lowrance ekipmanlarını ekleyerek tek seferde kurumsal teklif alabilirsiniz.
              </p>
              <Link
                href="/urunler"
                onClick={() => setDrawerOpen(false)}
                className="vip-pill-btn mt-5 bg-[var(--brand-primary)] px-5 py-2.5 text-xs text-white"
              >
                Ürün Kataloğunu İncele
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3"
                >
                  <img
                    src={item.coverImage || "/uploads/marinsis/2021/11/simradnssevo3s.webp"}
                    alt={item.title}
                    className="h-16 w-16 shrink-0 rounded-xl bg-white object-contain p-1.5 border border-slate-100"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-primary)]">
                      {item.brand}
                    </div>
                    <Link
                      href={`/urunler/${item.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="line-clamp-2 text-xs font-bold text-slate-900 hover:text-[var(--brand-primary)]"
                    >
                      {item.title}
                    </Link>
                    {item.sku ? (
                      <div className="mt-0.5 text-[10px] text-slate-500">
                        SKU: {item.sku}
                      </div>
                    ) : null}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-slate-200 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQty(item.productId, item.qty - 1)}
                          className="px-2 py-1 text-slate-600 hover:text-slate-900"
                          aria-label="Azalt"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-slate-800">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.productId, item.qty + 1)}
                          className="px-2 py-1 text-slate-600 hover:text-slate-900"
                          aria-label="Artır"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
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
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-slate-200 bg-slate-50 p-4 space-y-2.5">
            <Link
              href="/teklif-al"
              onClick={() => setDrawerOpen(false)}
              className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-3 text-xs font-bold text-white shadow-lg"
            >
              Teklif Sihirbazına Aktar ({totalCount} Ürün)
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="w-full py-1.5 text-center text-[11px] font-semibold text-slate-500 hover:text-red-600"
            >
              Sepeti Temizle
            </button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
