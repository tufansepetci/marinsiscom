"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Compass,
  Briefcase,
  Images,
  FileText,
  Mail,
  Users,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Search,
} from "lucide-react";
import { AuthorityBadge } from "@/components/legal/AuthorityBadge";

interface NavItem {
  label: string;
  href: string;
  group: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ADMIN_NAV: NavItem[] = [
  { label: "Komuta Merkezi", href: "/admin", group: "Genel Bakış", icon: LayoutDashboard },
  { label: "Ürün Kataloğu", href: "/admin/products", group: "İçerik & Katalog", icon: Package },
  { label: "Hizmetler", href: "/admin/services", group: "İçerik & Katalog", icon: Compass },
  { label: "Projeler", href: "/admin/projects", group: "İçerik & Katalog", icon: Briefcase },
  { label: "Fotoğraf Galerisi", href: "/admin/gallery", group: "İçerik & Katalog", icon: Images },
  { label: "Teklif Talepleri", href: "/admin/quotes", group: "CRM & Müşteri", icon: FileText },
  { label: "İletişim Mesajları", href: "/admin/messages", group: "CRM & Müşteri", icon: Mail },
  { label: "Üyeler & Hesaplar", href: "/admin/users", group: "CRM & Müşteri", icon: Users },
  { label: "Site Tasarımı & Ayarlar", href: "/admin/settings", group: "Stüdyo & Ayarlar", icon: Settings },
];

export function AdminShell({
  children,
  adminName,
  logoDark,
  authorityLabel,
  authorityNumber,
}: {
  children: React.ReactNode;
  adminName: string;
  logoDark: string;
  authorityLabel: string;
  authorityNumber: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const filteredNav = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ADMIN_NAV;
    return ADMIN_NAV.filter(
      (n) =>
        n.label.toLowerCase().includes(q) || n.group.toLowerCase().includes(q)
    );
  }, [search]);

  const groupedNav = useMemo(() => {
    const map = new Map<string, NavItem[]>();
    for (const item of filteredNav) {
      const list = map.get(item.group) || [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filteredNav]);

  const currentItem =
    ADMIN_NAV.find((n) =>
      n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href)
    ) || ADMIN_NAV[0];

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const renderNavLinks = () => (
    <div className="space-y-5">
      {groupedNav.map(([group, items]) => (
        <div key={group}>
          <div className="mb-1.5 px-3 text-[10px] font-extrabold uppercase tracking-widest text-white/45">
            {group}
          </div>
          <div className="space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[var(--brand-primary)] text-white shadow-md"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--brand-surface)]">
      {/* Desktop Fixed 272px Dark Brand Sidebar (>= 992px / lg) */}
      <aside
        className="hidden lg:flex lg:w-[272px] lg:shrink-0 lg:flex-col justify-between text-white border-r border-white/10 sticky top-0 h-screen overflow-y-auto"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        <div className="p-5">
          <Link href="/admin" className="flex items-center gap-2.5">
            <img src={logoDark} alt="Marinsis" className="h-8 w-auto object-contain" />
          </Link>
          <div className="mt-3 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-white/80">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="truncate font-semibold">{adminName}</span>
          </div>

          <nav className="mt-6">{renderNavLinks()}</nav>
        </div>

        <div className="border-t border-white/10 p-4 space-y-3">
          <AuthorityBadge
            label={authorityLabel}
            number={authorityNumber}
            variant="pill"
            className="w-full justify-center"
          />
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              target="_blank"
              className="vip-pill-btn border border-white/15 bg-white/10 py-2 text-[11px] text-white hover:bg-white/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Canlı Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="vip-pill-btn border border-white/15 bg-white/5 py-2 text-[11px] text-white/80 hover:bg-red-600 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Çıkış
            </button>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile & Tablet Fixed Topbar (< 992px / lg) */}
        <header
          className="sticky top-0 z-40 flex lg:hidden h-14 items-center justify-between gap-2 px-4 text-white shadow-md"
          style={{ backgroundColor: "var(--brand-dark)" }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <img src={logoDark} alt="Marinsis" className="h-6 w-auto object-contain shrink-0" />
            <span className="truncate text-xs font-bold text-white/85 border-l border-white/15 pl-2.5">
              {currentItem.label}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white"
            >
              Site
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand-primary)] text-white"
              aria-label="Admin Menüsü"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Fluid Workspace */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Mobile & Tablet Slide-Over VIP Admin Drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-[90] flex lg:hidden bg-black/65 backdrop-blur-sm">
          <div
            className="relative z-10 flex h-full w-full max-w-xs flex-col justify-between text-white shadow-2xl overflow-y-auto"
            style={{ backgroundColor: "var(--brand-dark)" }}
          >
            <div className="p-4">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <img src={logoDark} alt="Marinsis" className="h-7 w-auto object-contain" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10"
                  aria-label="Kapat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-4">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/45" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Modül ara..."
                  className="w-full rounded-full border border-white/15 bg-white/10 py-2 pl-9 pr-3 text-xs text-white placeholder:text-white/45 outline-none"
                />
              </div>

              <nav className="mt-5">{renderNavLinks()}</nav>
            </div>

            <div className="border-t border-white/10 p-4 grid grid-cols-2 gap-2">
              <Link
                href="/"
                className="vip-pill-btn border border-white/15 bg-white/10 py-2 text-xs text-white"
              >
                Canlı Site
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="vip-pill-btn bg-red-600/80 py-2 text-xs text-white"
              >
                Çıkış
              </button>
            </div>
          </div>
          <div
            className="flex-1"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
        </div>
      ) : null}
    </div>
  );
}
