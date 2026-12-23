"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Search,
  ArrowRight,
  Compass,
  ShieldCheck,
  MessageCircle,
  Sparkles,
  LayoutDashboard,
  Home,
} from "lucide-react";
import type { SiteSettingsData } from "@/lib/settings-types";
import type { SessionPayload } from "@/lib/auth";
import { AuthorityBadge } from "@/components/legal/AuthorityBadge";
import { useQuoteCart } from "@/context/QuoteCartContext";

export interface HeaderServiceItem {
  id: number;
  title: string;
  slug: string;
  pillarTitle: string;
  shortDescription: string;
  coverImage: string;
}

export interface HeaderProductItem {
  id: number;
  title: string;
  slug: string;
  sku: string;
  brand: string;
  primaryCategory: string;
  coverImage: string;
}

type NavKey =
  | "home"
  | "services"
  | "catalog"
  | "projects"
  | "marinas"
  | "gallery"
  | "about"
  | "contact";

export function SiteHeader({
  settings,
  session,
  services,
  products,
}: {
  settings: SiteSettingsData;
  session: SessionPayload | null;
  services: HeaderServiceItem[];
  products: HeaderProductItem[];
}) {
  const pathname = usePathname();
  const { totalCount, setDrawerOpen } = useQuoteCart();

  const [sticky, setSticky] = useState(false);
  const [activeMega, setActiveMega] = useState<"services" | "catalog" | null>(null);
  const [hoveredNavKey, setHoveredNavKey] = useState<NavKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<"catalog" | "quote" | "corporate">("catalog");
  const [mobileSearch, setMobileSearch] = useState("");
  const [megaBrandFilter, setMegaBrandFilter] = useState<string>("Tümü");
  const [previewItem, setPreviewItem] = useState<{
    title: string;
    badge: string;
    subtitle: string;
    image: string;
    href: string;
  } | null>(null);

  const navListRef = useRef<HTMLUListElement | null>(null);
  const navItemRefs = useRef<Partial<Record<NavKey, HTMLLIElement | null>>>({});
  const [glider, setGlider] = useState({ left: 0, width: 0, opacity: 0 });
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const routeNavKey: NavKey = useMemo(() => {
    if (pathname === "/") return "home";
    if (pathname.startsWith("/hizmetlerimiz")) return "services";
    if (pathname.startsWith("/urunler")) return "catalog";
    if (pathname.startsWith("/projelerimiz")) return "projects";
    if (pathname.startsWith("/marinalar")) return "marinas";
    if (pathname.startsWith("/galeri")) return "gallery";
    if (pathname.startsWith("/hakkimizda")) return "about";
    if (pathname.startsWith("/iletisim")) return "contact";
    return "home";
  }, [pathname]);

  const activeGliderKey: NavKey = hoveredNavKey ?? activeMega ?? routeNavKey;

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const measure = () => {
      const el = navItemRefs.current[activeGliderKey];
      if (!el) {
        setGlider((g) => ({ ...g, opacity: 0 }));
        return;
      }
      setGlider({
        left: el.offsetLeft,
        width: el.offsetWidth,
        opacity: 1,
      });
    };

    const raf = window.requestAnimationFrame(measure);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [activeGliderKey, pathname]);

  const openMega = (key: "services" | "catalog") => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveMega(key);
    if (key === "services" && services[0]) {
      setPreviewItem({
        title: services[0].title,
        badge: services[0].pillarTitle,
        subtitle: services[0].shortDescription,
        image: services[0].coverImage,
        href: `/hizmetlerimiz/${services[0].slug}`,
      });
    } else if (key === "catalog" && products[0]) {
      setPreviewItem({
        title: products[0].title,
        badge: `${products[0].brand} · ${products[0].primaryCategory}`,
        subtitle: products[0].sku ? `Stok Kodu: ${products[0].sku}` : "Yetkili Marinsis Tedarik",
        image: products[0].coverImage,
        href: `/urunler/${products[0].slug}`,
      });
    }
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveMega(null);
      setHoveredNavKey(null);
    }, 160);
  };

  const cancelCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };

  const megaProducts = useMemo(() => {
    const filtered =
      megaBrandFilter === "Tümü"
        ? products
        : products.filter((p) => p.brand === megaBrandFilter);
    return filtered.slice(0, 8);
  }, [products, megaBrandFilter]);

  const mobileFilteredProducts = useMemo(() => {
    const q = mobileSearch.trim().toLowerCase();
    if (!q) return products.slice(0, 12);
    return products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.primaryCategory.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [products, mobileSearch]);

  const pillarGroups = useMemo(() => {
    const map = new Map<string, HeaderServiceItem[]>();
    for (const s of services) {
      const list = map.get(s.pillarTitle) || [];
      list.push(s);
      map.set(s.pillarTitle, list);
    }
    return Array.from(map.entries());
  }, [services]);

  const navItems: Array<{
    key: NavKey;
    label: string;
    href: string;
    mega?: "services" | "catalog";
  }> = [
    { key: "home", label: "Anasayfa", href: "/" },
    { key: "services", label: "Hizmetlerimiz", href: "/hizmetlerimiz", mega: "services" },
    { key: "catalog", label: "Ürün Kataloğu", href: "/urunler", mega: "catalog" },
    { key: "projects", label: "Projelerimiz", href: "/projelerimiz" },
    { key: "marinas", label: "Marinalar", href: "/marinalar" },
    { key: "gallery", label: "Galeri", href: "/galeri" },
    { key: "about", label: "Kurumsal", href: "/hakkimizda" },
    { key: "contact", label: "İletişim", href: "/iletisim" },
  ];

  return (
    <>
      {/* Layer A — Slim Dark Utility Topbar (OUTSIDE sticky header so it scrolls away cleanly) */}
      <div
        className="w-full text-white border-b border-white/10"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        <div className="mx-auto flex h-10 max-w-7xl flex-nowrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 text-xs">
          <div className="flex min-w-0 flex-nowrap items-center gap-3 overflow-hidden">
            <AuthorityBadge
              label={settings.authorityLabel}
              number={settings.authorityNumber}
              variant="pill"
            />
            <span className="hidden xl:inline whitespace-nowrap text-white/60">
              {settings.companyName}
            </span>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap text-white/80 hover:text-white transition"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
              {settings.phone}
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap text-white/80 hover:text-white transition"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
              {settings.email}
            </a>
          </div>

          <div className="flex shrink-0 flex-nowrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20 transition"
              aria-label="Teklif Sepeti"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
              <span className="hidden sm:inline">Teklif Sepeti</span>
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--brand-primary)] px-1 text-[10px] font-bold text-white">
                {totalCount}
              </span>
            </button>

            {session ? (
              <Link
                href={session.role === "admin" ? "/admin" : `/profile/${session.userId}`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20 transition"
              >
                {session.role === "admin" ? (
                  <LayoutDashboard className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                ) : (
                  <User className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                )}
                <span className="max-w-[110px] truncate">
                  {session.role === "admin" ? "Admin Panel" : session.name}
                </span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20 transition"
              >
                <User className="h-3.5 w-3.5" />
                <span>Üye Girişi</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Layer B — Smart Sticky Glassmorphic Navbar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          sticky
            ? "bg-white/94 shadow-[0_10px_30px_rgba(11,17,26,0.10)] border-b border-slate-200/80"
            : "bg-white/90 border-b border-slate-200/60"
        } backdrop-blur-xl`}
        onMouseLeave={scheduleCloseMega}
      >
        <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <img
              src={settings.logoLight}
              alt="Marinsis Marine Electronic Systems"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Open Architectural Navigation + Bright Red Bottom Luminous Glow Beam */}
          <nav className="hidden xl:flex h-full items-stretch" aria-label="Ana Menü">
            <ul
              ref={navListRef}
              onMouseLeave={() => {
                if (!activeMega) setHoveredNavKey(null);
              }}
              className="relative flex h-full flex-nowrap items-stretch gap-1"
            >
              <span
                aria-hidden="true"
                className={`nav-glider-beam ${hoveredNavKey || activeMega ? "is-hovered" : ""}`}
                style={{
                  left: glider.left + 6,
                  width: Math.max(0, glider.width - 12),
                  opacity: glider.opacity,
                }}
              />
              {navItems.map((item) => {
                const isHighlighted = activeGliderKey === item.key;
                const isRouteActive = routeNavKey === item.key;
                return (
                  <li
                    key={item.key}
                    ref={(el) => {
                      navItemRefs.current[item.key] = el;
                    }}
                    className="relative z-10 flex items-stretch"
                    onMouseEnter={() => {
                      setHoveredNavKey(item.key);
                      if (item.mega) openMega(item.mega);
                      else setActiveMega(null);
                    }}
                  >
                    <Link
                      href={item.href}
                      className={`group inline-flex h-full items-center gap-1.5 whitespace-nowrap px-3 text-[13px] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                        isHighlighted
                          ? "text-[var(--brand-primary)]"
                          : isRouteActive
                          ? "text-[var(--brand-primary)]/85"
                          : "text-slate-700 hover:text-[var(--brand-primary)]"
                      }`}
                    >
                      {item.key === "home" ? (
                        <Home className="h-3.5 w-3.5 shrink-0 opacity-85" />
                      ) : null}
                      <span>{item.label}</span>
                      {item.mega ? (
                        <ChevronDown
                          className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${
                            activeMega === item.mega ? "rotate-180 opacity-100" : ""
                          }`}
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/teklif-al"
              className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-4 sm:px-5 py-2.5 text-xs sm:text-[13px] text-white shadow-[0_6px_20px_rgba(237,43,46,0.3)] hover:shadow-[0_10px_24px_rgba(237,43,46,0.4)]"
            >
              <span>Teklif Al</span>
              <ArrowRight className="h-3.5 w-3.5 hidden sm:inline" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex xl:hidden h-10 w-10 items-center justify-center rounded-full text-white shadow-md transition hover:opacity-90"
              style={{ backgroundColor: "var(--brand-dark)" }}
              aria-label="Menüyü Aç"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Multi-Column Mega Menu (Zero Internal Scrollbars) */}
        {activeMega ? (
          <div
            onMouseEnter={cancelCloseMega}
            onMouseLeave={scheduleCloseMega}
            className="hidden xl:block absolute inset-x-0 top-full border-b border-slate-200/90 bg-white/97 shadow-2xl backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-7xl px-8 py-6">
              <div className="grid grid-cols-12 gap-6 items-start">
                {/* Left / Center Columns */}
                <div className="col-span-8">
                  {activeMega === "services" ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        {pillarGroups.map(([pillar, items]) => (
                          <div
                            key={pillar}
                            className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5"
                          >
                            <div className="mb-2 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                              <Compass className="h-3.5 w-3.5" />
                              <span>{pillar}</span>
                            </div>
                            <div className="space-y-1">
                              {items.map((srv) => (
                                <Link
                                  key={srv.id}
                                  href={`/hizmetlerimiz/${srv.slug}`}
                                  onMouseEnter={() =>
                                    setPreviewItem({
                                      title: srv.title,
                                      badge: srv.pillarTitle,
                                      subtitle: srv.shortDescription,
                                      image: srv.coverImage,
                                      href: `/hizmetlerimiz/${srv.slug}`,
                                    })
                                  }
                                  className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-white hover:text-[var(--brand-primary)] hover:shadow-sm transition"
                                >
                                  <span className="truncate">{srv.title}</span>
                                  <ArrowRight className="h-3 w-3 shrink-0 opacity-50" />
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-900 px-4 py-2.5 text-white">
                        <span className="text-[11px] font-bold text-white/80">
                          Marinsis × BilCELL Yat &amp; Marina Uzmanlık Ağları:
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href="/yat-markalari"
                            className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-white hover:bg-[var(--brand-primary)] transition"
                          >
                            Yat Markaları &amp; Ses Analizi (18) →
                          </Link>
                          <Link
                            href="/kaptan-ve-konsiyerj"
                            className="rounded-full bg-[var(--brand-primary)] px-3 py-1 text-[11px] font-bold text-white hover:opacity-90 transition"
                          >
                            Kaptan, Mürettebat &amp; Konsiyerj →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1">
                          {[
                            "Tümü",
                            "Simrad",
                            "B&G",
                            "Raymarine",
                            "Rockford Fosgate",
                            "JL Audio",
                            "Control4",
                            "Crestron",
                            "FLIR",
                            "Axis",
                            "Yamaha",
                            "Denon",
                            "Marantz",
                            "DALI",
                            "Ajax",
                            "Starlink",
                          ].map((b) => (
                            <button
                              key={b}
                              type="button"
                              onClick={() => setMegaBrandFilter(b)}
                              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                                megaBrandFilter === b
                                  ? "bg-[var(--brand-dark)] text-white"
                                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                              }`}
                            >
                              {b}
                            </button>
                          ))}
                        </div>
                        <Link
                          href="/urunler"
                          className="text-xs font-bold text-[var(--brand-primary)] hover:underline whitespace-nowrap"
                        >
                          Tüm {products.length} Ürünü Gör →
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {megaProducts.map((prod) => (
                          <Link
                            key={prod.id}
                            href={`/urunler/${prod.slug}`}
                            onMouseEnter={() =>
                              setPreviewItem({
                                title: prod.title,
                                badge: `${prod.brand} · ${prod.primaryCategory}`,
                                subtitle: prod.sku
                                  ? `Stok Kodu: ${prod.sku} · Özel Teklif ile Tedarik`
                                  : "Yetkili Marinsis Tedarik & Kurulum",
                                image: prod.coverImage,
                                href: `/urunler/${prod.slug}`,
                              })
                            }
                            className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-2 hover:border-slate-200 hover:bg-white hover:shadow-sm transition"
                          >
                            <img
                              src={prod.coverImage}
                              alt={prod.title}
                              className="h-11 w-11 shrink-0 rounded-lg bg-white object-contain p-1 border border-slate-100"
                            />
                            <div className="min-w-0">
                              <div className="text-[10px] font-bold uppercase text-[var(--brand-primary)]">
                                {prod.brand} · {prod.primaryCategory}
                              </div>
                              <div className="truncate text-xs font-semibold text-slate-800">
                                {prod.title}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: Live Hover Preview Card */}
                <div className="col-span-4">
                  {previewItem ? (
                    <div
                      className="overflow-hidden rounded-2xl border border-white/10 text-white shadow-xl"
                      style={{ backgroundColor: "var(--brand-dark)" }}
                    >
                      <div className="shine-media relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                        <img
                          src={previewItem.image}
                          alt={previewItem.title}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                          {previewItem.badge}
                        </span>
                      </div>
                      <div className="p-4">
                        <h4 className="line-clamp-1 text-sm font-bold text-white">
                          {previewItem.title}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs text-white/70">
                          {previewItem.subtitle}
                        </p>
                        <div className="mt-4 flex items-center gap-2">
                          <Link
                            href={previewItem.href}
                            className="vip-pill-btn bg-[var(--brand-primary)] px-3.5 py-1.5 text-xs text-white"
                          >
                            İncele
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <Link
                            href="/teklif-al"
                            className="vip-pill-btn border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs text-white hover:bg-white/20"
                          >
                            Teklif Al
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      {/* 2026–2027 VIP Mobile & Tablet Smart Mega-Menu Drawer (< 1200px) */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-[85] xl:hidden flex justify-end bg-black/65 backdrop-blur-sm">
          <div
            className="fixed inset-0"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            {/* 1. Dark Brand Header */}
            <div
              className="flex items-center justify-between px-4 py-3.5 text-white"
              style={{ backgroundColor: "var(--brand-dark)" }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={settings.logoDark}
                  alt="Marinsis"
                  className="h-7 w-auto object-contain"
                />
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/80">
                  <ShieldCheck className="h-3 w-3 text-[var(--brand-primary)]" />
                  Bodrum
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                aria-label="Kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 2. Instant Live Search Input */}
            <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={mobileSearch}
                  onChange={(e) => {
                    setMobileSearch(e.target.value);
                    if (mobileTab !== "catalog") setMobileTab("catalog");
                  }}
                  placeholder="Simrad, B&G, Radar, Otopilot ara..."
                  className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
                />
              </div>

              {/* 3. 3-Tab Segmented Switcher */}
              <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-full bg-slate-200/75 p-1">
                <button
                  type="button"
                  onClick={() => setMobileTab("catalog")}
                  className={`rounded-full py-1.5 text-[11px] font-bold transition ${
                    mobileTab === "catalog"
                      ? "bg-white text-[var(--brand-primary)] shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  Katalog ({products.length})
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab("quote")}
                  className={`rounded-full py-1.5 text-[11px] font-bold transition ${
                    mobileTab === "quote"
                      ? "bg-white text-[var(--brand-primary)] shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  Hizmetler
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab("corporate")}
                  className={`rounded-full py-1.5 text-[11px] font-bold transition ${
                    mobileTab === "corporate"
                      ? "bg-white text-[var(--brand-primary)] shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  Kurumsal
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {mobileTab === "catalog" ? (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      {mobileSearch ? "Arama Sonuçları" : "Öne Çıkan Ekipmanlar"}
                    </span>
                    <Link
                      href="/urunler"
                      onClick={() => setMobileOpen(false)}
                      className="text-xs font-bold text-[var(--brand-primary)]"
                    >
                      Tümü →
                    </Link>
                  </div>
                  {/* 4. 2-Column Photo Visual Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {mobileFilteredProducts.map((p) => (
                      <Link
                        key={p.id}
                        href={`/urunler/${p.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 aspect-[4/3]"
                      >
                        <img
                          src={p.coverImage}
                          alt={p.title}
                          className="h-full w-full object-cover opacity-90 transition group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-2.5 flex flex-col justify-end">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--brand-accent)]">
                            {p.brand}
                          </span>
                          <span className="line-clamp-2 text-[11px] font-bold leading-tight text-white">
                            {p.title}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {mobileTab === "quote" ? (
                <div className="space-y-3">
                  <Link
                    href="/teklif-al"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-2xl p-4 text-white shadow-lg"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--brand-dark), color-mix(in srgb, var(--brand-primary) 75%, var(--brand-dark)))",
                    }}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/80">
                        <Sparkles className="h-3.5 w-3.5" />
                        Özel Sistem Sihirbazı
                      </div>
                      <div className="mt-1 text-sm font-extrabold">
                        Teknenize Özel Teklif Alın
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5" />
                  </Link>

                  <div className="space-y-1.5">
                    {services.slice(0, 12).map((srv) => (
                      <Link
                        key={srv.id}
                        href={`/hizmetlerimiz/${srv.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:border-slate-300"
                      >
                        <span className="truncate">{srv.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {mobileTab === "corporate" ? (
                <div className="space-y-2">
                  {[
                    { label: "Anasayfa", href: "/" },
                    { label: "Ege & Türkiye Marinaları (18)", href: "/marinalar" },
                    { label: "Yat Markaları & Ses Analizi (18)", href: "/yat-markalari" },
                    { label: "Kaptan, Mürettebat & Konsiyerj Ağı", href: "/kaptan-ve-konsiyerj" },
                    { label: "Hakkımızda (25+ Yıl · BilCELL)", href: "/hakkimizda" },
                    { label: "Projelerimiz (6 Amiral Referans)", href: "/projelerimiz" },
                    { label: "2026 Fotoğraf Galerisi", href: "/galeri" },
                    { label: "İletişim & Bodrum Merkez", href: "/iletisim" },
                    { label: "KVKK Aydınlatma Metni", href: "/kvkk" },
                    { label: "Çerez Politikası", href: "/cerez-politikasi" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 text-[var(--brand-primary)]" />
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            {/* 5. Sticky Bottom Concierge Dock */}
            <div
              className="border-t border-white/10 p-3 text-white"
              style={{ backgroundColor: "var(--brand-dark)" }}
            >
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vip-pill-btn bg-emerald-600 py-2 text-xs text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="vip-pill-btn border border-white/20 bg-white/10 py-2 text-xs text-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Hemen Ara
                </a>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  href="/teklif-al"
                  onClick={() => setMobileOpen(false)}
                  className="vip-pill-btn bg-[var(--brand-primary)] py-2 text-xs text-white"
                >
                  Teklif Al
                </Link>
                <Link
                  href={
                    session
                      ? session.role === "admin"
                        ? "/admin"
                        : `/profile/${session.userId}`
                      : "/login"
                  }
                  onClick={() => setMobileOpen(false)}
                  className="vip-pill-btn border border-white/20 bg-white/5 py-2 text-xs text-white/90"
                >
                  <User className="h-3.5 w-3.5" />
                  {session ? "Hesabım" : "Üye Girişi"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
