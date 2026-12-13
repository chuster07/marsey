"use client";

import { useMemo, useState } from "react";
import catalogoData from "@/data/marsey-catalogo.json";

type Producto = {
  id: string;
  nombre: string;
  categoria: string;
  zona?: string;
  presentacion?: string;
  precio_crc: number;
  descripcion: string;
  imagen: string;
  badge?: string;
};

const PRODUCTOS = catalogoData.productos as Producto[];
const WHATSAPP = catalogoData.meta.whatsapp || "50672161394";

const CATEGORIAS = [
  "Todos",
  "Cuidado Facial",
  "Maquillaje",
  "Capilar",
  "Corporal",
  "System",
  "Kits",
];

function formatCRC(amount: number) {
  return `₡${amount.toLocaleString("es-CR")}`;
}

export default function CatalogoMarsey() {
  const [categoria, setCategoria] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [mostrarTodos, setMostrarTodos] = useState(false);
  const [bolsa, setBolsa] = useState<Record<string, number>>({});

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return PRODUCTOS.filter((p) => {
      const okCat = categoria === "Todos" || p.categoria === categoria;
      const okQuery =
        !q ||
        p.nombre.toLowerCase().includes(q) ||
        p.categoria.toLowerCase().includes(q) ||
        (p.descripcion && p.descripcion.toLowerCase().includes(q));
      return okCat && okQuery;
    });
  }, [categoria, busqueda]);

  const visibles = mostrarTodos ? filtrados : filtrados.slice(0, 12);

  const toggleItem = (id: string, delta: number) => {
    setBolsa((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      const copy = { ...prev };
      if (nextQty <= 0) delete copy[id];
      else copy[id] = nextQty;
      return copy;
    });
  };

  const resumenBolsa = useMemo(() => {
    const items = Object.entries(bolsa)
      .map(([id, qty]) => {
        const prod = PRODUCTOS.find((p) => p.id === id);
        return prod ? { prod, qty } : null;
      })
      .filter(Boolean) as { prod: Producto; qty: number }[];
    const total = items.reduce((s, i) => s + i.prod.precio_crc * i.qty, 0);
    const count = items.reduce((s, i) => s + i.qty, 0);
    return { items, total, count };
  }, [bolsa]);

  const abrirWhatsAppPedido = (productoUnico?: Producto) => {
    let mensaje = "";
    if (productoUnico) {
      mensaje = `Hola Marsey, me interesa pedir: *${productoUnico.nombre}* (${formatCRC(productoUnico.precio_crc)}). ¿Tienen disponibilidad para envío en Costa Rica?`;
    } else {
      const lineas = resumenBolsa.items.map(
        ({ prod, qty }) =>
          `• ${qty}x ${prod.nombre} (${formatCRC(prod.precio_crc * qty)})`,
      );
      mensaje = `Hola Marsey, quiero coordinar mi rutina SEYTÚ:\n\n${lineas.join("\n")}\n\nTotal estimado: *${formatCRC(resumenBolsa.total)}*`;
    }
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="editorial catalogo" id="catalogo">
      <div className="editorial-inner">
        <header className="editorial-head">
          <p className="editorial-label">Catálogo Oficial · SEYTÚ Costa Rica</p>
          <h2 className="editorial-title">
            {PRODUCTOS.length} fórmulas botánicas, <br />
            entrega directa
          </h2>
          <p className="editorial-lede">
            Explora el catálogo oficial hipoalergénico, libre de parabenos y
            crueldad animal. Arma tu rutina y coordina tu pedido directo por
            WhatsApp con asesoría real.
          </p>
        </header>

        <div className="catalogo-toolbar">
          <div className="catalogo-tabs" role="tablist" aria-label="Categorías">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categoria === cat}
                className={`catalogo-tab${categoria === cat ? " is-active" : ""}`}
                onClick={() => {
                  setCategoria(cat);
                  setMostrarTodos(false);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <label className="catalogo-search">
            <span className="sr-only">Buscar producto</span>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar suero, primer, maquillaje..."
              className="brief-input catalogo-search-input"
            />
          </label>
        </div>

        <ol className="catalogo-list">
          {visibles.map((prod) => {
            const imgSrc = prod.imagen.startsWith("/")
              ? prod.imagen
              : `/${prod.imagen}`;
            const qty = bolsa[prod.id] || 0;
            return (
              <li className="catalogo-row" key={prod.id}>
                <div className="catalogo-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgSrc}
                    alt={prod.nombre}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="catalogo-info">
                  <div className="catalogo-meta">
                    <span className="catalogo-cat">{prod.categoria}</span>
                    {prod.badge && (
                      <span className="catalogo-badge">{prod.badge}</span>
                    )}
                  </div>
                  <h3 className="catalogo-name">
                    <a
                      href={`/productos/${prod.id}`}
                      className="hover:underline"
                    >
                      {prod.nombre}
                    </a>
                  </h3>
                  <p className="catalogo-desc">{prod.descripcion}</p>
                </div>

                <div className="catalogo-actions">
                  <span className="catalogo-price">
                    {formatCRC(prod.precio_crc)}
                  </span>
                  <div className="catalogo-btns">
                    {qty > 0 ? (
                      <div className="catalogo-qty">
                        <button
                          type="button"
                          onClick={() => toggleItem(prod.id, -1)}
                          aria-label={`Quitar ${prod.nombre}`}
                        >
                          −
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          onClick={() => toggleItem(prod.id, 1)}
                          aria-label={`Agregar otro ${prod.nombre}`}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="editorial-button editorial-button-quiet catalogo-btn"
                        onClick={() => toggleItem(prod.id, 1)}
                      >
                        Agregar a rutina
                      </button>
                    )}

                    <button
                      type="button"
                      className="editorial-button catalogo-btn"
                      onClick={() => abrirWhatsAppPedido(prod)}
                    >
                      Pedir ahora
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {filtrados.length > 12 && (
          <div className="catalogo-more">
            <button
              type="button"
              className="editorial-button editorial-button-quiet"
              onClick={() => setMostrarTodos((v) => !v)}
            >
              {mostrarTodos
                ? "Mostrar menos productos"
                : `Ver los ${filtrados.length} productos`}
            </button>
          </div>
        )}

        {resumenBolsa.count > 0 && (
          <div className="catalogo-bar" role="region" aria-label="Tu rutina">
            <div>
              <p className="catalogo-bar-label">
                Tu rutina Marsey ({resumenBolsa.count}{" "}
                {resumenBolsa.count === 1 ? "producto" : "productos"})
              </p>
              <p className="catalogo-bar-total">
                {formatCRC(resumenBolsa.total)}
              </p>
            </div>
            <button
              type="button"
              className="editorial-button"
              onClick={() => abrirWhatsAppPedido()}
            >
              Enviar rutina por WhatsApp
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
