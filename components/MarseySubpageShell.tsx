import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/marsey-data";

export default function MarseySubpageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const waHref = buildWhatsAppUrl(
    "Hola Marsey, me gustaría asesoría sobre productos SEYTÚ en Costa Rica.",
  );

  return (
    <div className="min-h-screen bg-[#0c0912] text-white font-sans">
      <header className="sticky top-0 z-40 border-b border-purple-200/15 bg-[#0c0912]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link
            href="/"
            className="text-xl font-semibold tracking-wide text-white hover:text-purple-200"
          >
            MARSEY <span className="text-xs font-normal text-purple-300">SEYTÚ CR</span>
          </Link>

          <nav className="flex flex-wrap items-center gap-5 text-sm text-white/80">
            <Link href="/#catalogo" className="hover:text-white">
              Catálogo (82)
            </Link>
            <Link href="/categorias/maquillaje" className="hover:text-white">
              Maquillaje
            </Link>
            <Link href="/categorias/cuidado-facial" className="hover:text-white">
              Cuidado Facial
            </Link>
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
            <Link href="/envios" className="hover:text-white">
              Envíos
            </Link>
            <Link href="/contacto" className="hover:text-white">
              Contacto
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#7b3fc4] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9354e0]"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">{children}</main>

      <footer className="mt-16 border-t border-purple-200/15 bg-[#08060d] py-10 text-sm text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-semibold text-white">
              Marsey Costa Rica · Cosmética Botánica SEYTÚ
            </div>
            <div className="mt-1 text-xs text-white/50">
              Distribuidor Mercantil Independiente · Envíos a todo Costa Rica
            </div>
          </div>
          <div className="flex flex-wrap gap-5 text-xs">
            <Link href="/envios" className="hover:text-white">
              Envíos
            </Link>
            <Link href="/garantias" className="hover:text-white">
              Garantías
            </Link>
            <Link href="/contacto" className="hover:text-white">
              Contacto
            </Link>
            <Link href="/aviso-sanitario" className="hover:text-white">
              Aviso Sanitario
            </Link>
            <Link href="/blog" className="hover:text-white">
              Blog SEO
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
