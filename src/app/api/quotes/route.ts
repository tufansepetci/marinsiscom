import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { quotes } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { generateQuoteNo } from "@/lib/utils";

const quoteSchema = z.object({
  vesselType: z.string().min(2),
  vesselLength: z.string().optional().default(""),
  marinaLocation: z.string().optional().default(""),
  systems: z.array(z.string()).optional().default([]),
  preferredBrands: z.array(z.string()).optional().default([]),
  cartItems: z
    .array(
      z.object({
        productId: z.number(),
        title: z.string(),
        sku: z.string().optional().default(""),
        qty: z.number().min(1),
      })
    )
    .optional()
    .default([]),
  timeline: z.string().optional().default(""),
  notes: z.string().optional().default(""),
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  company: z.string().optional().default(""),
  kvkkAccepted: z.boolean().refine((v) => v === true, {
    message: "KVKK Aydınlatma Metni onayı zorunludur.",
  }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = quoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Lütfen zorunlu alanları kontrol edin." },
        { status: 400 }
      );
    }

    const session = await getSession();
    const now = new Date().toISOString();
    const quoteNo = generateQuoteNo();

    const inserted = await db
      .insert(quotes)
      .values({
        quoteNo,
        userId: session?.userId ?? null,
        vesselType: parsed.data.vesselType,
        vesselLength: parsed.data.vesselLength,
        marinaLocation: parsed.data.marinaLocation,
        systemsJson: JSON.stringify(parsed.data.systems),
        preferredBrandsJson: JSON.stringify(parsed.data.preferredBrands),
        cartItemsJson: JSON.stringify(parsed.data.cartItems),
        timeline: parsed.data.timeline,
        notes: parsed.data.notes,
        fullName: parsed.data.fullName.trim(),
        email: parsed.data.email.trim(),
        phone: parsed.data.phone.trim(),
        company: parsed.data.company.trim(),
        kvkkAccepted: 1,
        status: "new",
        adminOfferNote: "",
        createdAt: now,
        updatedAt: now,
      })
      .returning()
      .get();

    return NextResponse.json({
      ok: true,
      quoteNo: inserted.quoteNo,
      id: inserted.id,
    });
  } catch (err) {
    console.error("Quote creation error:", err);
    return NextResponse.json(
      { error: "Teklif talebiniz kaydedilirken bir hata oluştu." },
      { status: 500 }
    );
  }
}
