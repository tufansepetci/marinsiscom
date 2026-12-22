import React from "react";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { services } from "@/db/schema";
import { AdminSimpleCrudClient } from "@/components/admin/AdminEntitiesClient";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const list = await db.select().from(services).orderBy(asc(services.sortOrder));
  return (
    <AdminSimpleCrudClient
      entity="service"
      title="Hizmet Sayfaları"
      initialItems={list.map((s) => ({
        id: s.id,
        title: s.title,
        subtitle: s.shortDescription || "",
        contentHtml: s.contentHtml || "",
        coverImage: s.coverImage || "",
        gallery: s.coverImage ? [s.coverImage] : [],
      }))}
    />
  );
}
