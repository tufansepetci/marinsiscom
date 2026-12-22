"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard, type CatalogProductItem } from "./ProductCard";

export function CatalogClient({
  products,
  brands,
  categories,
  showPublicPrices,
  initialBrand = "Tümü",
  initialCategory = "Tümü",
}: {
  products: CatalogProductItem[];
  brands: string[];
  categories: string[];
  showPublicPrices: boolean;
  initialBrand?: string;
  initialCategory?: string;
}) {
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedBrand !== "Tümü" && p.brand !== selectedBrand) return false;
      if (selectedCategory !== "Tümü" && p.primaryCategory !== selectedCategory) return false;
      if (q) {
        const hay = `${p.title} ${p.sku} ${p.brand} ${p.primaryCategory} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, search, selectedBrand, selectedCategory]);

  const resetFilters = () => {
    setSearch("");
    setSelectedBrand("Tümü");
    setSelectedCategory("Tümü");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Filter Bar */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Model, SKU veya kategori ara (örn: HALO, Zeus, AP44)..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-4 text-xs sm:text-sm text-slate-800 outline-none focus:border-[var(--brand-primary)] focus:bg-white"
            />
          </div>

          <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Marka:
            </span>
            {["Tümü", ...brands].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setSelectedBrand(b)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  selectedBrand === b
                    ? "bg-[var(--brand-primary)] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-4">
          {["Tümü", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCategory(c)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                selectedCategory === c
                  ? "bg-[var(--brand-dark)] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-400"
              }`}
            >
              {c}
            </button>
          ))}
          {(search || selectedBrand !== "Tümü" || selectedCategory !== "Tümü") ? (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-primary)] hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Filtreleri Sıfırla
            </button>
          ) : null}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 mb-5 flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>
          Toplam <strong className="text-slate-900">{filtered.length}</strong> ürün listeleniyor
        </span>
        {!showPublicPrices ? (
          <span className="rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold text-[var(--brand-primary)]">
            Fiyat Gizli VIP Katalog · Sepete Ekleyip Özel Teklif Alın
          </span>
        ) : null}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-sm font-bold text-slate-800">
            Aramanızla eşleşen ürün bulunamadı.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="vip-pill-btn mt-4 bg-[var(--brand-primary)] px-5 py-2.5 text-xs text-white"
          >
            Tüm Ürünleri Göster
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              showPublicPrices={showPublicPrices}
            />
          ))}
        </div>
      )}
    </div>
  );
}
