"use client";

import { useState } from "react";

const SKIN_TYPES = [
  "Piel mixta",
  "Piel grasa / zona T",
  "Piel seca o deshidratada",
  "Piel sensible",
  "Piel normal",
  "No estoy segura aún",
];

const GOALS = [
  "Hidratación y luminosidad",
  "Maquillaje waterproof duradero",
  "Control de poros y brillo",
  "Manchas y líneas de expresión",
  "Cuidado capilar o corporal",
  "Rutina completa desde cero",
];

const WHATSAPP = "50672161394";

export default function StartProject() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const contact = String(fd.get("email") || "").trim();
    const province = String(fd.get("company") || "").trim();
    const skin = String(fd.get("type") || "").trim();
    const goal = String(fd.get("budget") || "").trim();
    const message = String(fd.get("message") || "").trim();

    const text = [
      `Hola Marsey, quiero asesoría para mi rutina SEYTÚ:`,
      `• Nombre: ${name}`,
      contact ? `• Contacto: ${contact}` : "",
      province ? `• Ubicación: ${province}` : "",
      skin ? `• Tipo de piel: ${skin}` : "",
      goal ? `• Objetivo: ${goal}` : "",
      `• Detalle: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  };

  return (
    <section className="editorial start" id="start">
      <div className="editorial-inner">
        <header className="editorial-head">
          <p className="editorial-label">Asesoría Directa</p>
          <h2 className="editorial-title">
            Cuéntanos qué <br />
            necesita tu piel
          </h2>
          <p className="editorial-lede">
            Unas pocas líneas bastan para recomendarte los productos exactos de
            SEYTÚ Costa Rica según tu clima, tono y presupuesto.
          </p>
        </header>

        <form className="brief" onSubmit={handleSubmit}>
          <div className="brief-grid">
            <label className="brief-field">
              <span className="brief-label">Nombre</span>
              <input
                className="brief-input"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Tu nombre"
                required
              />
            </label>

            <label className="brief-field">
              <span className="brief-label">WhatsApp o correo</span>
              <input
                className="brief-input"
                name="email"
                type="text"
                placeholder="8888-8888 o tu@correo.com"
                required
              />
            </label>

            <label className="brief-field">
              <span className="brief-label">Provincia / cantón</span>
              <input
                className="brief-input"
                name="company"
                type="text"
                placeholder="San José, Heredia, Alajuela..."
              />
            </label>

            <label className="brief-field">
              <span className="brief-label">Tipo de piel</span>
              <select
                className="brief-input brief-select"
                name="type"
                defaultValue=""
              >
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {SKIN_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <label className="brief-field">
              <span className="brief-label">Objetivo principal</span>
              <select
                className="brief-input brief-select"
                name="budget"
                defaultValue=""
              >
                <option value="" disabled>
                  Selecciona un objetivo
                </option>
                {GOALS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>

            <label className="brief-field brief-field-wide">
              <span className="brief-label">Sobre tu rutina actual</span>
              <textarea
                className="brief-input brief-textarea"
                name="message"
                rows={3}
                placeholder="Qué usas hoy, qué te gustaría mejorar o qué producto SEYTÚ te llamó la atención."
                required
              />
            </label>
          </div>

          <div className="brief-foot">
            <button className="brief-submit" type="submit">
              Enviar consulta por WhatsApp
            </button>

            <p className="brief-note" role="status">
              {submitted
                ? "Abrimos WhatsApp con tu consulta lista para enviar a Marsey."
                : "Respuesta directa y personalizada en Costa Rica."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
