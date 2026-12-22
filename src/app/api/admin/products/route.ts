import { NextResponse } from "next/server";
import { asc, desc } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  const list = await db
    .select()
    .from(products)
    .orderBy(desc(products.id), asc(products.sortOrder));
  return NextResponse.json({ products: list });
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  try {
    const b = await request.json();
    const now = new Date().toISOString();
    const slug = b.slug ? slugify(b.slug) : `${slugify(b.title || "urun")}-${Date.now().toString().slice(-4)}`;
    const inserted = await db
      .insert(products)
      .values({
        title: String(b.title || "Yeni Ürün").trim(),
        slug,
        sku: String(b.sku || "").trim(),
        brand: String(b.brand || "Simrad").trim(),
        primaryCategory: String(b.primaryCategory || "Seyir Sistemleri").trim(),
        categoriesJson: JSON.stringify(b.categories || [b.primaryCategory || "Seyir Sistemleri"]),
        shortDescription: String(b.shortDescription || ""),
        descriptionHtml: String(b.descriptionHtml || ""),
        specsJson: JSON.stringify(b.specs || []),
        coverImage: String(b.coverImage || ""),
        galleryJson: JSON.stringify(b.gallery || []),
        price: b.price !== "" && b.price !== null && b.price !== undefined ? Number(b.price) : null,
        currency: String(b.currency || "EUR"),
        status: String(b.status || "active"),
        featured: b.featured ? 1 : 0,
        sortOrder: Number(b.sortOrder || 0),
        createdAt: now,
        updatedAt: now,
      })
      .returning()
      .get();
    return NextResponse.json({ ok: true, product: inserted });
  } catch (err) {
    console.error("Create product error:", err);
    return NextResponse.json({ error: "Ürün oluşturulamadı." }, { status: 500 });
  }
}
