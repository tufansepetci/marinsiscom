import React from "react";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const list = await db.select().from(users).orderBy(desc(users.id));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-slate-900">
        Üyeler &amp; Yönetici Hesapları ({list.length})
      </h1>
      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="table-responsive">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3.5">Ad Soyad</th>
                <th className="px-4 py-3.5">E-Posta / Kullanıcı</th>
                <th className="px-4 py-3.5">Tekne / Firma</th>
                <th className="px-4 py-3.5">Rol</th>
                <th className="px-4 py-3.5">Puan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-bold text-slate-900">{u.name}</td>
                  <td className="px-4 py-3">
                    <div>{u.email}</div>
                    <div className="text-[11px] text-slate-500">@{u.username}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {u.vesselName || u.company || "-"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
                        u.role === "admin"
                          ? "bg-[var(--brand-primary)] text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-800">
                    {u.loyaltyPoints}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
