import { NextResponse } from "next/server";
import { eq, or } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";
import { setSessionCookie } from "@/lib/auth";
import { slugify } from "@/lib/utils";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().default(""),
  company: z.string().optional().default(""),
  vesselName: z.string().optional().default(""),
  password: z.string().min(6),
  kvkkAccepted: z.boolean().refine((v) => v === true, {
    message: "KVKK Aydınlatma Metni onayı zorunludur.",
  }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Lütfen tüm zorunlu alanları doldurun." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.trim().toLowerCase();
    const baseUser = slugify(parsed.data.name) || email.split("@")[0];
    const username = `${baseUser}-${Math.floor(100 + Math.random() * 900)}`;

    const existing = await db
      .select()
      .from(users)
      .where(or(eq(users.email, email), eq(users.username, username)))
      .get();

    if (existing) {
      return NextResponse.json(
        { error: "Bu e-posta adresi ile kayıtlı bir hesap zaten mevcut." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 10);
    const now = new Date().toISOString();

    const inserted = await db
      .insert(users)
      .values({
        name: parsed.data.name.trim(),
        email,
        username,
        phone: parsed.data.phone.trim(),
        company: parsed.data.company.trim(),
        vesselName: parsed.data.vesselName.trim(),
        passwordHash,
        role: "member",
        loyaltyPoints: 100,
        createdAt: now,
      })
      .returning()
      .get();

    const payload = {
      userId: inserted.id,
      email: inserted.email,
      username: inserted.username,
      name: inserted.name,
      role: "member" as const,
    };

    await setSessionCookie(payload);

    return NextResponse.json({
      user: payload,
      redirectTo: `/profile/${inserted.id}`,
    });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Kayıt sırasında bir hata oluştu." }, { status: 500 });
  }
}
