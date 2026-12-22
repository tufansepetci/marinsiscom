"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, ArrowRight, Check } from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import { formatPrice } from "@/lib/utils";

export interface CatalogProductItem {
  id: number;
  title: string;
  slug: string;
  sku: string;
  brand: string;
  primaryCategory: string;
  shortDescription: string;
  coverImage: string;
  price: number | null;
  currency: string;
  status: string;
}

export function ProductCard({
  product,
  showPublicPrices,
}: {
  product: CatalogProductItem;
  showPublicPrices: boolean;
}) {
  const { addItem } = useQuoteCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      sku: product.sku,
      brand: product.brand,
      coverImage: product.coverImage,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/urunler/${product.slug}`}
        className="shine-media relative block aspect-[4/3] w-full overflow-hidden bg-slate-100"
      >
        <img
          src={product.coverImage || "/uploads/marinsis/2021/11/simradnssevo3s.webp"}
          alt={product.title}
          className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[var(--brand-dark)]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
          {product.brand}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-slate-700 shadow-sm">
          {product.primaryCategory}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {product.sku ? (
            <div className="text-[11px] font-semibold text-slate-400">
              SKU: {product.sku}
            </div>
          ) : null}
          <Link href={`/urunler/${product.slug}`}>
            <h3 className="mt-1 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-[var(--brand-primary)] transition">
              {product.title}
            </h3>
          </Link>
          {product.shortDescription ? (
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
              {product.shortDescription}
            </p>
          ) : null}
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-extrabold text-[var(--brand-primary)]">
              {showPublicPrices && product.price
                ? formatPrice(product.price, product.currency)
                : "Size Özel Fiyatlandırılır"}
            </span>
            <Link
              href={`/urunler/${product.slug}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-950"
            >
              Detay
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`vip-pill-btn w-full py-2.5 text-xs font-bold ${
                justAdded
                  ? "bg-emerald-600 text-white"
                  : "bg-[var(--brand-dark)] text-white hover:bg-[var(--brand-primary)]"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Sepete Eklendi
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Teklif Sepetine Ekle
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
