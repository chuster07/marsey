import type { Metadata } from "next";
import Link from "next/link";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import { BLOG_POSTS, SITE_URL } from "@/lib/marsey-data";

export const metadata: Metadata = {
  title: "Blog de Maquillaje y Cuidado Facial SEYTÚ | Marsey Costa Rica",
  description:
    "Guías prácticas de maquillaje waterproof, rutinas de cuidado facial botánico y consejos de belleza SEYTÚ para el clima de Costa Rica.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default function BlogHubPage() {
  return (
    <MarseySubpageShell>
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">
          Revista Editorial · Marsey Costa Rica
        </p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight text-white md:text-4xl">
          Guías de Maquillaje y Cuidado Facial SEYTÚ
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/75">
          Artículos prácticos pensados para el clima y tipo de piel en Costa Rica:
          preparación, tonos, ingredientes botánicos y rutinas paso a paso.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-purple-200/15 bg-white/5 p-6 transition hover:border-purple-400/40"
          >
            <div>
              <div className="flex items-center gap-3 text-xs text-purple-300">
                <span>{post.categoria}</span>
                <span>·</span>
                <span>{post.lecturaMin} min de lectura</span>
                <span>·</span>
                <span>{post.fecha}</span>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-3 block text-xl font-semibold leading-snug text-white hover:text-purple-200"
              >
                {post.titulo}
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {post.resumen}
              </p>
            </div>
            <div className="mt-6">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center text-sm font-semibold text-purple-300 hover:text-white"
              >
                Leer guía completa →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </MarseySubpageShell>
  );
}
