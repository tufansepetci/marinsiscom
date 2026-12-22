export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
}

export function renderRichHtml(content: string | null | undefined): string {
  const val = content || "";
  return /<[a-z][\s\S]*>/i.test(val) ? val : val.replace(/\n/g, "<br/>");
}

export function formatPrice(price: number | null | undefined, currency = "EUR"): string {
  if (price === null || price === undefined) return "Özel Teklif Al";
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function generateQuoteNo(): string {
  const d = new Date();
  const ym = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}`;
  const rnd = Math.floor(1000 + Math.random() * 9000);
  return `MRS-${ym}-${rnd}`;
}
