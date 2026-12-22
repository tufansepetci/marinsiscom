import { GoogleGenAI } from "@google/genai";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products, services } from "@/db/schema";

export interface AdvisorRecommendation {
  id: number;
  title: string;
  slug: string;
  sku: string;
  brand: string;
  primaryCategory: string;
  coverImage: string;
}

export interface AdvisorResponse {
  reply: string;
  interactionId: string | null;
  mode: "gemini-helium" | "catalog-assistant";
  recommendedProducts: AdvisorRecommendation[];
}

function scoreProductMatch(
  query: string,
  p: {
    title: string;
    brand: string;
    primaryCategory: string;
    shortDescription: string | null;
  }
): number {
  const q = query.toLowerCase();
  const hay = `${p.title} ${p.brand} ${p.primaryCategory} ${p.shortDescription || ""}`.toLowerCase();
  let score = 0;

  const keywords: Array<[string[], string[], number]> = [
    [["yelken", "sail", "b&g", "rüzgar", "wind", "yarış"], ["b&g", "wind", "zeus", "triton", "h5000", "nemesis"], 6],
    [["motoryat", "superbot", "yat", "simrad", "köprüüstü", "chartplotter"], ["simrad", "nss", "nso", "chartplotter", "halo"], 5],
    [["axiom", "raymarine", "cyclone"], ["raymarine", "axiom", "cyclone"], 8],
    [["ses", "hoparlör", "müzik", "subwoofer", "amfi", "rockford", "jl audio", "yamaha", "marantz", "denon", "dali", "fusion"], ["rockford", "jl audio", "yamaha", "marantz", "denon", "dali", "fusion", "hoparlör", "amfi", "subwoofer"], 8],
    [["otomasyon", "control4", "crestron", "perde", "panjur", "akıllı"], ["control4", "crestron", "core-5", "cp4n", "otomasyon"], 8],
    [["kamera", "flir", "termal", "axis", "gece görüş"], ["flir", "axis", "kamera", "termal", "m364c", "m232", "q6075"], 8],
    [["alarm", "yangın", "ajax", "sintine", "güvenlik"], ["ajax", "hub 2", "fireprotect", "alarm", "yangın"], 8],
    [["starlink", "internet", "wi-fi", "peplink", "uydu", "intellian"], ["starlink", "peplink", "intellian", "internet", "uydu"], 8],
    [["victron", "akü", "enerji", "tank"], ["victron", "cerbo", "enerji"], 8],
    [["radar", "gece", "sis"], ["radar", "halo", "txl", "cyclone"], 7],
    [["otopilot", "autopilot", "dümen", "pilot"], ["autopilot", "ap44", "ap48", "ap70", "nac", "tillerpilot"], 7],
    [["balık", "sonar", "derin", "lowrance", "transducer"], ["lowrance", "fish", "sonar", "transducer", "structurescan", "hook", "hds", "elite"], 7],
    [["vhf", "ais", "telsiz", "haberleşme"], ["vhf", "ais", "rs40", "rs20", "nais", "v3100"], 7],
  ];

  for (const [triggers, targets, weight] of keywords) {
    if (triggers.some((t) => q.includes(t))) {
      for (const tg of targets) {
        if (hay.includes(tg)) score += weight;
      }
    }
  }

  for (const token of q.split(/\s+/).filter((w) => w.length >= 3)) {
    if (hay.includes(token)) score += 2;
  }

  return score;
}

export async function askMarineAdvisor(params: {
  message: string;
  previousInteractionId?: string | null;
}): Promise<AdvisorResponse> {
  const [allProducts, allServices] = await Promise.all([
    db.select().from(products).where(eq(products.status, "active")),
    db.select().from(services).where(eq(services.status, "active")),
  ]);

  const ranked = allProducts
    .map((p) => ({ p, score: scoreProductMatch(params.message, p) }))
    .sort((a, b) => b.score - a.score || b.p.featured - a.p.featured);

  const topMatched = ranked.slice(0, 4).map(({ p }) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    sku: p.sku || "",
    brand: p.brand,
    primaryCategory: p.primaryCategory,
    coverImage: p.coverImage || "/uploads/marinsis/2021/11/simradnssevo3s.webp",
  }));

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (apiKey) {
    try {
      const client = new GoogleGenAI({ apiKey });
      const catalogContext = ranked
        .slice(0, 12)
        .map(
          ({ p }) =>
            `- ${p.title} (Marka: ${p.brand}, Kategori: ${p.primaryCategory}, SKU: ${p.sku || "-"})`
        )
        .join("\n");
      const serviceContext = allServices
        .slice(0, 10)
        .map((s) => `- ${s.title} (${s.pillarTitle})`)
        .join("\n");

      const systemInstruction = `Sen Marinsis (Bodrum / Muğla — 2000'den beri deniz elektroniği uzmanı) için çalışan kıdemli Marine Elektronik Mühendisi ve Danışmanısın.
Görevin: Kullanıcının tekne tipine (motoryat, yelkenli, gulet, katamaran, sürat teknesi, ticari gemi), boyuna ve ihtiyacına göre Türkçe, net, güven veren ve teknik açıdan doğru sistem/ürün paketleri önermektir.
Kurallar:
- Fiyat verme; "Marinsis ekibimiz tekne keşfine göre size özel fiyatlandırma yapar, önerilen ürünleri Teklif Sepetine ekleyerek /teklif-al üzerinden hızla teklif alabilirsiniz" diye yönlendir.
- Sadece Marinsis'in gerçek katalog ürünlerini ve hizmetlerini öner.
- Kısa, madde işaretli, anlaşılır (en fazla 160 kelime) yanıt ver.

Marinsis İlgili Ürün Kataloğu:
${catalogContext}

Marinsis Hizmet Alanları:
${serviceContext}
İletişim: +90 252 316 16 06 | info@marinsis.com | Bodrum / Muğla`;

      const interaction = await client.interactions.create({
        model: "gemini-helium",
        input: params.message,
        system_instruction: systemInstruction,
        previous_interaction_id: params.previousInteractionId || undefined,
        store: true,
      });

      const text =
        interaction.output_text?.trim() ||
        "Tekneniz için en uygun deniz elektroniği paketini aşağıda sizin için listeledim.";

      return {
        reply: text,
        interactionId: interaction.id || null,
        mode: "gemini-helium",
        recommendedProducts: topMatched,
      };
    } catch (err) {
      console.error("Gemini Interactions API error, falling back:", err);
    }
  }

  // Smart catalog-backed fallback when GEMINI_API_KEY is not configured yet
  const lower = params.message.toLowerCase();
  let vesselHint = "tekneniz";
  if (lower.includes("yelken")) vesselHint = "yelkenliniz";
  else if (lower.includes("gulet")) vesselHint = "guletiniz";
  else if (lower.includes("motoryat") || lower.includes("yat")) vesselHint = "motoryatınız";
  else if (lower.includes("balık")) vesselHint = "balıkçı tekneniz";

  const bulletList = topMatched
    .map((p) => `• **${p.title}** (${p.brand} · ${p.primaryCategory})`)
    .join("\n");

  const reply = `Marinsis mühendislik kataloğumuza göre ${vesselHint} için öne çıkan sistem önerilerimiz:\n\n${bulletList}\n\nAşağıdaki kartlardan ürünleri tek tıkla **Teklif Sepetine** ekleyebilir veya Bodrum ekibimizden keşif ve özel fiyatlandırma için **Teklif Al** formuna geçebilirsiniz. (Not: Canlı Gemini Helium sohbeti için \`.env.local\` dosyasına \`GEMINI_API_KEY\` eklendiğinde yapay zeka motoru otomatik devreye girer.)`;

  return {
    reply,
    interactionId: null,
    mode: "catalog-assistant",
    recommendedProducts: topMatched,
  };
}
