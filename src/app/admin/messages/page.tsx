import React from "react";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const list = await db
    .select()
    .from(contactMessages)
    .orderBy(desc(contactMessages.id));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-slate-900">
        İletişim Mesajları ({list.length})
      </h1>
      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="table-responsive">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3.5">Gönderen</th>
                <th className="px-4 py-3.5">Konu</th>
                <th className="px-4 py-3.5">Mesaj</th>
                <th className="px-4 py-3.5">Tarih</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                    Henüz iletişim mesajı yok.
                  </td>
                </tr>
              ) : (
                list.map((m) => (
                  <tr key={m.id}>
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-900">{m.fullName}</div>
                      <div className="text-[11px] text-slate-500">
                        {m.email} {m.phone ? `· ${m.phone}` : ""}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-700">
                      {m.subject}
                    </td>
                    <td className="px-4 py-3 max-w-md text-slate-600">
                      {m.message}
                    </td>
                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                      {new Date(m.createdAt).toLocaleDateString("tr-TR")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
