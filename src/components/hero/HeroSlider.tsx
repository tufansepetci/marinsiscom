"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Radio,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { HeroSlide } from "@/lib/settings-types";

const HeroSceneFX = dynamic(
  () => import("./HeroSceneFX").then((m) => m.HeroSceneFX),
  { ssr: false }
);

const QUICK_PILLS = [
  { label: "Marine Ses", href: "/hizmetlerimiz/ses-sistemleri" },
  { label: "Otomasyon", href: "/hizmetlerimiz/otomasyon-sistemleri" },
  { label: "Seyir & Radar", href: "/hizmetlerimiz/seyir-sistemleri" },
  { label: "FLIR & Axis", href: "/hizmetlerimiz/yangin-kamera-ve-alarm-sistemleri" },
  { label: "Starlink & Data", href: "/urunler?category=Deniz%20%C4%B0nterneti%20%26%20Uydu" },
  { label: "18 Yat Markası", href: "/yat-markalari" },
  { label: "Kaptan & Ekip", href: "/kaptan-ve-konsiyerj" },
];

const TICKER_HIGHLIGHTS = [
  { tag: "MARİNSİS × BİLCELL", text: "2000'den Beri Yalıkavak · Bodrum · Turunç · Didim · Göcek" },
  { tag: "115+ EKİPMAN", text: "JL Audio · Rockford · Control4 · Simrad · B&G · FLIR · Axis" },
  { tag: "REFERANS", text: "M/Y JOY 70m · Almasarrah 44m · Primero 34m · Aresya · Ashleyrose" },
];

const AUTOPLAY_MS = 6500;

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const safeSlides = slides.length > 0 ? slides : [];
  const activeSlide = safeSlides[activeIdx] || safeSlides[0];

  useEffect(() => {
    if (paused || safeSlides.length <= 1) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % safeSlides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, safeSlides.length]);

  useEffect(() => {
    const activeCard = cardRefs.current[activeIdx];
    const container = dockRef.current;
    if (!activeCard || !container) return;
    const targetLeft =
      activeCard.offsetLeft - container.clientWidth / 2 + activeCard.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeIdx]);

  if (!activeSlide) return null;

  const goPrev = () =>
    setActiveIdx((i) => (i - 1 + safeSlides.length) % safeSlides.length);
  const goNext = () =>
    setActiveIdx((i) => (i + 1) % safeSlides.length);

  const scrollDock = (dir: -1 | 1) => {
    const container = dockRef.current;
    if (!container) return;
    container.scrollBy({
      left: dir * Math.max(320, container.clientWidth * 0.65),
      behavior: "smooth",
    });
  };

  const formattedIdx = String(activeIdx + 1).padStart(2, "0");
  const formattedTotal = String(safeSlides.length).padStart(2, "0");

  return (
    <section
      className="vip-hero-stage relative flex flex-col justify-between overflow-hidden text-white"
      style={{ backgroundColor: "var(--brand-dark)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background Slides: Ultra-Smooth 1450ms Cross-Dissolve + Subtle Ken Burns Drift */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {safeSlides.map((slide, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-[1450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isCurrent ? "opacity-100 scale-100" : "opacity-0 scale-[1.035]"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover object-right"
              />
              {isCurrent ? (
                <HeroSceneFX imageSrc={slide.image} mode={slide.fxMode || "ocean"} />
              ) : null}
            </div>
          );
        })}

        {/* Directional Left-Only Scrim: Crisp dark space for left text, crystal-clear hero product on RIGHT */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(94deg, rgba(6,10,18,0.96) 0%, rgba(6,10,18,0.85) 36%, rgba(6,10,18,0.36) 55%, rgba(6,10,18,0.08) 76%, rgba(6,10,18,0.03) 100%)",
          }}
        />
        {/* Volumetric Luxury Ambient Light Beam across Left Editorial Stage */}
        <div className="hero-ambient-beam absolute inset-y-0 left-0 w-[56%] mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060A12] via-[#060A12]/20 to-black/20" />
        <div className="arch-grid-overlay absolute inset-0 opacity-35" />
      </div>

      {/* Main Split Editorial Stage: Seamless Cross-Dissolve Text strictly on LEFT */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 sm:px-6 lg:px-10 py-4 sm:py-5">
        <div className="w-full lg:max-w-[49%] space-y-4">
          {/* Top Row: Smooth Cross-Dissolving Badge + Static Slide Counter & Arrows */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="grid items-center">
              {safeSlides.map((slide, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <div
                    key={slide.id}
                    className={`[grid-area:1/1] inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCurrent
                        ? "opacity-100 blur-0 translate-y-0"
                        : "opacity-0 blur-[4px] translate-y-0.5 pointer-events-none select-none"
                    }`}
                    aria-hidden={!isCurrent}
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--brand-primary)] animate-pulse" />
                    <span className="truncate">{slide.badge}</span>
                  </div>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 backdrop-blur-xl">
              <span className="font-mono text-[11px] font-bold text-white/90 px-1">
                {formattedIdx} <span className="text-white/40">/</span> {formattedTotal}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Önceki Slayt"
                className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary)] transition"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Sonraki Slayt"
                className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary)] transition"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Silky-Smooth Cross-Dissolving Headline + Subtitle + CTAs (Zero Layout Shift) */}
          <div className="grid">
            {safeSlides.map((slide, idx) => {
              const isCurrent = idx === activeIdx;
              const HeadingTag = isCurrent ? "h1" : "div";
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isCurrent}
                  className={`[grid-area:1/1] space-y-3.5 transition-all duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isCurrent
                      ? "opacity-100 blur-0 translate-y-0 pointer-events-auto"
                      : "opacity-0 blur-[6px] translate-y-1.5 pointer-events-none select-none"
                  }`}
                >
                  <HeadingTag
                    className="hero-headline-sweep font-extrabold tracking-tight"
                    style={{
                      fontSize: "clamp(1.6rem, 2.75vw, 2.72rem)",
                      lineHeight: 1.1,
                      textWrap: "balance",
                    }}
                  >
                    {slide.title}
                  </HeadingTag>

                  <p className="max-w-xl text-xs sm:text-sm lg:text-[14.5px] leading-relaxed text-white/85">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href={slide.ctaHref || "/teklif-al"}
                      tabIndex={isCurrent ? 0 : -1}
                      className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-[0_10px_28px_rgba(237,43,46,0.42)]"
                    >
                      <span>{slide.ctaLabel || "Özel Teklif Al"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={slide.secondaryHref || "/urunler"}
                      tabIndex={isCurrent ? 0 : -1}
                      className="vip-pill-btn border border-white/25 bg-black/35 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white backdrop-blur-md hover:bg-white/15"
                    >
                      <Compass className="h-4 w-4 text-[var(--brand-accent)]" />
                      <span>{slide.secondaryLabel || "Ürün Kataloğu"}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Redesigned Compact Architectural Quick-Explore Bento Box (strictly inside LEFT column, never touches right visual) */}
          <div className="mt-2 max-w-[540px] rounded-2xl border border-white/12 bg-black/48 p-3 backdrop-blur-xl shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
            <div className="mb-2 flex items-center justify-between gap-2 border-b border-white/10 pb-1.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white/75">
                <Sparkles className="h-3 w-3 text-[var(--brand-primary)]" />
                Hızlı Keşfet
              </span>
              <span className="text-[10px] font-semibold text-[var(--brand-accent)]">
                {activeSlide.shortLabel} · {activeSlide.tag}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {QUICK_PILLS.map((pill) => (
                <Link
                  key={pill.label}
                  href={pill.href}
                  className="group flex items-center justify-between gap-1 rounded-lg border border-white/10 bg-white/[0.045] px-2.5 py-1.5 text-[11px] font-semibold text-white/85 transition hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary)]/20 hover:text-white"
                >
                  <span className="truncate">{pill.label}</span>
                  <ArrowRight className="h-2.5 w-2.5 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:text-[var(--brand-primary)]" />
                </Link>
              ))}
              <Link
                href="/marinalar"
                className="group flex items-center justify-between gap-1 rounded-lg border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/12 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)]/25"
              >
                <span className="truncate">18 Marina</span>
                <ArrowRight className="h-2.5 w-2.5 shrink-0 text-[var(--brand-accent)] transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Locked Strip: Quiet Dark-Glass Ticker + Full-Row 12-Slide VIP Dock */}
      <div className="relative z-10 w-full shrink-0">
        {/* Quiet Dark-Glass Ticker */}
        <div className="border-t border-white/10 bg-[#0A0E16]/82 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8 py-1.5 text-[11px]">
            <div className="flex flex-nowrap items-center gap-5">
              {TICKER_HIGHLIGHTS.map((item, idx) => (
                <div key={idx} className="flex shrink-0 items-center gap-2 whitespace-nowrap">
                  <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white/90">
                    {item.tag}
                  </span>
                  <span className="text-white/75">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="hidden 2xl:flex shrink-0 items-center gap-4 text-white/70 whitespace-nowrap">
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

        {/* Full-Width Edge-to-Edge 12-Slide VIP Thumbnail Dock */}
        <div className="border-t border-white/10 bg-[#060910]/95 backdrop-blur-xl">
          <div className="relative flex w-full items-center gap-2 px-2.5 sm:px-4 py-2">
            <button
              type="button"
              onClick={() => scrollDock(-1)}
              aria-label="Slayt Şeridini Sola Kaydır"
              className="hidden sm:flex h-11 w-8 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-white/80 hover:border-[var(--brand-primary)] hover:bg-white/15 hover:text-white transition"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div
              ref={dockRef}
              className="flex flex-1 items-stretch gap-2.5 overflow-x-auto no-scrollbar scroll-smooth"
            >
              {safeSlides.map((slide, idx) => {
                const isActive = idx === activeIdx;
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <button
                    key={slide.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group relative flex shrink-0 basis-[210px] sm:basis-[220px] lg:basis-[calc((100%-40px)/5)] xl:basis-[calc((100%-50px)/6)] items-center gap-2.5 overflow-hidden rounded-xl border px-2 py-1.5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[var(--brand-primary)] bg-white/[0.12] shadow-[0_0_24px_rgba(237,43,46,0.28)]"
                        : "border-white/12 bg-white/[0.04] hover:border-white/30 hover:bg-white/[0.09]"
                    }`}
                  >
                    <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-950 ring-1 ring-white/10">
                      <img
                        src={slide.image}
                        alt={slide.shortLabel}
                        className="h-full w-full object-cover object-right transition duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`absolute left-1 top-1 rounded px-1 text-[8px] font-extrabold leading-tight ${
                          isActive
                            ? "bg-[var(--brand-primary)] text-white"
                            : "bg-black/70 text-white/80"
                        }`}
                      >
                        {num}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[11.5px] font-bold text-white leading-snug">
                        {slide.shortLabel}
                      </div>
                      <div className="truncate text-[10px] font-medium text-white/60 leading-snug">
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

            <button
              type="button"
              onClick={() => scrollDock(1)}
              aria-label="Slayt Şeridini Sağa Kaydır"
              className="hidden sm:flex h-11 w-8 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-white/80 hover:border-[var(--brand-primary)] hover:bg-white/15 hover:text-white transition"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
