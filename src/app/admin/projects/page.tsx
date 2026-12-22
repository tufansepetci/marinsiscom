import React from "react";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { safeJsonParse } from "@/lib/utils";
import { AdminSimpleCrudClient } from "@/components/admin/AdminEntitiesClient";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const list = await db.select().from(projects).orderBy(desc(projects.id));
  return (
    <AdminSimpleCrudClient
      entity="project"
      title="Projeler & Referanslar"
      initialItems={list.map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.summary || "",
        contentHtml: p.contentHtml || "",
        coverImage: p.coverImage || "",
        gallery: safeJsonParse<string[]>(p.galleryJson, []),
      }))}
    />
  );
}
