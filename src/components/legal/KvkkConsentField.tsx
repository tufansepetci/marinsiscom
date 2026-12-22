"use client";

import React from "react";
import Link from "next/link";

export function KvkkConsentField({
  checked,
  onChange,
  id = "kvkk-consent",
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-600 transition hover:border-slate-300"
    >
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[var(--brand-primary)]"
      />
      <span>
        <Link
          href="/kvkk"
          target="_blank"
          className="font-semibold text-slate-900 underline decoration-[var(--brand-primary)] underline-offset-2 hover:text-[var(--brand-primary)]"
        >
          KVKK Aydınlatma Metni
        </Link>{" "}
        ve{" "}
        <Link
          href="/cerez-politikasi"
          target="_blank"
          className="font-semibold text-slate-900 underline decoration-[var(--brand-primary)] underline-offset-2 hover:text-[var(--brand-primary)]"
        >
          Çerez Politikası
        </Link>
        &apos;nı okudum, kişisel verilerimin teklif ve iletişim süreçleri kapsamında işlenmesini kabul ediyorum. *
      </span>
    </label>
  );
}
