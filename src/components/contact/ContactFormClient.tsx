"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { KvkkConsentField } from "@/components/legal/KvkkConsentField";

export function ContactFormClient() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Teknik Servis & Destek");
  const [message, setMessage] = useState("");
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!kvkkAccepted) {
      setError("KVKK Aydınlatma Metnini onaylamanız gerekmektedir.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          subject,
          message,
          kvkkAccepted,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Mesaj gönderilemedi.");
        return;
      }
      setSent(true);
    } catch {
      setError("Bağlantı hatası oluştu.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-3 text-lg font-extrabold text-slate-900">
          Mesajınız Başarıyla İletildi
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          Bodrum ekibimiz en kısa sürede tarafınıza dönüş yapacaktır.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setFullName("");
            setEmail("");
            setPhone("");
            setMessage("");
            setKvkkAccepted(false);
          }}
          className="vip-pill-btn mt-4 bg-[var(--brand-dark)] px-5 py-2 text-xs text-white"
        >
          Yeni Mesaj Gönder
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Ad Soyad *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
          />
        </div>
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Konu
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-800 outline-none focus:border-[var(--brand-primary)]"
          >
            <option>Teknik Servis &amp; Destek</option>
            <option>Ürün Tedarik &amp; Stok Bilgisi</option>
            <option>Yeni Yat / Refit Projelendirme</option>
            <option>Bayilik / Kurumsal İş Birliği</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          Mesajınız *
        </label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-800 outline-none focus:border-[var(--brand-primary)]"
        />
      </div>

      <KvkkConsentField
        checked={kvkkAccepted}
        onChange={setKvkkAccepted}
        id="contact-kvkk"
      />

      {error ? (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2 text-xs font-semibold text-red-700">
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="vip-pill-btn btn-shine bg-[var(--brand-primary)] px-7 py-3 text-xs font-bold text-white shadow-lg disabled:opacity-60"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        Mesajı Gönder
      </button>
    </form>
  );
}
