"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Settings2, X, Check } from "lucide-react";

const STORAGE_KEY = "marinsis_cookie_consent_v1";

interface CookieConsentState {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export function CookieConsentBanner({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setVisible(true);
      } else {
        const parsed = JSON.parse(raw) as CookieConsentState;
        setAnalytics(Boolean(parsed.analytics));
        setMarketing(Boolean(parsed.marketing));
      }
    } catch {
      setVisible(true);
    }

    const onOpenSettings = () => {
      setModalOpen(true);
    };
    window.addEventListener("site:open-cookie-settings", onOpenSettings);
    return () =>
      window.removeEventListener("site:open-cookie-settings", onOpenSettings);
  }, [enabled]);

  const saveConsent = (nextAnalytics: boolean, nextMarketing: boolean) => {
    const payload: CookieConsentState = {
      necessary: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      timestamp: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setVisible(false);
    setModalOpen(false);
  };

  if (!enabled && !modalOpen) return null;

  return (
    <>
      {visible && !modalOpen ? (
        <div className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-4xl rounded-2xl border border-white/15 bg-[var(--brand-dark)]/92 p-4 text-white shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[var(--brand-primary)]">
                <Cookie className="h-4 w-4" />
              </span>
              <p className="text-xs leading-relaxed text-white/80">
                Deneyiminizi geliştirmek ve Teklif Sepeti verilerinizi korumak için çerezler kullanıyoruz. Detaylar için{" "}
                <Link
                  href="/cerez-politikasi"
                  className="font-semibold text-white underline underline-offset-2"
                >
                  Çerez Politikası
                </Link>
                &apos;nı inceleyebilirsiniz.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="vip-pill-btn border border-white/20 bg-white/5 px-3.5 py-2 text-xs text-white/90 hover:bg-white/10"
              >
                <Settings2 className="h-3.5 w-3.5" />
                Tercihleri Yönet
              </button>
              <button
                type="button"
                onClick={() => saveConsent(false, false)}
                className="vip-pill-btn border border-white/20 bg-transparent px-3.5 py-2 text-xs text-white/80 hover:bg-white/10"
              >
                Sadece Zorunlu
              </button>
              <button
                type="button"
                onClick={() => saveConsent(true, true)}
                className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-4 py-2 text-xs text-white shadow-lg"
              >
                Tümünü Kabul Et
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {modalOpen ? (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#0F1722] p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Cookie className="h-5 w-5 text-[var(--brand-primary)]" />
                <h3 className="text-base font-bold">Çerez Tercih Merkezi</h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20"
                aria-label="Kapat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <div>
                  <div className="text-sm font-semibold">Zorunlu Çerezler</div>
                  <p className="text-xs text-white/60">
                    Oturum güvenliği ve Teklif Sepeti için her zaman aktif.
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  Her Zaman Aktif
                </span>
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <div>
                  <div className="text-sm font-semibold">Analitik Çerezler</div>
                  <p className="text-xs text-white/60">
                    Sayfa performansı ve ürün ilgisini anonim olarak ölçer.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="h-4 w-4 accent-[var(--brand-primary)]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <div>
                  <div className="text-sm font-semibold">Pazarlama Çerezleri</div>
                  <p className="text-xs text-white/60">
                    Size özel deniz elektroniği kampanyaları ve yenilikleri.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="h-4 w-4 accent-[var(--brand-primary)]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => saveConsent(false, false)}
                className="vip-pill-btn border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 hover:bg-white/10"
              >
                Sadece Zorunlu
              </button>
              <button
                type="button"
                onClick={() => saveConsent(analytics, marketing)}
                className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-5 py-2 text-xs text-white"
              >
                <Check className="h-3.5 w-3.5" />
                Tercihleri Kaydet
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
