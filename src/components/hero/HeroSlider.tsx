"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Compass, Radio, ShieldCheck, Sparkles } from "lucide-react";
import type { HeroSlide } from "@/lib/settings-types";

const HeroSceneFX = dynamic(
  () => import("./HeroSceneFX").then((m) => m.HeroSceneFX),
  { ssr: false }
);

const QUICK_PILLS = [
  { label: "Seyir Sistemleri", href: "/hizmetlerimiz/seyir-sistemleri" },
  { label: "Simrad (52)", href: "/urunler?brand=Simrad" },
  { label: "B&G Yelken (22)", href: "/urunler?brand=B%26G" },
  { label: "Radar & 3D Sonar", href: "/urunler?category=Radar" },
  { label: "Yat Otomasyonu", href: "/hizmetlerimiz/otomasyon-sistemleri" },
  { label: "Ses & Multimedya", href: "/hizmetlerimiz/ses-sistemleri" },
  { label: "Güvenlik & Kamera", href: "/hizmetlerimiz/yangin-kamera-ve-alarm-sistemleri" },
];

const TICKER_HIGHLIGHTS = [
  { tag: "YETKİLİ SERVİS", text: "Bodrum & Ege Marinaları 7/24 Destek" },
  { tag: "77+ EKİPMAN", text: "Simrad · B&G · Lowrance Orijinal Tedarik" },
  { tag: "REFERANS", text: "M/Y JOY 70m · Almasarrah 44m · Primero 34m · Aresya · Ashleyrose" },
];

const AUTOPLAY_MS = 6500;

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeSlides = slides.length > 0 ? slides : [];
  const activeSlide = safeSlides[activeIdx] || safeSlides[0];

  useEffect(() => {
    if (paused || safeSlides.length <= 1) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % safeSlides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, safeSlides.length]);

  if (!activeSlide) return null;

  return (
    <section
      className="vip-hero-stage relative flex flex-col justify-between overflow-hidden text-white"
      style={{
        backgroundColor: "var(--brand-dark)",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background Slides (Static <img> fallback + SINGLE Active WebGL Context) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {safeSlides.map((slide, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isCurrent ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover"
              />
              {isCurrent ? (
                <HeroSceneFX imageSrc={slide.image} mode={slide.fxMode || "ocean"} />
              ) : null}
            </div>
          );
        })}

        {/* Editorial Scrim & Architectural Grid */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(8,13,22,0.88) 0%, rgba(8,13,22,0.62) 52%, rgba(8,13,22,0.45) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D16] via-transparent to-black/25" />
        <div className="arch-grid-overlay absolute inset-0 opacity-60" />
      </div>

      {/* Main Editorial Stage (Flex-1 centered so bottom dock ALWAYS locks flush to viewport bottom) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[var(--brand-primary)] animate-pulse" />
            <span>{activeSlide.badge}</span>
          </div>

          <h1
            className="hero-headline-sweep mt-3 font-extrabold tracking-tight"
            style={{
              fontSize: "clamp(1.75rem, 3.6vw, 3.35rem)",
              lineHeight: 1.09,
            }}
          >
            {activeSlide.title}
          </h1>

          <p className="mt-3 max-w-2xl text-xs sm:text-sm lg:text-base leading-relaxed text-white/80">
            {activeSlide.subtitle}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href={activeSlide.ctaHref || "/teklif-al"}
              className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-[0_10px_28px_rgba(237,43,46,0.4)]"
            >
              <span>{activeSlide.ctaLabel || "Özel Teklif Al"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={activeSlide.secondaryHref || "/urunler"}
              className="vip-pill-btn border border-white/25 bg-white/10 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white backdrop-blur-md hover:bg-white/20"
            >
              <Compass className="h-4 w-4 text-[var(--brand-accent)]" />
              <span>{activeSlide.secondaryLabel || "Ürün Kataloğu"}</span>
            </Link>
          </div>

          {/* Single-Row Hızlı Keşfet Pills */}
        </div>
        <div className="mt-5 flex w-full max-w-5xl items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/60 pr-1">
            <Sparkles className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
            Hızlı Keşfet:
          </span>
          {QUICK_PILLS.map((pill) => (
            <Link
              key={pill.label}
              href={pill.href}
              className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[11px] sm:text-[12px] font-semibold text-white/85 backdrop-blur-md transition hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary)]/20 hover:text-white"
            >
              {pill.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Locked Strip: Quiet Dark-Glass Ticker + Obsidian Mini-Photo Dock */}
      <div className="relative z-10 w-full shrink-0">
        {/* Quiet Dark-Glass Ticker */}
        <div className="border-t border-white/10 bg-[#0C0E13]/78 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8 py-2 text-[11px]">
            <div className="flex flex-nowrap items-center gap-5">
              {TICKER_HIGHLIGHTS.map((item, idx) => (
                <div key={idx} className="flex shrink-0 items-center gap-2 whitespace-nowrap">
                  <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white/85">
                    {item.tag}
                  </span>
                  <span className="text-white/75">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="hidden xl:flex shrink-0 items-center gap-4 text-white/65 whitespace-nowrap">
              <span className="inline-flex items-center gap-1.5">
                <Radio className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                NMEA 2000
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                Bodrum Merkez
              </span>
            </div>
          </div>
        </div>

        {/* Mini-Photo Obsidian + Brand-Accent Bottom Dock */}
        <div className="border-t border-white/10 bg-[#070B12]/92 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5">
            <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar lg:grid lg:grid-cols-5">
              {safeSlides.map((slide, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group relative flex min-w-[195px] lg:min-w-0 items-center gap-3 overflow-hidden rounded-2xl border p-2 text-left transition ${
                      isActive
                        ? "border-[var(--brand-primary)] bg-white/12 shadow-[0_0_24px_rgba(237,43,46,0.22)]"
                        : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.shortLabel}
                      className="h-10 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-white">
                        {slide.shortLabel}
                      </div>
                      <div className="truncate text-[10px] font-medium text-white/60">
                        {slide.tag}
                      </div>
                    </div>
                    {isActive ? (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-[2.5px]"
                        style={{
                          background:
                            "linear-gradient(90deg, var(--brand-primary), var(--brand-accent))",
                        }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
