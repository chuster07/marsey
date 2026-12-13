"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PRODUCTOS,
  buildWhatsAppUrl,
  formatCRC,
  type ProductoMarsey,
} from "@/lib/marsey-data";

type Msg = {
  role: "bot" | "user";
  text: string;
  productos?: ProductoMarsey[];
};

const QUICK_PROMPTS = [
  "Maquillaje waterproof",
  "Rutina piel grasa",
  "Suero hidratante",
  "Labiales mate",
];

function buscarRecomendaciones(query: string): ProductoMarsey[] {
  const q = query.toLowerCase();
  const tokens = q.split(/\s+/).filter((t) => t.length > 2);
  const scored = PRODUCTOS.map((p) => {
    const hay = `${p.nombre} ${p.categoria} ${p.descripcion} ${p.badge || ""}`.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (hay.includes(t)) score += 2;
    }
    if (q.includes("waterproof") && hay.includes("agua")) score += 3;
    if (q.includes("grasa") && (hay.includes("espuma") || hay.includes("primer") || hay.includes("tónico"))) score += 3;
    return { p, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.p);

  return scored.length > 0 ? scored : PRODUCTOS.slice(0, 3);
}

export default function MarseyChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text: "¡Hola! Soy tu asesora de Marsey SEYTÚ. Dime qué buscas (ej. maquillaje waterproof, piel grasa, labiales o protector solar) y te recomiendo al instante.",
    },
  ]);

  const sendQuery = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const recs = buscarRecomendaciones(clean);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: clean },
      {
        role: "bot",
        text: `Estas opciones SEYTÚ encajan muy bien con "${clean}":`,
        productos: recs,
      },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans">
      {open ? (
        <div className="flex h-[460px] w-[340px] max-w-[92vw] flex-col overflow-hidden rounded-2xl border border-purple-300/25 bg-[#120d1d] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-purple-200/15 bg-[#1b1230] px-4 py-3">
            <div>
              <div className="text-sm font-semibold">Asesora Marsey SEYTÚ</div>
              <div className="text-[11px] text-purple-300">Catálogo oficial · 82 productos</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-1 text-xs text-white/70 hover:bg-white/10 hover:text-white"
            >
              Cerrar
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl p-3 leading-relaxed ${
                  m.role === "user"
                    ? "ml-8 bg-[#7b3fc4] text-white"
                    : "mr-4 bg-white/10 text-white/90"
                }`}
              >
                <div>{m.text}</div>
                {m.productos && (
                  <div className="mt-2 space-y-2">
                    {m.productos.map((prod) => (
                      <div
                        key={prod.id}
                        className="rounded-lg border border-white/10 bg-[#0c0912] p-2"
                      >
                        <Link
                          href={`/productos/${prod.id}`}
                          className="font-semibold text-purple-200 hover:underline"
                        >
                          {prod.nombre}
                        </Link>
                        <div className="mt-0.5 flex items-center justify-between text-[11px]">
                          <span className="font-bold text-[#d4a437]">
                            {formatCRC(prod.precio_crc)}
                          </span>
                          <a
                            href={buildWhatsAppUrl(
                              `Hola Marsey, quiero pedir ${prod.nombre} (${formatCRC(prod.precio_crc)}).`,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-300 hover:underline"
                          >
                            Pedir →
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 pt-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuery(q)}
                className="rounded-full border border-purple-300/25 px-2.5 py-1 text-[11px] text-purple-200 hover:bg-purple-500/20"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
            className="flex gap-2 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe qué buscas..."
              className="flex-1 rounded-full border border-purple-200/20 bg-[#0c0912] px-3 py-1.5 text-xs text-white outline-none focus:border-purple-400"
            />
            <button
              type="submit"
              className="rounded-full bg-[#7b3fc4] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#9354e0]"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#7b3fc4] px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-purple-900/50 transition hover:bg-[#9354e0]"
        >
          <span>Asesora SEYTÚ 24/7</span>
        </button>
      )}
    </div>
  );
}
