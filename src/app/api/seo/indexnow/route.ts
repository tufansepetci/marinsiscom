import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { TURKEY_MARINAS, MARINA_SERVICES } from "@/lib/marinas";
import { YACHT_BRANDS } from "@/lib/yacht-brands";

const INDEXNOW_KEY = "a7e4f9c2b8d140369e5c1f8a2d7b4e90";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://marinsis.com").replace(/\/$/, "");
  const host = new URL(baseUrl).host;

  let customUrls: string[] | undefined;
  try {
    const body = await req.json();
    if (Array.isArray(body?.urls) && body.urls.length > 0) {
      customUrls = body.urls.filter((u: unknown) => typeof u === "string");
    }
  } catch {
    // Empty body submits full core + yacht brands + marinas catalog
  }

  const defaultUrls = [
    `${baseUrl}/`,
    `${baseUrl}/urunler`,
    `${baseUrl}/hizmetlerimiz`,
    `${baseUrl}/projelerimiz`,
    `${baseUrl}/marinalar`,
    `${baseUrl}/yat-markalari`,
    `${baseUrl}/kaptan-ve-konsiyerj`,
    `${baseUrl}/teklif-al`,
    `${baseUrl}/hakkimizda`,
    `${baseUrl}/iletisim`,
    `${baseUrl}/llms.txt`,
    `${baseUrl}/llms-full.txt`,
    ...YACHT_BRANDS.map((b) => `${baseUrl}/yat-markalari/${b.slug}`),
    ...TURKEY_MARINAS.map((m) => `${baseUrl}/marinalar/${m.slug}`),
    ...TURKEY_MARINAS.flatMap((m) =>
      MARINA_SERVICES.map((s) => `${baseUrl}/marinalar/${m.slug}/${s.slug}`)
    ),
  ];

  const urlList = (customUrls && customUrls.length > 0 ? customUrls : defaultUrls).slice(0, 10000);

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `${baseUrl}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    });

    return NextResponse.json({
      ok: res.ok,
      status: res.status,
      host,
      submittedCount: urlList.length,
      message: res.ok
        ? "IndexNow (Bing, Yandex, Seznam, Naver) bildirimi başarıyla gönderildi."
        : "IndexNow yanıtı beklenenden farklı döndü; alan adı doğrulamasını kontrol edin.",
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "IndexNow bağlantı hatası",
      },
      { status: 500 }
    );
  }
}
