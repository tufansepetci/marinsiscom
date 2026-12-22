import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { services, projects, galleryAlbums, quotes, contactMessages } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  const b = await request.json();
  const now = new Date().toISOString();
  const entity = String(b.entity || "");

  if (entity === "service") {
    const row = await db
      .insert(services)
      .values({
        title: String(b.title || "Yeni Hizmet"),
        slug: slugify(b.slug || b.title || `hizmet-${Date.now()}`),
        pillarTitle: String(b.pillarTitle || "Seyir, Balıkçılık ve Haberleşme Sistemleri"),
        shortDescription: String(b.shortDescription || ""),
        contentHtml: String(b.contentHtml || ""),
        coverImage: String(b.coverImage || ""),
        status: "active",
        createdAt: now,
      })
      .returning()
      .get();
    return NextResponse.json({ ok: true, item: row });
  }

  if (entity === "project") {
    const row = await db
      .insert(projects)
      .values({
        title: String(b.title || "Yeni Proje"),
        slug: slugify(b.slug || b.title || `proje-${Date.now()}`),
        clientName: String(b.clientName || ""),
        vesselType: String(b.vesselType || "Motoryat"),
        vesselName: String(b.vesselName || ""),
        projectDate: String(b.projectDate || ""),
        location: String(b.location || "Bodrum / Muğla"),
        summary: String(b.summary || ""),
        contentHtml: String(b.contentHtml || ""),
        coverImage: String(b.coverImage || ""),
        galleryJson: JSON.stringify(b.gallery || []),
        systemsJson: JSON.stringify(b.systems || []),
        status: "active",
        featured: b.featured ? 1 : 0,
        createdAt: now,
      })
      .returning()
      .get();
    return NextResponse.json({ ok: true, item: row });
  }

  if (entity === "gallery") {
    const row = await db
      .insert(galleryAlbums)
      .values({
        title: String(b.title || "Yeni Albüm"),
        slug: slugify(b.slug || b.title || `album-${Date.now()}`),
        category: String(b.category || "Denizcilik"),
        description: String(b.description || ""),
        coverImage: String(b.coverImage || ""),
        photosJson: JSON.stringify(b.photos || []),
        status: "active",
        createdAt: now,
      })
      .returning()
      .get();
    return NextResponse.json({ ok: true, item: row });
  }

  return NextResponse.json({ error: "Geçersiz işlem" }, { status: 400 });
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  const b = await request.json();
  const id = Number(b.id);
  const entity = String(b.entity || "");

  if (entity === "service") {
    await db
      .update(services)
      .set({
        title: b.title,
        pillarTitle: b.pillarTitle,
        shortDescription: b.shortDescription,
        contentHtml: b.contentHtml,
        coverImage: b.coverImage,
        status: b.status || "active",
      })
      .where(eq(services.id, id));
    return NextResponse.json({ ok: true });
  }

  if (entity === "project") {
    await db
      .update(projects)
      .set({
        title: b.title,
        clientName: b.clientName,
        vesselType: b.vesselType,
        vesselName: b.vesselName,
        location: b.location,
        summary: b.summary,
        contentHtml: b.contentHtml,
        coverImage: b.coverImage,
        galleryJson: JSON.stringify(b.gallery || []),
        status: b.status || "active",
      })
      .where(eq(projects.id, id));
    return NextResponse.json({ ok: true });
  }

  if (entity === "gallery") {
    await db
      .update(galleryAlbums)
      .set({
        title: b.title,
        category: b.category,
        description: b.description,
        coverImage: b.coverImage,
        photosJson: JSON.stringify(b.photos || []),
        status: b.status || "active",
      })
      .where(eq(galleryAlbums.id, id));
    return NextResponse.json({ ok: true });
  }

  if (entity === "quote") {
    await db
      .update(quotes)
      .set({
        status: b.status,
        adminOfferNote: b.adminOfferNote ?? "",
        updatedAt: new Date().toISOString(),
      })
      .where(eq(quotes.id, id));
    return NextResponse.json({ ok: true });
  }

  if (entity === "message") {
    await db
      .update(contactMessages)
      .set({ status: b.status })
      .where(eq(contactMessages.id, id));
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Geçersiz işlem" }, { status: 400 });
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const entity = searchParams.get("entity");
  const id = Number(searchParams.get("id"));

  if (entity === "service") await db.delete(services).where(eq(services.id, id));
  else if (entity === "project") await db.delete(projects).where(eq(projects.id, id));
  else if (entity === "gallery") await db.delete(galleryAlbums).where(eq(galleryAlbums.id, id));
  else return NextResponse.json({ error: "Geçersiz" }, { status: 400 });

  return NextResponse.json({ ok: true });
}
