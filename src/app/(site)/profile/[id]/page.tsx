import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { Anchor, Award, FileText, ArrowRight, LogOut } from "lucide-react";
import { db } from "@/db";
import { users, quotes } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settings";
import { AuthorityBadge } from "@/components/legal/AuthorityBadge";

export const dynamic = "force-dynamic";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [session, settings] = await Promise.all([getSession(), getSiteSettings()]);
  const targetId = Number(id);

  if (!session) {
    redirect(`/login?next=/profile/${id}`);
  }
  if (session.role !== "admin" && session.userId !== targetId) {
    redirect(`/profile/${session.userId}`);
  }

  const [user, userQuotes] = await Promise.all([
    db.select().from(users).where(eq(users.id, targetId)).get(),
    db
      .select()
      .from(quotes)
      .where(eq(quotes.userId, targetId))
      .orderBy(desc(quotes.id)),
  ]);

  if (!user) redirect("/");

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Obsidian Member Passport Header */}
      <div
        className="relative overflow-hidden rounded-3xl p-7 sm:p-10 text-white shadow-2xl"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        <div className="arch-grid-overlay pointer-events-none absolute inset-0" />
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand-primary)] text-2xl font-extrabold text-white shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-bold text-[var(--brand-accent)]">
                <Award className="h-3.5 w-3.5" />
                Marinsis Üye Pasaportu · {user.loyaltyPoints} Puan
              </div>
              <h1 className="mt-1.5 text-2xl font-extrabold">{user.name}</h1>
              <p className="text-xs text-white/70">
                {user.email} {user.vesselName ? `· ${user.vesselName}` : ""}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <AuthorityBadge
              label={settings.authorityLabel}
              number={settings.authorityNumber}
              variant="plaque"
            />
            <form action="/api/auth/logout" method="POST">
              <button
                type="submit"
                className="vip-pill-btn border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white hover:bg-white/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                Çıkış
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-semibold text-slate-500">Teklif Taleplerim</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {userQuotes.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-semibold text-slate-500">Sadakat Puanı</div>
          <div className="mt-1 text-2xl font-extrabold text-[var(--brand-primary)]">
            {user.loyaltyPoints}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-semibold text-slate-500">Kayıtlı Tekne</div>
          <div className="mt-1 text-base font-extrabold text-slate-900 truncate">
            {user.vesselName || "Belirtilmedi"}
          </div>
        </div>
      </div>

      {/* My Custom Quotes */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[var(--brand-primary)]" />
            <h2 className="text-lg font-extrabold text-slate-900">
              Özel Teklif Taleplerim
            </h2>
          </div>
          <Link
            href="/teklif-al"
            className="vip-pill-btn bg-[var(--brand-primary)] px-4 py-2 text-xs text-white"
          >
            Yeni Teklif Talebi
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {userQuotes.length === 0 ? (
          <div className="rounded-2xl bg-slate-50 p-8 text-center">
            <Anchor className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-2 text-sm font-bold text-slate-700">
              Henüz kayıtlı teklif talebiniz bulunmuyor.
            </p>
            <Link
              href="/teklif-al"
              className="vip-pill-btn mt-4 bg-[var(--brand-dark)] px-5 py-2 text-xs text-white"
            >
              İlk Teklifinizi Oluşturun
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {userQuotes.map((q) => (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-extrabold text-slate-900">
                    {q.quoteNo} — {q.vesselType} ({q.vesselLength})
                  </div>
                  <span className="rounded-full bg-[var(--brand-dark)] px-3 py-1 text-[11px] font-bold text-white uppercase">
                    {q.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Lokasyon: {q.marinaLocation || "-"} · Tarih:{" "}
                  {new Date(q.createdAt).toLocaleDateString("tr-TR")}
                </p>
                {q.adminOfferNote ? (
                  <div className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                    <strong>Marinsis Notu:</strong> {q.adminOfferNote}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
