import Link from "next/link";

export default function MarseySubpageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#090909] pt-20 text-white font-sans">
      <main className="mx-auto max-w-6xl px-5 py-8">{children}</main>

      <footer className="mt-16 border-t border-[#d4a437]/30 bg-[#050505] py-10 text-sm text-white/70">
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
