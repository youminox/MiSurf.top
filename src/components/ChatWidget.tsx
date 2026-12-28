"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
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
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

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
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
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
        <div className="flex h-[520px] w-[min(92vw,390px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-white">
            <div>
              <p className="text-sm font-black tracking-tight">Asesor Surf · MiSurf.top</p>
              <p className="font-mono text-[11px] text-[#ece0d8]/70">
                Volumen, neoprenos y equipo · ES / Latam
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
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#c8101a] text-white"
                    : "mr-auto border border-[#100d0c]/10 bg-white text-[#100d0c]"
                }`}
              >
                {m.content}
              </div>
            ))}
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
