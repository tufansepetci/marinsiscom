import React from "react";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { safeJsonParse } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProjectsIndexClient } from "@/components/projects/ProjectsIndexClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Referans Projelerimiz — Megayat, Superyat & Gulet Uygulamaları",
};

export default async function ProjectsPage() {
  const [settings, allProjects] = await Promise.all([
    getSiteSettings(),
    db
      .select()
      .from(projects)
      .where(eq(projects.status, "active"))
      .orderBy(desc(projects.featured), desc(projects.id)),
  ]);

  return (
    <>
      <PageBanner
        title="Amiral Referans Projelerimiz"
        subtitle="70m Feadship megayat M/Y JOY, 44m kraliyet yatı Almasarrah, 34m Leopard superyat M/Y Primero, Azimut 100 Aresya, S/Y Ashleyrose 110 ve Bodrum guletlerinde anahtar teslim deniz elektroniği mühendisliği."
        badge="215+ TAMAMLANAN SUPERYAT PROJESİ"
        image="/uploads/marinsis/projects/joy-70m-feadship.jpg"
        imageTag="M/Y JOY 70m · Almasarrah 44m · Primero 34m"
        breadcrumbs={[{ label: "Projelerimiz" }]}
        pills={[`${allProjects.length} Amiral Referans`, "Bodrum & Ağanlar", "D-Marin Didim", "Anahtar Teslim"]}
      />

      <ProjectsIndexClient
        projects={allProjects.map((p) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          clientName: p.clientName || "",
          vesselType: p.vesselType || "Superyat",
          vesselName: p.vesselName || p.title,
          projectDate: p.projectDate || "",
          location: p.location || "Bodrum / Muğla",
          summary: p.summary || "",
          coverImage: p.coverImage || "",
          systems: safeJsonParse<string[]>(p.systemsJson, []),
        }))}
        logoDark={settings.logoDark}
      />
    </>
  );
}
