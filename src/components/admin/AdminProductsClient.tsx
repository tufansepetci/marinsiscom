"use client";

import React, { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, X, Save, Loader2 } from "lucide-react";
import { RichTextEditor } from "./RichTextEditor";
import { MultiImageUploader } from "./MultiImageUploader";
import { safeJsonParse } from "@/lib/utils";

export interface AdminProductRow {
  id: number;
  title: string;
  slug: string;
  sku: string | null;
  brand: string;
  primaryCategory: string;
  shortDescription: string | null;
  descriptionHtml: string | null;
  coverImage: string | null;
  galleryJson: string;
  price: number | null;
  currency: string;
  status: string;
  featured: number;
}

export function AdminProductsClient({
  initialProducts,
}: {
  initialProducts: AdminProductRow[];
}) {
  const [items, setItems] = useState<AdminProductRow[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("Tümü");
  const [editing, setEditing] = useState<AdminProductRow | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    sku: "",
    brand: "Simrad",
    primaryCategory: "Chartplotter",
    shortDescription: "",
    descriptionHtml: "",
    coverImage: "",
    gallery: [] as string[],
    price: "",
    status: "active",
    featured: false,
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((p) => {
      if (brandFilter !== "Tümü" && p.brand !== brandFilter) return false;
      if (q) {
        const hay = `${p.title} ${p.sku || ""} ${p.brand} ${p.primaryCategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, search, brandFilter]);

  const openNew = () => {
    setIsNew(true);
    setEditing({} as AdminProductRow);
    setForm({
      title: "",
      sku: "",
      brand: "Simrad",
      primaryCategory: "Chartplotter",
      shortDescription: "",
      descriptionHtml: "",
      coverImage: "",
      gallery: [],
      price: "",
      status: "active",
      featured: false,
    });
  };

  const openEdit = (p: AdminProductRow) => {
    setIsNew(false);
    setEditing(p);
    const gal = safeJsonParse<string[]>(p.galleryJson, []);
    if (gal.length === 0 && p.coverImage) gal.push(p.coverImage);
    setForm({
      title: p.title,
      sku: p.sku || "",
      brand: p.brand,
      primaryCategory: p.primaryCategory,
      shortDescription: p.shortDescription || "",
      descriptionHtml: p.descriptionHtml || "",
      coverImage: p.coverImage || gal[0] || "",
      gallery: gal,
      price: p.price !== null && p.price !== undefined ? String(p.price) : "",
      status: p.status,
      featured: p.featured === 1,
    });
  };

  const quickStatus = async (id: number, status: string) => {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));
    await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const endpoint = isNew
        ? "/api/admin/products"
        : `/api/admin/products/${editing?.id}`;
      const method = isNew ? "POST" : "PATCH";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: form.price === "" ? null : Number(form.price),
        }),
      });
      const data = await res.json();
      if (res.ok && data.product) {
        if (isNew) {
          setItems((prev) => [data.product, ...prev]);
        } else {
          setItems((prev) =>
            prev.map((x) => (x.id === data.product.id ? data.product : x))
          );
        }
        setEditing(null);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
            KATALOG YÖNETİMİ
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Ürün Kataloğu ({items.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-5 py-2.5 text-xs text-white self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Yeni Ürün Ekle
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Ürün adı, SKU veya kategori ara..."
            className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-xs outline-none focus:border-[var(--brand-primary)]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["Tümü", "Simrad", "B&G", "Lowrance"].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBrandFilter(b)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                brandFilter === b
                  ? "bg-[var(--brand-dark)] text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Table */}
      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="table-responsive">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3.5">Ürün</th>
                <th className="px-4 py-3.5">Marka / Kategori</th>
                <th className="px-4 py-3.5">SKU</th>
                <th className="px-4 py-3.5">Durum (1-Tık)</th>
                <th className="px-4 py-3.5 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.coverImage || "/uploads/marinsis/2021/11/simradnssevo3s.webp"}
                        alt={p.title}
                        className="h-10 w-10 shrink-0 rounded-lg border border-slate-100 bg-white object-contain p-1"
                      />
                      <span className="font-bold text-slate-900 line-clamp-1 max-w-[260px]">
                        {p.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-[var(--brand-primary)]">{p.brand}</span>
                    <div className="text-[11px] text-slate-500">{p.primaryCategory}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">
                    {p.sku || "-"}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={p.status}
                      onChange={(e) => quickStatus(p.id, e.target.value)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-800 outline-none focus:border-[var(--brand-primary)]"
                    >
                      <option value="active">Aktif</option>
                      <option value="on_request">Talep Üzerine</option>
                      <option value="out_of_stock">Stokta Yok</option>
                      <option value="archived">Arşiv</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:border-slate-400 hover:text-slate-900"
                        aria-label="Düzenle"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="rounded-lg border border-slate-200 p-1.5 text-red-500 hover:border-red-300 hover:bg-red-50"
                        aria-label="Sil"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {editing ? (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="my-auto w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h2 className="text-lg font-extrabold text-slate-900">
                {isNew ? "Yeni Ürün Ekle" : "Ürünü Düzenle"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ürün Adı *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs outline-none focus:border-[var(--brand-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Stok Kodu (SKU)</label>
                <input
                  type="text"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs outline-none focus:border-[var(--brand-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Marka</label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs outline-none focus:border-[var(--brand-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
                <input
                  type="text"
                  value={form.primaryCategory}
                  onChange={(e) => setForm({ ...form, primaryCategory: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs outline-none focus:border-[var(--brand-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Dahili Fiyat (EUR — Fiyat Gizli Modda Sitede Görünmez)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="Opsiyonel"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs outline-none focus:border-[var(--brand-primary)]"
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 accent-[var(--brand-primary)]"
                  />
                  Anasayfada Öne Çıkar
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kısa Özet</label>
              <textarea
                rows={2}
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none focus:border-[var(--brand-primary)]"
              />
            </div>

            <RichTextEditor
              label="Detaylı Teknik Açıklama (WYSIWYG)"
              value={form.descriptionHtml}
              onChange={(html) => setForm({ ...form, descriptionHtml: html })}
              minHeight={160}
            />

            <MultiImageUploader
              images={form.gallery}
              coverImage={form.coverImage}
              folder="products"
              onChange={(gallery, coverImage) =>
                setForm({ ...form, gallery, coverImage })
              }
            />

            <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="vip-pill-btn border border-slate-200 px-5 py-2.5 text-xs text-slate-700"
              >
                İptal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-6 py-2.5 text-xs text-white"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Kaydet
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
