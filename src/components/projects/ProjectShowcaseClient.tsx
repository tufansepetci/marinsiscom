"use client";

import React, { useEffect, useState } from "react";
import { Expand, ChevronLeft, ChevronRight, X, Images } from "lucide-react";

export function ProjectShowcaseClient({
  title,
  images,
  logoDark,
}: {
  title: string;
  images: string[];
  logoDark: string;
}) {
  const safeImages =
    images.length > 0
      ? images
      : ["/uploads/marinsis/2020/09/daglarca-marinsis-bodrum.jpg"];
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowRight")
        setActiveIdx((i) => (i + 1) % safeImages.length);
      else if (e.key === "ArrowLeft")
        setActiveIdx((i) => (i - 1 + safeImages.length) % safeImages.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, safeImages.length]);

  const currentImg = safeImages[activeIdx] || safeImages[0];

  return (
    <div className="space-y-3">
      {/* Ambient Blurred Editorial Stage (ZERO black letterbox bars) */}
      <div
        onClick={() => setLightboxOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
        }}
        className="group relative cursor-pointer overflow-hidden rounded-3xl border border-slate-200/80 bg-[#0B111A] aspect-[16/9] shadow-xl"
      >
        <img
          src={currentImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 blur-2xl scale-110"
        />
        <img
          src={currentImg}
          alt={title}
          className="relative z-10 h-full w-full object-contain transition duration-700 group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        {/* Top-Right Zoom Trigger Pill */}
        <span className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md transition group-hover:bg-[var(--brand-primary)]">
          <Expand className="h-3.5 w-3.5" />
          Tam Ekran İncele
        </span>

        {safeImages.length > 1 ? (
          <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
            <Images className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
            {activeIdx + 1} / {safeImages.length}
          </span>
        ) : null}

        {/* Frameless Marinsis Watermark */}
        <img
          src={logoDark}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-5 z-20 h-8 sm:h-9 w-auto opacity-90"
          style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.65))" }}
        />
      </div>

      {/* Thumbnail Filmstrip (when multiple photos) */}
      {safeImages.length > 1 ? (
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {safeImages.map((img, i) => (
            <button
              key={`${img}-${i}`}
              type="button"
              onClick={() => setActiveIdx(i)}
              className={`h-16 w-24 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                i === activeIdx
                  ? "border-[var(--brand-primary)] shadow-md"
                  : "border-transparent opacity-65 hover:opacity-100"
              }`}
            >
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}

      {/* Fullscreen Animated Lightbox */}
      {lightboxOpen ? (
        <div className="fixed inset-0 z-[100] flex flex-col bg-[#06090F]/96 text-white backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="text-sm font-bold truncate pr-4">
              {title}{" "}
              <span className="ml-2 rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/80">
                {activeIdx + 1} / {safeImages.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Kapat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-4 sm:p-8 overflow-hidden">
            <div className="relative h-full w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-black/40">
              <img
                src={currentImg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 blur-2xl scale-110"
              />
              <img
                src={currentImg}
                alt={title}
                className="relative z-10 h-full w-full object-contain p-3"
              />
              <img
                src={logoDark}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 right-6 z-20 h-10 w-auto opacity-90"
                style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.7))" }}
              />
            </div>

            {safeImages.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx(
                      (activeIdx - 1 + safeImages.length) % safeImages.length
                    )
                  }
                  className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 hover:bg-[var(--brand-primary)] transition"
                  aria-label="Önceki"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((activeIdx + 1) % safeImages.length)
                  }
                  className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 hover:bg-[var(--brand-primary)] transition"
                  aria-label="Sonraki"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
