"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import { formatAmazonFetchedAt } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  title: string;
  badge?: string | null;
  category?: string | null;
  reason?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  live?: boolean;
  region?: AmazonRegion;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor especializado en surf de MiSurf.top. Cuéntame tu peso, nivel y tipo de olas (o qué tabla, neopreno, quillas o accesorios buscas) y te recomiendo litros exactos, talla y los mejores modelos en Amazon.";

const INITIAL_SUGGESTIONS = [
  "Peso 75 kg y estoy empezando: ¿cuántos litros y qué tabla necesito?",
  "¿O'Neill Epic 4/3 o Rip Curl Dawn Patrol 4/3 para surfear en invierno?",
  "¿Qué diferencia hay entre quillas FCS II y Futures y cuál lleva mi tabla?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("misurf-visitor");
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);

    try {
      let vid = localStorage.getItem("misurf_visitor_id");
      if (!vid) {
        vid = `ms-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("misurf_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener(REGION_EVENT, onRegion);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(product: ChatRecommendedProduct) {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: product.asin || product.id || "chat-product",
        article_title: product.title,
        category: product.category || "amazon-chat-product",
        target_url: product.url,
        page_url: window.location.href,
      });
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // ignore tracking errors
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: currentRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba de nuevo en unos segundos o usa nuestra Calculadora de Volumen en MiSurf.top/calculadora-volumen-tabla/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, calcula los litros exactos de tu tabla en MiSurf.top/calculadora-volumen-tabla/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#100d0c] px-5 py-3.5 text-sm font-black text-[#ece0d8] shadow-2xl ring-2 ring-[#c8101a] transition-transform duration-300 hover:scale-105 hover:bg-[#c8101a]"
          aria-label="Abrir asesor online de surf MiSurf.top"
        >
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span>Asesor Surf IA</span>
        </button>
      ) : (
        <div className="flex h-[560px] w-[min(92vw,410px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-white">
            <div>
              <p className="text-sm font-black tracking-tight">Asesor Surf · MiSurf.top</p>
              <p className="font-mono text-[11px] text-[#ece0d8]/70">
                Volumen, neoprenos y equipo · {region === "ES" ? "Amazon ES" : "Amazon US/Latam"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-bold hover:bg-[#c8101a]"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => {
              const products = m.recommended_products || [];
              const liveTimestamp = products.find(
                (p) => (p.region || region) === "ES" && p.live && p.price_display && p.fetched_at
              )?.fetched_at;
              const formattedLiveTs = formatAmazonFetchedAt(liveTimestamp);

              return (
                <div key={i} className="space-y-2">
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 leading-relaxed ${
                      m.role === "user"
                        ? "ml-auto bg-[#c8101a] text-white"
                        : "mr-auto border border-[#100d0c]/10 bg-white text-[#100d0c]"
                    }`}
                  >
                    {m.content}
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="mr-auto max-w-[94%] space-y-2">
                      {products.map((p, pIdx) => {
                        const cardKey = `${i}-${pIdx}-${p.asin || p.title}`;
                        const pRegion = p.region || region;
                        const showLivePrice =
                          pRegion === "ES" && p.live === true && Boolean(p.price_display);
                        const showDiscount =
                          showLivePrice &&
                          typeof p.savings_percentage === "number" &&
                          p.savings_percentage > 0;
                        const showOutOfStock =
                          pRegion === "ES" && p.live === true && p.is_out_of_stock === true;
                        const storeName = pRegion === "ES" ? "Amazon.es" : "Amazon.com";

                        return (
                          <div
                            key={cardKey}
                            className="flex items-start gap-3 rounded-2xl border border-[#100d0c]/12 bg-white p-3 shadow-xs transition-colors hover:border-[#c8101a]/45"
                          >
                            {p.image_url && !brokenImages[cardKey] && (
                              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                                <img
                                  src={p.image_url}
                                  alt={p.title}
                                  loading="lazy"
                                  onError={() =>
                                    setBrokenImages((prev) => ({ ...prev, [cardKey]: true }))
                                  }
                                  className="h-full w-full object-contain"
                                />
                              </div>
                            )}
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {p.badge && (
                                  <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#c8101a]">
                                    {p.badge}
                                  </span>
                                )}
                                {showLivePrice && p.in_stock && !showOutOfStock && (
                                  <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800">
                                    ✓ En stock
                                  </span>
                                )}
                                {showDiscount && (
                                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-black text-white">
                                    -{p.savings_percentage}%
                                  </span>
                                )}
                              </div>

                              <p className="line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
                                {p.title}
                              </p>

                              {p.reason && (
                                <p className="line-clamp-2 text-[11px] leading-snug text-[#100d0c]/70">
                                  {p.reason}
                                </p>
                              )}

                              {showLivePrice && (
                                <div className="flex flex-wrap items-baseline gap-1.5 pt-0.5">
                                  <span className="font-mono text-sm font-black text-[#100d0c]">
                                    {p.price_display}
                                  </span>
                                  {p.list_price_display &&
                                    p.list_price_display !== p.price_display && (
                                      <span className="font-mono text-[10px] text-[#100d0c]/45 line-through">
                                        {p.list_price_display}
                                      </span>
                                    )}
                                </div>
                              )}

                              {showOutOfStock && (
                                <p className="text-[10px] font-bold text-amber-700">
                                  Temporalmente sin stock en Amazon España
                                </p>
                              )}

                              <div className="pt-1">
                                <a
                                  href={p.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(p)}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[#c8101a] px-3 py-1 text-[11px] font-black text-white transition-colors hover:bg-[#a90c15]"
                                >
                                  <span>Ver en {storeName}</span>
                                  <span aria-hidden="true">→</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {formattedLiveTs && (
                        <p className="px-1 font-mono text-[9px] text-[#100d0c]/55">
                          Precios Amazon.es actualizados el {formattedLiveTs}. Pueden variar.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="mr-auto max-w-[75%] rounded-2xl border border-[#100d0c]/10 bg-white px-4 py-3 text-xs font-semibold text-[#100d0c]/65">
                Calculando litros y revisando equipo...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#f6eee9] px-3 py-2">
              {suggestions.slice(0, 3).map((sug, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => sendMessage(sug)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-2.5 py-1 text-left text-[11px] font-bold text-[#100d0c] transition-colors hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {sug}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/12 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: 72 kg principiante, ¿qué tabla?"
              className="flex-1 rounded-full border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-2 text-sm text-[#100d0c] placeholder:text-[#100d0c]/45 focus:border-[#c8101a] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15] disabled:opacity-45"
            >
              Enviar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
