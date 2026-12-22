import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

const contactSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().default(""),
  subject: z.string().optional().default("Genel Bilgi"),
  message: z.string().min(5),
  kvkkAccepted: z.boolean().refine((v) => v === true, {
    message: "KVKK Aydınlatma Metni onayı zorunludur.",
  }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Lütfen tüm alanları doldurun." },
        { status: 400 }
      );
    }

    const inserted = await db
      .insert(contactMessages)
      .values({
        fullName: parsed.data.fullName.trim(),
        email: parsed.data.email.trim(),
        phone: parsed.data.phone.trim(),
        subject: parsed.data.subject.trim() || "Genel Bilgi",
        message: parsed.data.message.trim(),
        kvkkAccepted: 1,
        status: "unread",
        createdAt: new Date().toISOString(),
      })
      .returning()
      .get();

    return NextResponse.json({ ok: true, id: inserted.id });
  } catch (err) {
    console.error("Contact error:", err);
    return NextResponse.json({ error: "Mesaj gönderilemedi." }, { status: 500 });
  }
}
