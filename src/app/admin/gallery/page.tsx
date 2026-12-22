import React from "react";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { galleryAlbums } from "@/db/schema";
import { safeJsonParse } from "@/lib/utils";
import { AdminSimpleCrudClient } from "@/components/admin/AdminEntitiesClient";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const list = await db
    .select()
    .from(galleryAlbums)
    .orderBy(asc(galleryAlbums.sortOrder));

  return (
    <AdminSimpleCrudClient
      entity="gallery"
      title="2026 Fotoğraf Galerisi Albümleri"
      initialItems={list.map((a) => ({
        id: a.id,
        title: a.title,
        subtitle: a.description || "",
        coverImage: a.coverImage || "",
        gallery: safeJsonParse<Array<{ url: string }>>(a.photosJson, []).map(
          (p) => p.url
        ),
      }))}
    />
  );
}
