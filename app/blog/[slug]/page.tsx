import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import {
  BLOG_POSTS,
  SITE_URL,
  buildWhatsAppUrl,
  formatCRC,
  getBlogPostBySlug,
  getProductById,
  normalizeImagePath,
} from "@/lib/marsey-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Artículo no encontrado | Marsey" };

  return {
    title: `${post.titulo} | Marsey Costa Rica`,
    description: post.resumen,
    keywords: post.keywords,
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const recomendados = post.productosRecomendados
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.titulo,
    description: post.resumen,
    datePublished: post.fecha,
    author: { "@type": "Organization", name: "Marsey Costa Rica" },
    publisher: { "@type": "Organization", name: "Marsey Costa Rica" },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <MarseySubpageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="mb-6 flex items-center gap-2 text-xs text-purple-200/70">
        <Link href="/" className="hover:text-white">
          Inicio
        </Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-white">
          Blog
        </Link>
        <span>/</span>
        <span className="text-white">{post.categoria}</span>
      </nav>

      <article className="mx-auto max-w-3xl">
        <div className="text-xs font-semibold uppercase tracking-widest text-purple-300">
          {post.categoria} · {post.fecha} · {post.lecturaMin} min
        </div>
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-4xl">
          {post.titulo}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-white/80">
          {post.resumen}
        </p>

        <div className="mt-8 space-y-8 border-t border-white/10 pt-8">
          {post.contenido.map((bloque) => (
            <div key={bloque.subtitulo}>
              <h2 className="text-xl font-semibold text-purple-200">
                {bloque.subtitulo}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-white/80">
                {bloque.parrafo}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-purple-400/30 bg-purple-500/10 p-6">
          <h2 className="text-lg font-semibold text-white">
            ¿Quieres recomendación personalizada para tu piel?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Escríbenos por WhatsApp y te ayudamos a armar tu rutina SEYTÚ ideal con
            envío a todo Costa Rica.
          </p>
          <a
            href={buildWhatsAppUrl(
              `Hola Marsey, leí la guía "${post.titulo}" y quiero asesoría para mi rutina SEYTÚ.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-full bg-[#7b3fc4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9354e0]"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </article>

      {recomendados.length > 0 && (
        <div className="mx-auto mt-14 max-w-4xl">
          <h2 className="mb-6 text-2xl font-semibold text-white">
            Productos SEYTÚ mencionados en esta guía
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {recomendados.map((prod) => (
              <Link
                key={prod.id}
                href={`/productos/${prod.id}`}
                className="rounded-2xl border border-purple-200/15 bg-white/5 p-4 transition hover:border-purple-400/50"
              >
                <div className="mb-3 aspect-square overflow-hidden rounded-xl bg-white/95 p-3">
                  <img
                    src={normalizeImagePath(prod.imagen)}
                    alt={prod.nombre}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="text-sm font-semibold text-white">
                  {prod.nombre}
                </div>
                <div className="mt-1 text-sm font-bold text-[#d4a437]">
                  {formatCRC(prod.precio_crc)}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </MarseySubpageShell>
  );
}
