"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Pause,
  Images,
  ArrowLeft,
} from "lucide-react";

export interface GalleryPhoto {
  url: string;
  caption?: string;
}

export interface GalleryAlbumItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage: string;
  photos: GalleryPhoto[];
}

export function GalleryClient({
  albums,
  logoDark,
  initialAlbumSlug,
}: {
  albums: GalleryAlbumItem[];
  logoDark: string;
  initialAlbumSlug?: string;
}) {
  const [search, setSearch] = useState("");
  const [activeAlbumSlug, setActiveAlbumSlug] = useState<string | null>(
    initialAlbumSlug || null
  );
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const filteredAlbums = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return albums;
    return albums.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    );
  }, [albums, search]);

  const activeAlbum = useMemo(
    () => albums.find((a) => a.slug === activeAlbumSlug) || null,
    [albums, activeAlbumSlug]
  );

  const activePhotos = activeAlbum?.photos || [];

  useEffect(() => {
    if (lightboxIdx === null || !playing || activePhotos.length <= 1) return;
    const id = setInterval(() => {
      setLightboxIdx((i) =>
        i === null ? 0 : (i + 1) % activePhotos.length
      );
    }, 3800);
    return () => clearInterval(id);
  }, [lightboxIdx, playing, activePhotos.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
        setPlaying(false);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? 0 : (i + 1) % activePhotos.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? 0
            : (i - 1 + activePhotos.length) % activePhotos.length
        );
      } else if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, activePhotos.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || lightboxIdx === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    if (Math.abs(diff) >= 45) {
      if (diff < 0) {
        setLightboxIdx((lightboxIdx + 1) % activePhotos.length);
      } else {
        setLightboxIdx((lightboxIdx - 1 + activePhotos.length) % activePhotos.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {!activeAlbum ? (
        <>
          {/* Centered Rounded Pill Search */}
          <div className="mx-auto max-w-lg mb-10">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Albüm veya sistem ara (örn: Gulet, Radar, Control4)..."
                className="w-full rounded-full border border-slate-200 bg-white py-3 pl-11 pr-5 text-sm text-slate-800 shadow-sm outline-none focus:border-[var(--brand-primary)]"
              />
            </div>
          </div>

          {/* 3-Column Album Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAlbums.map((alb) => (
              <button
                key={alb.id}
                type="button"
                onClick={() => setActiveAlbumSlug(alb.slug)}
                className="group text-left overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="shine-media relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <img
                    src={alb.coverImage || alb.photos[0]?.url}
                    alt={alb.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-black/55 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {alb.category}
                  </span>
                  <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-sm">
                    <Images className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                    {alb.photos.length}
                  </span>
                  {/* Frameless Brand Watermark */}
                  <img
                    src={logoDark}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3.5 right-4 h-7 w-auto opacity-90"
                    style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))" }}
                  />
                </div>
                <div className="p-5">
                  <h2 className="text-base font-extrabold text-slate-900 group-hover:text-[var(--brand-primary)] transition">
                    {alb.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {alb.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        /* Album Detail View */
        <div>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <button
                type="button"
                onClick={() => setActiveAlbumSlug(null)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)] hover:underline mb-2"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Tüm Albümlere Dön
              </button>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {activeAlbum.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {activeAlbum.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLightboxIdx(0);
                setPlaying(true);
              }}
              className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-5 py-2.5 text-xs font-bold text-white self-start sm:self-auto"
            >
              <Play className="h-3.5 w-3.5" />
              Slayt Gösterisini Başlat ({activePhotos.length})
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activePhotos.map((photo, idx) => (
              <button
                key={`${photo.url}-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 aspect-[4/3] text-left shadow-sm transition hover:shadow-xl"
              >
                {/* Blurred Ambient Copy Behind object-fit: contain (ZERO black voids) */}
                <img
                  src={photo.url}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 blur-xl scale-110"
                />
                <img
                  src={photo.url}
                  alt={photo.caption || activeAlbum.title}
                  className="relative z-10 h-full w-full object-contain p-1 transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 pr-28">
                  <span className="line-clamp-1 text-xs font-semibold text-white">
                    {photo.caption || activeAlbum.title}
                  </span>
                </div>
                <img
                  src={logoDark}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 right-4 z-20 h-7 w-auto opacity-90"
                  style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))" }}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Animated Lightbox Slider */}
      {lightboxIdx !== null && activePhotos[lightboxIdx] ? (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-[#06090F]/95 text-white backdrop-blur-xl"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/10">
            <div className="text-xs sm:text-sm font-bold truncate pr-4">
              {activeAlbum?.title}{" "}
              <span className="ml-2 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-white/80">
                {lightboxIdx + 1} / {activePhotos.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Duraklat
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Oynat
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxIdx(null);
                  setPlaying(false);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Main Stage (Ambient Blurred Backdrop + object-fit: contain + Frameless Watermark) */}
          <div className="relative flex flex-1 items-center justify-center p-4 sm:p-8 overflow-hidden">
            <div className="relative h-full w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-black/40">
              <img
                src={activePhotos[lightboxIdx].url}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 blur-2xl scale-110"
              />
              <img
                src={activePhotos[lightboxIdx].url}
                alt={activePhotos[lightboxIdx].caption || ""}
                className="relative z-10 h-full w-full object-contain p-2 sm:p-4"
              />
              {/* Frameless Brand Logo Watermark */}
              <img
                src={logoDark}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-5 z-20 h-9 sm:h-10 w-auto opacity-90"
                style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.65))" }}
              />
            </div>

            {activePhotos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + activePhotos.length) % activePhotos.length
                    )
                  }
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white hover:bg-[var(--brand-primary)] transition"
                  aria-label="Önceki"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % activePhotos.length)
                  }
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white hover:bg-[var(--brand-primary)] transition"
                  aria-label="Sonraki"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}
          </div>

          {/* Caption + Horizontal Thumbnail Filmstrip */}
          <div className="border-t border-white/10 bg-black/50 px-4 py-3 text-center">
            {activePhotos[lightboxIdx].caption ? (
              <p className="mb-2.5 text-xs sm:text-sm font-medium text-white/90">
                {activePhotos[lightboxIdx].caption}
              </p>
            ) : null}
            <div className="mx-auto flex max-w-4xl items-center justify-center gap-2 overflow-x-auto no-scrollbar">
              {activePhotos.map((ph, idx) => (
                <button
                  key={`${ph.url}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition ${
                    idx === lightboxIdx
                      ? "border-[var(--brand-primary)] ring-2 ring-[var(--brand-primary)]/40"
                      : "border-white/15 opacity-55 hover:opacity-100"
                  }`}
                >
                  <img src={ph.url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
