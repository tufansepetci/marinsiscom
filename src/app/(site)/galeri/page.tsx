import React from "react";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { galleryAlbums } from "@/db/schema";
import { getSiteSettings } from "@/lib/settings";
import { safeJsonParse } from "@/lib/utils";
import { PageBanner } from "@/components/layout/PageBanner";
import { GalleryClient, type GalleryPhoto } from "@/components/gallery/GalleryClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Fotoğraf Galerisi — 2026 Editoryal Arşiv",
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ album?: string }>;
}) {
  const [params, settings, albums] = await Promise.all([
    searchParams,
    getSiteSettings(),
    db
      .select()
      .from(galleryAlbums)
      .where(eq(galleryAlbums.status, "active"))
      .orderBy(asc(galleryAlbums.sortOrder)),
  ]);

  return (
    <>
      <PageBanner
        title="2026 Editoryal Fotoğraf Galerisi"
        subtitle="Dağlarca Gulet, köprüüstü seyir kurulumları, yat otomasyon projeleri ve Bodrum denizcilik arşivimizden yüksek çözünürlüklü kareler."
        badge="MARINSIS GÖRSEL ARŞİV"
        image="/uploads/marinsis/2021/10/marinsis-bodrum-cup-01.png"
        imageTag="Lightbox · Slayt Gösterisi"
        breadcrumbs={[{ label: "Galeri" }]}
      />

      <GalleryClient
        albums={albums.map((a) => ({
          id: a.id,
          title: a.title,
          slug: a.slug,
          category: a.category,
          description: a.description || "",
          coverImage: a.coverImage || "",
          photos: safeJsonParse<GalleryPhoto[]>(a.photosJson, []),
        }))}
        logoDark={settings.logoDark}
        initialAlbumSlug={params.album}
      />
    </>
  );
}
