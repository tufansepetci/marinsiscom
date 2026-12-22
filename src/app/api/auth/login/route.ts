import { NextResponse } from "next/server";
import { eq, or } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";
import { setSessionCookie } from "@/lib/auth";

const loginSchema = z.object({
  identifier: z.string().min(2),
  password: z.string().min(4),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Lütfen geçerli kullanıcı adı/e-posta ve şifre girin." },
        { status: 400 }
      );
    }

    const idTrim = parsed.data.identifier.trim().toLowerCase();
    const user = await db
      .select()
      .from(users)
      .where(or(eq(users.email, idTrim), eq(users.username, idTrim)))
      .get();

    if (!user) {
      return NextResponse.json(
        { error: "Kullanıcı adı/e-posta veya şifre hatalı." },
        { status: 401 }
      );
    }

    const ok = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!ok) {
      return NextResponse.json(
        { error: "Kullanıcı adı/e-posta veya şifre hatalı." },
        { status: 401 }
      );
    }

    const payload = {
      userId: user.id,
      email: user.email,
      username: user.username,
      name: user.name,
      role: (user.role === "admin" ? "admin" : "member") as "admin" | "member",
    };

    await setSessionCookie(payload);

    return NextResponse.json({
      user: payload,
      redirectTo: payload.role === "admin" ? "/admin" : `/profile/${payload.userId}`,
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Giriş sırasında bir hata oluştu." }, { status: 500 });
  }
}
