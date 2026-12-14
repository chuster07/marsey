"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/lib/marsey-data";

export default function ContactoForm() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [estado, setEstado] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEstado("sending");
    try {
      const res = await fetch("/api/lead-alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact_form",
          name: nombre,
          phone: telefono,
          email: correo,
          message: mensaje,
          pageTitle: "Contacto | Marsey Costa Rica",
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      if (!res.ok) throw new Error("Error enviando consulta");
      setEstado("sent");
    } catch {
      setEstado("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-[#d4a437]/30 bg-white/5 p-6"
    >
      <div>
        <label className="mb-1 block text-xs font-medium text-[#f0d27a]">
          Nombre completo
        </label>
        <input
          type="text"
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej. María José"
          className="w-full rounded-xl border border-[#d4a437]/30 bg-[#090909] px-4 py-2.5 text-sm text-white outline-none focus:border-[#d4a437]"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#f0d27a]">
            WhatsApp / Teléfono
          </label>
          <input
            type="tel"
            required
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Ej. 8888-8888"
            className="w-full rounded-xl border border-[#d4a437]/30 bg-[#090909] px-4 py-2.5 text-sm text-white outline-none focus:border-[#d4a437]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#f0d27a]">
            Correo electrónico (opcional)
          </label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="tu@correo.com"
            className="w-full rounded-xl border border-[#d4a437]/30 bg-[#090909] px-4 py-2.5 text-sm text-white outline-none focus:border-[#d4a437]"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#f0d27a]">
          ¿Qué productos o asesoría buscas?
        </label>
        <textarea
          rows={4}
          required
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Cuéntanos tu tipo de piel, tono o productos SEYTÚ de interés..."
          className="w-full rounded-xl border border-[#d4a437]/30 bg-[#090909] px-4 py-2.5 text-sm text-white outline-none focus:border-[#d4a437]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={estado === "sending"}
          className="rounded-full bg-[#c99628] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e2b84c] disabled:opacity-50"
        >
          {estado === "sending" ? "Enviando..." : "Enviar consulta"}
        </button>

        <a
          href={buildWhatsAppUrl(
            `Hola Marsey, soy ${nombre || "cliente"}. ${mensaje || "Quiero asesoría SEYTÚ."}`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[#d4a437]/30 px-5 py-2.5 text-sm text-[#f7f3eb] hover:bg-white/10"
        >
          Abrir en WhatsApp
        </a>
      </div>

      {estado === "sent" && (
        <p className="text-sm text-emerald-300">
          ¡Recibimos tu consulta! Te contactaremos muy pronto.
        </p>
      )}
      {estado === "error" && (
        <p className="text-sm text-rose-300">
          No pudimos enviar el formulario en este momento. Puedes escribirnos
          directamente por WhatsApp.
        </p>
      )}
    </form>
  );
}
