import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import fs from "node:fs";
import path from "node:path";
import { requireAdmin } from "@/lib/auth";

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") || "general");
    const folder = folderRaw.replace(/[^a-z0-9_-]/gi, "").toLowerCase() || "general";

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase() || ".jpg";
    const allowed = [".jpg", ".jpeg", ".png", ".webp", ".svg", ".gif"];
    if (!allowed.includes(ext)) {
      return NextResponse.json({ error: "Desteklenmeyen dosya formatı." }, { status: 400 });
    }

    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(`marinsis/${folder}/${safeName}`, file, {
        access: "public",
      });
      return NextResponse.json({ url: blob.url });
    }

    const destDir = path.join(process.cwd(), "public", "uploads", folder);
    fs.mkdirSync(destDir, { recursive: true });
    const arrayBuffer = await file.arrayBuffer();
    fs.writeFileSync(path.join(destDir, safeName), Buffer.from(arrayBuffer));

    return NextResponse.json({ url: `/uploads/${folder}/${safeName}` });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Dosya yüklenemedi." }, { status: 500 });
  }
}
