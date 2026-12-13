import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import {
  PRODUCTOS,
  SITE_URL,
  buildWhatsAppUrl,
  formatCRC,
  getCategorySlugByName,
  getProductById,
  normalizeImagePath,
} from "@/lib/marsey-data";

export function generateStaticParams() {
  return PRODUCTOS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prod = getProductById(slug);
  if (!prod) return { title: "Producto no encontrado | Marsey Costa Rica" };

  const title = `${prod.nombre} SEYTÚ (${formatCRC(prod.precio_crc)}) | Marsey Costa Rica`;
  const description = `${prod.descripcion} Precio oficial en Costa Rica: ${formatCRC(prod.precio_crc)}. Asesoría y envíos con Marsey.`;
  const imgUrl = `${SITE_URL}${normalizeImagePath(prod.imagen)}`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/productos/${prod.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/productos/${prod.id}`,
      type: "website",
      images: [{ url: imgUrl, alt: prod.nombre }],
    },
  };
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prod = getProductById(slug);
  if (!prod) notFound();

  const catSlug = getCategorySlugByName(prod.categoria);
  const imgPath = normalizeImagePath(prod.imagen);
  const waHref = buildWhatsAppUrl(
    `Hola Marsey, me interesa pedir: *${prod.nombre}* (${formatCRC(prod.precio_crc)}). ¿Tienen disponibilidad para envío en Costa Rica?`,
  );

  const relacionados = PRODUCTOS.filter(
    (p) => p.categoria === prod.categoria && p.id !== prod.id,
  ).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: prod.nombre,
        sku: prod.id,
        description: prod.descripcion,
        image: `${SITE_URL}${imgPath}`,
        category: prod.categoria,
        brand: { "@type": "Brand", name: "SEYTÚ" },
        offers: {
          "@type": "Offer",
          priceCurrency: "CRC",
          price: prod.precio_crc,
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/productos/${prod.id}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: prod.categoria,
            item: `${SITE_URL}/categorias/${catSlug}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: prod.nombre,
            item: `${SITE_URL}/productos/${prod.id}`,
          },
        ],
      },
    ],
  };

  return (
    <MarseySubpageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-purple-200/70">
        <Link href="/" className="hover:text-white">
          Inicio
        </Link>
        <span>/</span>
        <Link href={`/categorias/${catSlug}`} className="hover:text-white">
          {prod.categoria}
        </Link>
        <span>/</span>
        <span className="text-white">{prod.nombre}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div className="overflow-hidden rounded-2xl border border-purple-200/15 bg-white/5 p-6">
          <img
            src={imgPath}
            alt={prod.nombre}
            className="mx-auto aspect-square w-full max-w-md rounded-xl object-contain bg-white/95 p-4"
          />
        </div>

        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/15 px-3 py-1 text-xs font-medium text-purple-200">
            <span>{prod.categoria}</span>
            {prod.badge ? <span>· {prod.badge}</span> : null}
          </div>

          <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
            {prod.nombre}
          </h1>

          <div className="text-3xl font-bold text-[#d4a437]">
            {formatCRC(prod.precio_crc)}
          </div>

          <p className="text-base leading-relaxed text-white/80">
            {prod.descripcion}
          </p>

          <ul className="space-y-2 rounded-xl border border-purple-200/15 bg-white/5 p-4 text-sm text-white/80">
            <li>• Marca oficial: SEYTÚ Cosmética (hipoalergénica, libre de parabenos).</li>
            {prod.zona ? <li>• Zona recomendada: {prod.zona}.</li> : null}
            <li>• Envíos a todo Costa Rica y retiro coordinado en CEDIS.</li>
          </ul>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#7b3fc4] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9354e0]"
            >
              Pedir por WhatsApp
            </a>
            <Link
              href={`/categorias/${catSlug}`}
              className="rounded-full border border-purple-200/25 px-6 py-3 text-sm font-medium text-purple-100 transition hover:bg-white/10"
            >
              Ver más de {prod.categoria}
            </Link>
          </div>
        </div>
      </div>

      {relacionados.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-semibold text-white">
            Combina tu rutina SEYTÚ
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relacionados.map((item) => (
              <Link
                key={item.id}
                href={`/productos/${item.id}`}
                className="group rounded-2xl border border-purple-200/15 bg-white/5 p-4 transition hover:border-purple-400/50"
              >
                <div className="mb-3 aspect-square overflow-hidden rounded-xl bg-white/95 p-3">
                  <img
                    src={normalizeImagePath(item.imagen)}
                    alt={item.nombre}
                    className="h-full w-full object-contain transition group-hover:scale-105"
                  />
                </div>
                <div className="text-sm font-semibold text-white">
                  {item.nombre}
                </div>
                <div className="mt-1 text-sm font-bold text-[#d4a437]">
                  {formatCRC(item.precio_crc)}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </MarseySubpageShell>
  );
}
