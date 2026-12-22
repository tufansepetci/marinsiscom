"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  Loader2,
  LogIn,
  UserPlus,
} from "lucide-react";
import { KvkkConsentField } from "@/components/legal/KvkkConsentField";
import { AuthorityBadge } from "@/components/legal/AuthorityBadge";

export function AuthPortalClient({
  mode,
  authorityLabel,
  authorityNumber,
  logoDark,
  nextUrl,
}: {
  mode: "login" | "register";
  authorityLabel: string;
  authorityNumber: string;
  logoDark: string;
  nextUrl?: string;
}) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vesselName, setVesselName] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "login"
          ? { identifier, password }
          : { name, email, phone, vesselName, password, kvkkAccepted };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "İşlem tamamlanamadı.");
        return;
      }

      const target =
        nextUrl && nextUrl.startsWith("/") ? nextUrl : data.redirectTo || "/";
      router.push(target);
      router.refresh();
    } catch {
      setError("Sunucu bağlantı hatası.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl lg:grid-cols-12">
        {/* Left Editorial Photo Backdrop */}
        <div
          className="relative lg:col-span-5 flex flex-col justify-between p-8 text-white overflow-hidden"
          style={{ backgroundColor: "var(--brand-dark)" }}
        >
          <img
            src="/uploads/marinsis/2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B111A]/85 via-[#0B111A]/75 to-[#0B111A]/95" />

          <div className="relative z-10">
            <img src={logoDark} alt="Marinsis" className="h-9 w-auto object-contain" />
            <h1 className="mt-6 text-2xl font-extrabold">
              {mode === "login" ? "Marinsis Üye Portalı" : "Yeni Üye Pasaportu Oluştur"}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-white/75">
              Tüm teklif taleplerinizi, tekne servis geçmişinizi ve kayıtlı sistem paketlerinizi tek ekrandan yönetin.
            </p>

            <ul className="mt-6 space-y-2.5 text-xs text-white/85">
              {[
                "Geçmiş & aktif tüm teklif taleplerini canlı takip",
                "Tekne envanteri ve NMEA 2000 servis notları",
                "Üyeliksiz misafir gezintisi her zaman açık",
              ].map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 mt-8 pt-6 border-t border-white/10">
            <AuthorityBadge
              label={authorityLabel}
              number={authorityNumber}
              variant="plaque"
            />
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 p-7 sm:p-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              {mode === "login" ? "Hesabınıza Giriş Yapın" : "Hızlı Üyelik Kaydı"}
            </h2>
            <Link
              href={mode === "login" ? "/register" : "/login"}
              className="text-xs font-bold text-[var(--brand-primary)] hover:underline"
            >
              {mode === "login" ? "Hesap Oluştur →" : "Giriş Yap →"}
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "login" ? (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  E-Posta veya Kullanıcı Adı
                </label>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="admin@marinsis.com veya kaptan@marinsis.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
                />
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      E-Posta *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Tekne Adı / Boyu (Opsiyonel)
                    </label>
                    <input
                      type="text"
                      value={vesselName}
                      onChange={(e) => setVesselName(e.target.value)}
                      placeholder="Örn: M/Y Blue Horizon 22m"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Şifre *
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-11 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Şifreyi Göster"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mode === "register" ? (
              <KvkkConsentField
                checked={kvkkAccepted}
                onChange={setKvkkAccepted}
                id="register-kvkk"
              />
            ) : null}

            {error ? (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="vip-pill-btn btn-shine w-full bg-[var(--brand-primary)] py-3 text-xs font-bold text-white shadow-lg disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : mode === "login" ? (
                <LogIn className="h-4 w-4" />
              ) : (
                <UserPlus className="h-4 w-4" />
              )}
              {mode === "login" ? "Giriş Yap" : "Üyeliğimi Oluştur"}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-xs text-slate-500">
            <span>Üye olmadan da teklif alabilirsiniz.</span>
            <Link
              href="/urunler"
              className="inline-flex items-center gap-1 font-bold text-slate-800 hover:text-[var(--brand-primary)]"
            >
              Misafir Devam Et
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
