import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  subtitle: string;
  badge?: string;
  image?: string;
  imageTag?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  pills?: string[];
}

export function PageBanner({
  title,
  subtitle,
  badge = "MARINSIS MARINE ELECTRONICS",
  image = "/uploads/marinsis/2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg",
  imageTag = "Bodrum · Yetkili Marine Elektronik",
  breadcrumbs = [],
  pills = [],
}: PageBannerProps) {
  return (
    <section
      className="relative overflow-hidden py-12 md:py-16 text-white"
      style={{ backgroundColor: "var(--brand-dark)" }}
    >
      {/* Layer 1: Ambient Color-Bleed */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 blur-2xl scale-110"
      />
      {/* Layer 2: Dark Editorial Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(125deg, color-mix(in srgb, var(--brand-dark) 94%, transparent) 0%, color-mix(in srgb, var(--brand-dark) 82%, transparent) 55%, color-mix(in srgb, var(--brand-dark) 92%, transparent) 100%)",
        }}
      />
      {/* Layer 3: Architectural Grid Overlay */}
      <div aria-hidden="true" className="arch-grid-overlay pointer-events-none absolute inset-0" />
      {/* Layer 4: Radial Brand Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
        style={{ background: "var(--brand-primary)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left col-lg-7 */}
          <div className="lg:col-span-7">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs text-white/80 backdrop-blur-md"
            >
              <Link href="/" className="hover:text-white transition">
                Anasayfa
              </Link>
              {breadcrumbs.map((bc, idx) => (
                <React.Fragment key={`${bc.label}-${idx}`}>
                  <ChevronRight className="h-3.5 w-3.5 text-white/45" />
                  {bc.href ? (
                    <Link href={bc.href} className="hover:text-white transition">
                      {bc.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-white">{bc.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            <div className="mb-3">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--brand-primary) 24%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--brand-primary) 50%, transparent)",
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]" />
                {badge}
              </span>
            </div>

            <h1
              className="font-extrabold tracking-tight text-white"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.8rem)", lineHeight: 1.15 }}
            >
              {title}
            </h1>

            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-white/75">
              {subtitle}
            </p>

            {pills.length > 0 ? (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {pills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-xs font-medium text-white/85 backdrop-blur-md"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          {/* Right col-lg-5: Framed rounded showcase photo card */}
          <div className="lg:col-span-5">
            <div className="shine-media relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]" />
                  {imageTag}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
