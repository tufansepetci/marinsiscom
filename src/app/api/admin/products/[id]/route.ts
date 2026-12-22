import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  const { id } = await params;
  try {
    const b = await request.json();
    const updateData: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
    };
    if (b.title !== undefined) updateData.title = String(b.title);
    if (b.sku !== undefined) updateData.sku = String(b.sku);
    if (b.brand !== undefined) updateData.brand = String(b.brand);
    if (b.primaryCategory !== undefined) updateData.primaryCategory = String(b.primaryCategory);
    if (b.shortDescription !== undefined) updateData.shortDescription = String(b.shortDescription);
    if (b.descriptionHtml !== undefined) updateData.descriptionHtml = String(b.descriptionHtml);
    if (b.coverImage !== undefined) updateData.coverImage = String(b.coverImage);
    if (b.gallery !== undefined) updateData.galleryJson = JSON.stringify(b.gallery);
    if (b.price !== undefined) updateData.price = b.price === "" || b.price === null ? null : Number(b.price);
    if (b.status !== undefined) updateData.status = String(b.status);
    if (b.featured !== undefined) updateData.featured = b.featured ? 1 : 0;

    const updated = await db
      .update(products)
      .set(updateData)
      .where(eq(products.id, Number(id)))
      .returning()
      .get();

    return NextResponse.json({ ok: true, product: updated });
  } catch (err) {
    console.error("Update product error:", err);
    return NextResponse.json({ error: "Ürün güncellenemedi." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  const { id } = await params;
  await db.delete(products).where(eq(products.id, Number(id)));
  return NextResponse.json({ ok: true });
}
