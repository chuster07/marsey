"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PRODUCTOS,
  buildWhatsAppUrl,
  formatCRC,
  normalizeImagePath,
} from "@/lib/marsey-data";

type MenuGroup = {
  key: string;
  label: string;
  href: string;
  tagline: string;
  categories: string[];
};

const MENU_GROUPS: MenuGroup[] = [
  {
    key: "maquillaje",
    label: "Maquillaje",
    href: "/categorias/maquillaje",
    tagline: "Bases waterproof UP+, polvos 2 en 1 y labiales mate",
    categories: ["Maquillaje"],
  },
  {
    key: "facial",
    label: "Cuidado Facial",
    href: "/categorias/cuidado-facial",
    tagline: "Limpieza, sueros con ácido hialurónico y cremas botánicas",
    categories: ["Cuidado Facial"],
  },
  {
    key: "capilar",
    label: "Capilar & Corporal",
    href: "/categorias/capilar",
    tagline: "Fórmulas sin parabenos para cabello, cuerpo y protección solar",
    categories: ["Capilar", "Corporal"],
  },
  {
    key: "kits",
    label: "Kits & System",
    href: "/categorias/kits",
    tagline: "Rutinas completas y tratamientos antiedad de alta gama",
    categories: ["Kits", "System"],
  },
];

export default function MarseyMegaNav() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeGroup = MENU_GROUPS.find((g) => g.key === activeKey) || null;
  const activeProducts = activeGroup
    ? PRODUCTOS.filter((p) => activeGroup.categories.includes(p.categoria)).slice(
        0,
        4,
      )
    : [];

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-[#d4a437]/25 bg-[#090909]/92 font-sans text-white backdrop-blur-md"
      onMouseLeave={() => setActiveKey(null)}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-[0.18em] uppercase"
          onClick={() => setActiveKey(null)}
        >
          <span className="text-metallic-gold">MARSEY</span>
          <span className="hidden text-[10px] font-medium tracking-[0.22em] text-[#e8d5a3]/75 sm:inline">
            SEYTÚ CR
          </span>
        </Link>

        {/* Navegación Desktop con Mega-Menú desplegable */}
        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.12em] lg:flex">
          {MENU_GROUPS.map((group) => (
            <div
              key={group.key}
              onMouseEnter={() => setActiveKey(group.key)}
              className="relative py-5"
            >
              <Link
                href={group.href}
                onClick={() => setActiveKey(null)}
                className={`transition ${
                  activeKey === group.key
                    ? "text-[#ffe89e]"
                    : "text-white/85 hover:text-[#ffe89e]"
                }`}
              >
                {group.label} ▾
              </Link>
            </div>
          ))}
          <Link
            href="/blog"
            onMouseEnter={() => setActiveKey(null)}
            className="text-white/85 transition hover:text-[#ffe89e]"
          >
            Blog
          </Link>
          <Link
            href="/envios"
            onMouseEnter={() => setActiveKey(null)}
            className="text-white/85 transition hover:text-[#ffe89e]"
          >
            Envíos
          </Link>
          <Link
            href="/contacto"
            onMouseEnter={() => setActiveKey(null)}
            className="text-white/85 transition hover:text-[#ffe89e]"
          >
            Contacto
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppUrl(
              "Hola Marsey, quiero asesoría personalizada sobre productos SEYTÚ.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#f0d27a]/60 bg-gradient-to-r from-[#b8841c] via-[#e6c36a] to-[#c99628] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#090909] shadow-[0_0_18px_rgba(240,210,122,0.35)] transition hover:brightness-110"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg border border-[#d4a437]/40 px-2.5 py-1.5 text-xs text-[#f0d27a] lg:hidden"
            aria-label="Abrir menú"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Panel Mega-Menú Desplegable estilo Boutique de Lujo */}
      {activeGroup && (
        <div className="hidden border-t border-[#d4a437]/25 bg-[#0c0b09]/98 shadow-2xl lg:block">
          <div className="mx-auto max-w-7xl px-6 py-6">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4a437]">
                  Colección Oficial SEYTÚ
                </div>
                <div className="mt-1 text-lg font-semibold text-white">
                  {activeGroup.label} —{" "}
                  <span className="text-sm font-normal text-white/70">
                    {activeGroup.tagline}
                  </span>
                </div>
              </div>
              <Link
                href={activeGroup.href}
                onClick={() => setActiveKey(null)}
                className="rounded-full border border-[#d4a437]/50 px-4 py-1.5 text-xs font-semibold text-[#ffe89e] transition hover:bg-[#d4a437]/15"
              >
                Ver todo en {activeGroup.label} →
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {activeProducts.map((prod) => (
                <Link
                  key={prod.id}
                  href={`/productos/${prod.id}`}
                  onClick={() => setActiveKey(null)}
                  className="group flex flex-col justify-between rounded-xl border border-[#d4a437]/20 bg-[#141310] p-3 transition hover:border-[#f0d27a]/65 hover:shadow-[0_0_24px_rgba(212,164,55,0.22)]"
                >
                  <div>
                    <div className="mb-2.5 aspect-[4/3] overflow-hidden rounded-lg bg-white/95 p-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={normalizeImagePath(prod.imagen)}
                        alt={prod.nombre}
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="text-xs font-semibold text-white group-hover:text-[#ffe89e]">
                      {prod.nombre}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-white/65">
                      {prod.descripcion}
                    </p>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2">
                    <span className="text-xs font-bold text-[#f0d27a]">
                      {formatCRC(prod.precio_crc)}
                    </span>
                    <span className="text-[11px] text-[#e8d5a3] group-hover:underline">
                      Ver ficha →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Menú móvil */}
      {mobileOpen && (
        <div className="border-t border-[#d4a437]/20 bg-[#0c0b09] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {MENU_GROUPS.map((g) => (
              <Link
                key={g.key}
                href={g.href}
                onClick={() => setMobileOpen(false)}
                className="text-white/90 hover:text-[#ffe89e]"
              >
                {g.label}
              </Link>
            ))}
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="text-white/90 hover:text-[#ffe89e]"
            >
              Blog SEO
            </Link>
            <Link
              href="/envios"
              onClick={() => setMobileOpen(false)}
              className="text-white/90 hover:text-[#ffe89e]"
            >
              Envíos
            </Link>
            <Link
              href="/contacto"
              onClick={() => setMobileOpen(false)}
              className="text-white/90 hover:text-[#ffe89e]"
            >
              Contacto
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
