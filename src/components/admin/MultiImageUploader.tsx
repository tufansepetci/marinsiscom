"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, Star, ChevronLeft, ChevronRight, X, Plus, Loader2 } from "lucide-react";

export function MultiImageUploader({
  images,
  coverImage,
  onChange,
  folder = "products",
  label = "Fotoğraf Galerisi & Kapak Görseli",
}: {
  images: string[];
  coverImage: string;
  onChange: (nextImages: string[], nextCover: string) => void;
  folder?: string;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState("");

  const uploadFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of files) {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("folder", folder);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (res.ok && data.url) uploaded.push(data.url);
      }
      if (uploaded.length > 0) {
        const merged = [...images, ...uploaded];
        onChange(merged, coverImage || merged[0]);
      }
    } finally {
      setUploading(false);
    }
  };

  const addUrl = () => {
    const u = urlInput.trim();
    if (!u) return;
    const merged = [...images, u];
    onChange(merged, coverImage || u);
    setUrlInput("");
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= images.length) return;
    const copy = [...images];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    onChange(copy, coverImage);
  };

  const remove = (idx: number) => {
    const removedUrl = images[idx];
    const next = images.filter((_, i) => i !== idx);
    const nextCover =
      removedUrl === coverImage ? next[0] || "" : coverImage;
    onChange(next, nextCover);
  };

  return (
    <div className="space-y-3">
      <label className="block text-xs font-bold text-slate-700">{label}</label>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files) uploadFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-5 text-center transition ${
          dragging
            ? "border-[var(--brand-primary)] bg-red-50/50"
            : "border-slate-200 bg-slate-50/70 hover:border-slate-300"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => {
            if (e.target.files) uploadFiles(e.target.files);
            e.target.value = "";
          }}
          className="hidden"
        />
        {uploading ? (
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand-primary)]">
            <Loader2 className="h-4 w-4 animate-spin" />
            Fotoğraflar yükleniyor...
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <UploadCloud className="h-7 w-7 text-[var(--brand-primary)]" />
            <div className="mt-2 text-xs font-bold text-slate-800">
              Çoklu fotoğraf sürükleyip bırakın veya seçin
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">
              JPG, PNG, WEBP · Vercel Blob / Lokal Depolama destekli
            </div>
          </div>
        )}
      </div>

      {/* Quick URL Add */}
      <div className="flex gap-2">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="Veya görsel URL yapıştırın (/uploads/... veya https://...)"
          className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
        />
        <button
          type="button"
          onClick={addUrl}
          className="vip-pill-btn bg-slate-800 px-4 py-2 text-xs text-white"
        >
          <Plus className="h-3.5 w-3.5" />
          Ekle
        </button>
      </div>

      {/* Interactive Thumbnail Grid */}
      {images.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((url, idx) => {
            const isCover = url === coverImage;
            return (
              <div
                key={`${url}-${idx}`}
                className={`overflow-hidden rounded-2xl border bg-white p-2 shadow-sm ${
                  isCover
                    ? "border-[var(--brand-primary)] ring-2 ring-[var(--brand-primary)]/20"
                    : "border-slate-200"
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                  <img src={url} alt="" className="h-full w-full object-cover" />
                  {isCover ? (
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-[var(--brand-primary)] px-2 py-0.5 text-[10px] font-bold text-white">
                      ★ Kapak
                    </span>
                  ) : null}
                </div>
                <div className="mt-2 flex items-center justify-between gap-1">
                  <button
                    type="button"
                    onClick={() => onChange(images, url)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold ${
                      isCover
                        ? "bg-red-50 text-[var(--brand-primary)]"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <Star className="h-3 w-3" />
                    Kapak
                  </button>
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => move(idx, -1)}
                      disabled={idx === 0}
                      className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      aria-label="Sola Taşı"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(idx, 1)}
                      disabled={idx === images.length - 1}
                      className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      aria-label="Sağa Taşı"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(idx)}
                      className="rounded p-1 text-red-500 hover:bg-red-50"
                      aria-label="Sil"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
