"use client";

import React, { useState } from "react";
import { Pencil, Trash2, Plus, X, Save, Loader2 } from "lucide-react";
import { RichTextEditor } from "./RichTextEditor";
import { MultiImageUploader } from "./MultiImageUploader";
import { safeJsonParse } from "@/lib/utils";

export function AdminQuotesClient({
  initialQuotes,
}: {
  initialQuotes: Array<{
    id: number;
    quoteNo: string;
    vesselType: string;
    vesselLength: string | null;
    marinaLocation: string | null;
    systemsJson: string;
    cartItemsJson: string;
    fullName: string;
    email: string;
    phone: string;
    company: string | null;
    notes: string | null;
    status: string;
    adminOfferNote: string | null;
    createdAt: string;
  }>;
}) {
  const [list, setList] = useState(initialQuotes);
  const [selected, setSelected] = useState<(typeof initialQuotes)[0] | null>(null);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("new");
  const [saving, setSaving] = useState(false);

  const updateQuick = async (id: number, nextStatus: string) => {
    setList((prev) => prev.map((x) => (x.id === id ? { ...x, status: nextStatus } : x)));
    const cur = list.find((x) => x.id === id);
    await fetch("/api/admin/entities", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "quote",
        id,
        status: nextStatus,
        adminOfferNote: cur?.adminOfferNote || "",
      }),
    });
  };

  const saveModal = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await fetch("/api/admin/entities", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "quote",
          id: selected.id,
          status,
          adminOfferNote: note,
        }),
      });
      setList((prev) =>
        prev.map((x) =>
          x.id === selected.id ? { ...x, status, adminOfferNote: note } : x
        )
      );
      setSelected(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--brand-primary)]">
          CRM &amp; TEKLİF YÖNETİMİ
        </span>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Gelen Teklif Talepleri ({list.length})
        </h1>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="table-responsive">
          <table className="w-full min-w-[740px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3.5">Teklif No</th>
                <th className="px-4 py-3.5">Müşteri</th>
                <th className="px-4 py-3.5">Tekne &amp; Lokasyon</th>
                <th className="px-4 py-3.5">Durum</th>
                <th className="px-4 py-3.5 text-right">Detay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    Henüz teklif talebi bulunmuyor.
                  </td>
                </tr>
              ) : (
                list.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-extrabold text-[var(--brand-primary)]">
                      {q.quoteNo}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-900">{q.fullName}</div>
                      <div className="text-[11px] text-slate-500">
                        {q.phone} · {q.email}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">
                        {q.vesselType} ({q.vesselLength})
                      </div>
                      <div className="text-[11px] text-slate-500">{q.marinaLocation}</div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={q.status}
                        onChange={(e) => updateQuick(q.id, e.target.value)}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold"
                      >
                        <option value="new">Yeni</option>
                        <option value="reviewing">İnceleniyor</option>
                        <option value="quoted">Teklif Gönderildi</option>
                        <option value="approved">Onaylandı</option>
                        <option value="archived">Arşiv</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(q);
                          setStatus(q.status);
                          setNote(q.adminOfferNote || "");
                        }}
                        className="vip-pill-btn bg-slate-900 px-3.5 py-1.5 text-[11px] text-white"
                      >
                        İncele
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected ? (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base font-extrabold text-slate-900">
                {selected.quoteNo} — {selected.fullName}
              </h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-slate-500">Tekne</div>
                <div className="font-bold">
                  {selected.vesselType} · {selected.vesselLength}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-slate-500">İletişim</div>
                <div className="font-bold">
                  {selected.phone} · {selected.email}
                </div>
              </div>
            </div>
            <div className="text-xs">
              <div className="font-bold text-slate-700 mb-1">Seçilen Sistemler</div>
              <div className="flex flex-wrap gap-1.5">
                {safeJsonParse<string[]>(selected.systemsJson, []).map((s) => (
                  <span key={s} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            {safeJsonParse<Array<{ title: string; qty: number }>>(selected.cartItemsJson, []).length > 0 ? (
              <div className="text-xs">
                <div className="font-bold text-slate-700 mb-1">Sepet Ekipmanları</div>
                <ul className="space-y-1">
                  {safeJsonParse<Array<{ title: string; qty: number }>>(selected.cartItemsJson, []).map((ci, i) => (
                    <li key={i} className="rounded-lg bg-slate-50 px-3 py-1.5">
                      • {ci.title} (x{ci.qty})
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {selected.notes ? (
              <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                <strong>Müşteri Notu:</strong> {selected.notes}
              </div>
            ) : null}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Admin Teklif Notu (Üye Pasaportunda Görünür)
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-[var(--brand-primary)]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="vip-pill-btn border border-slate-200 px-4 py-2 text-xs text-slate-700"
              >
                Kapat
              </button>
              <button
                type="button"
                onClick={saveModal}
                disabled={saving}
                className="vip-pill-btn bg-[var(--brand-primary)] px-5 py-2 text-xs text-white"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Kaydet
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function AdminSimpleCrudClient({
  entity,
  title,
  initialItems,
}: {
  entity: "service" | "project" | "gallery";
  title: string;
  initialItems: Array<{
    id: number;
    title: string;
    subtitle?: string;
    contentHtml?: string;
    coverImage?: string;
    gallery?: string[];
  }>;
}) {
  const [items, setItems] = useState(initialItems);
  const [editing, setEditing] = useState<(typeof initialItems)[0] | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setIsNew(true);
    setEditing({
      id: 0,
      title: "",
      subtitle: "",
      contentHtml: "",
      coverImage: "",
      gallery: [],
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const payload =
        entity === "gallery"
          ? {
              entity,
              id: editing.id,
              title: editing.title,
              description: editing.subtitle,
              coverImage: editing.coverImage,
              photos: (editing.gallery || []).map((u) => ({
                url: u,
                caption: editing.title,
              })),
            }
          : entity === "project"
          ? {
              entity,
              id: editing.id,
              title: editing.title,
              summary: editing.subtitle,
              contentHtml: editing.contentHtml,
              coverImage: editing.coverImage,
              gallery: editing.gallery || [],
            }
          : {
              entity,
              id: editing.id,
              title: editing.title,
              shortDescription: editing.subtitle,
              contentHtml: editing.contentHtml,
              coverImage: editing.coverImage,
            };

      const res = await fetch("/api/admin/entities", {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        if (isNew && data.item) {
          setItems((prev) => [{ ...editing, id: data.item.id }, ...prev]);
        } else {
          setItems((prev) =>
            prev.map((x) => (x.id === editing.id ? editing : x))
          );
        }
        setEditing(null);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Silmek istediğinize emin misiniz?")) return;
    await fetch(`/api/admin/entities?entity=${entity}&id=${id}`, {
      method: "DELETE",
    });
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">
          {title} ({items.length})
        </h1>
        <button
          type="button"
          onClick={openNew}
          className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-5 py-2.5 text-xs text-white self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Yeni Ekle
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            {item.coverImage ? (
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">
                  {item.title}
                </h2>
                {item.subtitle ? (
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                    {item.subtitle}
                  </p>
                ) : null}
              </div>
              <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsNew(false);
                    setEditing(item);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Düzenle
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Sil
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing ? (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="my-auto w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base font-extrabold text-slate-900">
                {isNew ? "Yeni Kayıt" : "Kaydı Düzenle"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Başlık *</label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kısa Açıklama</label>
              <textarea
                rows={2}
                value={editing.subtitle || ""}
                onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs"
              />
            </div>
            {entity !== "gallery" ? (
              <RichTextEditor
                label="Detay İçerik (WYSIWYG)"
                value={editing.contentHtml || ""}
                onChange={(html) => setEditing({ ...editing, contentHtml: html })}
                minHeight={160}
              />
            ) : null}
            <MultiImageUploader
              images={editing.gallery || (editing.coverImage ? [editing.coverImage] : [])}
              coverImage={editing.coverImage || ""}
              folder={entity}
              onChange={(gallery, coverImage) =>
                setEditing({ ...editing, gallery, coverImage })
              }
            />
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="vip-pill-btn border border-slate-200 px-4 py-2 text-xs text-slate-700"
              >
                İptal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="vip-pill-btn bg-[var(--brand-primary)] px-6 py-2 text-xs text-white"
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
