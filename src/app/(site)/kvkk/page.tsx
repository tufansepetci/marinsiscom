import React from "react";
import { getSiteSettings } from "@/lib/settings";
import { renderRichHtml } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "KVKK Aydınlatma Metni",
};

export default async function KvkkPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageBanner
        title="KVKK Aydınlatma Metni"
        subtitle="6698 Sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri işleme politikamız ve haklarınız."
        badge="YASAL UYUM & GÜVENLİK"
        breadcrumbs={[{ label: "KVKK Aydınlatma Metni" }]}
      />
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-10 shadow-sm">
          <div
            className="rich-content text-sm"
            dangerouslySetInnerHTML={{
              __html: renderRichHtml(settings.kvkkHtml),
            }}
          />
        </div>
      </section>
    </>
  );
}
