import React from "react";
import { ShieldCheck } from "lucide-react";

export function AuthorityBadge({
  label,
  number,
  variant = "pill",
  className = "",
}: {
  label: string;
  number: string;
  variant?: "pill" | "plaque";
  className?: string;
}) {
  if (variant === "plaque") {
    return (
      <div
        className={`inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md ${className}`}
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
          style={{ backgroundColor: "color-mix(in srgb, var(--brand-primary) 85%, #000)" }}
        >
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div className="min-w-0 leading-tight">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-white/65">
            {label}
          </div>
          <div className="truncate text-xs font-bold tracking-wide text-white">
            {number}
          </div>
        </div>
      </div>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white ${className}`}
    >
      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
      <span>{label}</span>
      {number ? (
        <span className="hidden sm:inline text-white/70">· {number}</span>
      ) : null}
    </span>
  );
}
