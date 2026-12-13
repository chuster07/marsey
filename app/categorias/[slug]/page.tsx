import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import {
  CATEGORIAS_MARSEY,
  SITE_URL,
  buildWhatsAppUrl,
  formatCRC,
  getCategoryBySlug,
  getProductsByCategory,
  normalizeImagePath,
} from "@/lib/marsey-data";

export function generateStaticParams() {
  return CATEGORIAS_MARSEY.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "Categoría no encontrada | Marsey" };

  return {
    title: `${cat.tituloSeo} | Marsey`,
    description: cat.descripcion,
    alternates: { canonical: `${SITE_URL}/categorias/${cat.slug}` },
  };
}

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  const productos = getProductsByCategory(cat.nombre);

  return (
    <MarseySubpageShell>
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIAS_MARSEY.map((c) => (
          <Link
            key={c.slug}
            href={`/categorias/${c.slug}`}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              c.slug === cat.slug
                ? "bg-[#7b3fc4] text-white"
                : "border border-purple-200/20 text-purple-100 hover:bg-white/10"
            }`}
          >
            {c.nombre}
          </Link>
        ))}
      </div>

      <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
        {cat.tituloSeo}
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/75">
        {cat.descripcion}
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {productos.map((prod) => (
          <article
            key={prod.id}
            className="flex flex-col justify-between rounded-2xl border border-purple-200/15 bg-white/5 p-5"
          >
            <div>
              <Link
                href={`/productos/${prod.id}`}
                className="block aspect-square overflow-hidden rounded-xl bg-white/95 p-4"
              >
                <img
                  src={normalizeImagePath(prod.imagen)}
                  alt={prod.nombre}
                  className="h-full w-full object-contain transition hover:scale-105"
                />
              </Link>
              <Link
                href={`/productos/${prod.id}`}
                className="mt-4 block text-lg font-semibold text-white hover:text-purple-200"
              >
                {prod.nombre}
              </Link>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/70">
                {prod.descripcion}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-lg font-bold text-[#d4a437]">
                {formatCRC(prod.precio_crc)}
              </span>
              <div className="flex gap-2">
                <Link
                  href={`/productos/${prod.id}`}
                  className="rounded-full border border-purple-200/25 px-3 py-1.5 text-xs text-purple-100 hover:bg-white/10"
                >
                  Ver ficha
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hola Marsey, quiero pedir ${prod.nombre} (${formatCRC(prod.precio_crc)}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#7b3fc4] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#9354e0]"
                >
                  Pedir
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </MarseySubpageShell>
  );
}
