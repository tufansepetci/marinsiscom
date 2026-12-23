"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  X,
  Send,
  ShoppingBag,
  ArrowRight,
  Compass,
  Loader2,
  Check,
} from "lucide-react";
import { useQuoteCart } from "@/context/QuoteCartContext";

interface RecommendedProduct {
  id: number;
  title: string;
  slug: string;
  sku: string;
  brand: string;
  primaryCategory: string;
  coverImage: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  mode?: string;
  products?: RecommendedProduct[];
}

const STARTER_PROMPTS = [
  "15m motoryat için Simrad radar ve chartplotter paketi öner",
  "45ft yelkenli için B&G otopilot ve rüzgar sensörü",
  "Bodrum gulet için gizli TV, ses, kamera ve yangın sistemi",
];

export function MarineAIAdvisor() {
  const { addItem } = useQuoteCart();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [interactionId, setInteractionId] = useState<string | null>(null);
  const [addedIds, setAddedIds] = useState<number[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Merhaba! Ben Marinsis Deniz Elektroniği Danışmanı. Teknenizin tipini, boyunu ve ihtiyacınızı yazın; kataloğumuzdan size özel sistem paketi önereyim.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (textOverride?: string) => {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: query }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          previousInteractionId: interactionId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Yanıt alınamadı");
      }
      if (data.interactionId) setInteractionId(data.interactionId);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply,
          mode: data.mode,
          products: data.recommendedProducts || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Şu an bağlantıda kısa bir aksaklık oldu. Dilerseniz doğrudan /teklif-al üzerinden veya +90 252 316 16 06 hattımızdan uzman ekibimize ulaşabilirsiniz.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = (p: RecommendedProduct) => {
    addItem({
      productId: p.id,
      slug: p.slug,
      title: p.title,
      sku: p.sku,
      brand: p.brand,
      coverImage: p.coverImage,
    });
    setAddedIds((prev) => (prev.includes(p.id) ? prev : [...prev, p.id]));
  };

  return (
    <>
      {/* Single Clean Floating Concierge Trigger (Left-Anchored so Right Hero Visual Stays Unobstructed) */}
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-[98px] sm:bottom-[104px] left-5 z-[65] inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-bold text-white shadow-[0_12px_32px_rgba(11,17,26,0.45)] backdrop-blur-xl transition hover:-translate-y-0.5"
          style={{
            background:
              "linear-gradient(135deg, var(--brand-dark) 0%, color-mix(in srgb, var(--brand-primary) 82%, var(--brand-dark)) 100%)",
          }}
          aria-label="AI Deniz Elektroniği Danışmanı"
        >
          <Sparkles className="h-4 w-4 text-[var(--brand-accent)]" />
          <span className="hidden sm:inline">AI Deniz Danışmanı</span>
          <span className="sm:hidden">AI Danışman</span>
        </button>
      ) : null}

      {open ? (
        <div className="fixed bottom-4 left-4 z-[88] flex h-[min(600px,82vh)] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0D1420]/96 text-white shadow-2xl backdrop-blur-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: "var(--brand-primary)" }}
              >
                <Compass className="h-4 w-4" />
              </span>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-extrabold">
                  Marinsis Danışman
                  <span className="rounded-full bg-[var(--brand-accent)]/20 px-2 py-0.5 text-[10px] font-bold text-[var(--brand-accent)]">
                    Uzman
                  </span>
                </div>
                <div className="text-[11px] text-white/60">
                  Teknenize özel sistem &amp; ürün önerisi
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20"
              aria-label="Danışmanı Kapat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-[var(--brand-primary)] text-white"
                      : "border border-white/10 bg-white/[0.06] text-white/90"
                  }`}
                >
                  {m.text.split(/(\*\*.*?\*\*)/g).map((part, pIdx) =>
                    part.startsWith("**") && part.endsWith("**") ? (
                      <strong key={pIdx} className="font-bold text-white">
                        {part.slice(2, -2)}
                      </strong>
                    ) : (
                      <React.Fragment key={pIdx}>{part}</React.Fragment>
                    )
                  )}
                </div>

                {m.products && m.products.length > 0 ? (
                  <div className="mt-2 w-full space-y-1.5">
                    {m.products.map((p) => {
                      const added = addedIds.includes(p.id);
                      return (
                        <div
                          key={p.id}
                          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] p-2"
                        >
                          <img
                            src={p.coverImage}
                            alt={p.title}
                            className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-1"
                          />
                          <div className="min-w-0 flex-1">
                            <Link
                              href={`/urunler/${p.slug}`}
                              onClick={() => setOpen(false)}
                              className="line-clamp-1 text-[11px] font-bold text-white hover:text-[var(--brand-accent)]"
                            >
                              {p.title}
                            </Link>
                            <div className="text-[10px] text-white/55">
                              {p.brand} · {p.primaryCategory}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAddProduct(p)}
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                              added
                                ? "bg-emerald-500/25 text-emerald-300"
                                : "bg-[var(--brand-primary)] text-white hover:opacity-90"
                            }`}
                          >
                            {added ? (
                              <>
                                <Check className="h-3 w-3" />
                                Eklendi
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="h-3 w-3" />
                                Ekle
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                    <Link
                      href="/teklif-al"
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--brand-accent)] hover:underline pt-1"
                    >
                      Seçilenlerle Teklif Sihirbazına Geç
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                ) : null}
              </div>
            ))}

            {loading ? (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-xs text-white/75">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--brand-accent)]" />
                Sistem önerisi hazırlanıyor...
              </div>
            ) : null}

            {messages.length === 1 ? (
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                  Hızlı Başlangıç Örnekleri
                </div>
                {STARTER_PROMPTS.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => sendMessage(sp)}
                    className="block w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-[11px] text-white/80 hover:border-white/25 hover:bg-white/10 transition"
                  >
                    {sp}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="border-t border-white/10 bg-black/25 p-3"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Örn: 18m motoryat için radar ve otopilot..."
                className="flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white placeholder:text-white/45 outline-none focus:border-[var(--brand-primary)]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-primary)] text-white disabled:opacity-45"
                aria-label="Gönder"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
