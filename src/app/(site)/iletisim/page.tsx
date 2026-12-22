import React from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/settings";
import { PageBanner } from "@/components/layout/PageBanner";
import { ContactFormClient } from "@/components/contact/ContactFormClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "İletişim — Marinsis Bodrum Merkez",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageBanner
        title="Bodrum Merkez & Teknik Destek İletişim"
        subtitle="Satış, projelendirme, teknik servis ve yedek parça talepleriniz için doğrudan Bodrum ofisimizle iletişime geçin."
        badge="7/24 MARİNE DESTEK"
        image="/uploads/marinsis/2021/10/bodrum-gulet-marinsis.jpg"
        imageTag="Eskiçeşme Mah. · Bodrum / Muğla"
        breadcrumbs={[{ label: "İletişim" }]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-sm">
            <h2 className="text-xl font-extrabold text-slate-900 mb-2">
              Bize Yazın
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Formu doldurun, ilgili mühendisimiz en kısa sürede sizi arasın.
            </p>
            <ContactFormClient />
          </div>

          <aside className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div
              className="rounded-3xl p-7 text-white shadow-xl space-y-5"
              style={{ backgroundColor: "var(--brand-dark)" }}
            >
              <h2 className="text-lg font-extrabold">İletişim Bilgilerimiz</h2>
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-primary)]" />
                  <div>
                    <div className="font-bold text-white">Adres</div>
                    <div className="text-white/75 mt-0.5">{settings.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-primary)]" />
                  <div>
                    <div className="font-bold text-white">Telefon</div>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="text-white/75 hover:text-white mt-0.5 block"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]" />
                  <div>
                    <div className="font-bold text-white">E-Posta</div>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-white/75 hover:text-white mt-0.5 block"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]" />
                  <div>
                    <div className="font-bold text-white">Çalışma Saatleri</div>
                    <div className="text-white/75 mt-0.5">{settings.workingHours}</div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="vip-pill-btn w-full bg-emerald-600 py-3 text-xs font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Hattına Bağlan
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm flex-1 min-h-[220px]">
              <iframe
                title="Marinsis Bodrum Konumu"
                src="https://maps.google.com/maps?q=Eski%C3%A7e%C5%9Fme%20Mah.%20Turgutreis%20Cad.%20Bodrum%20Mu%C4%9Fla&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full min-h-[220px] border-0"
                loading="lazy"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
