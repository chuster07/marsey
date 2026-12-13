import type { Metadata } from "next";
import Link from "next/link";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import { SITE_URL, buildWhatsAppUrl } from "@/lib/marsey-data";

export const metadata: Metadata = {
  title: "Sobre Nosotros | Marsey Costa Rica — Cosmética SEYTÚ",
  description:
    "Conoce a Marsey Costa Rica: asesoría personalizada en maquillaje waterproof y cuidado facial botánico SEYTÚ con envíos a todo el país.",
  alternates: { canonical: `${SITE_URL}/nosotros` },
};

export default function NosotrosPage() {
  return (
    <MarseySubpageShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
          Sobre Marsey Costa Rica
        </h1>
        <p className="text-base leading-relaxed text-white/80">
          <strong>Marsey</strong> nace como un espacio especializado en{" "}
          <strong>maquillaje y cosmética botánica SEYTÚ</strong> en Costa Rica.
          Nuestro enfoque es ayudarte a elegir tonos reales, rutinas efectivas para
          el clima tropical y productos hipoalergénicos libres de parabenos.
        </p>
        <p className="text-base leading-relaxed text-white/80">
          Operamos como Distribuidor Mercantil Independiente con atención directa
          por WhatsApp, catálogo actualizado de 82 productos con precios oficiales
          en colones (₡) y envíos coordinados a las siete provincias.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/#catalogo"
            className="rounded-full bg-[#7b3fc4] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9354e0]"
          >
            Explorar catálogo de 82 productos
          </Link>
          <a
            href={buildWhatsAppUrl("Hola Marsey, quiero conocer más sobre sus rutinas SEYTÚ.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-purple-200/25 px-6 py-3 text-sm text-purple-100 hover:bg-white/10"
          >
            Hablar por WhatsApp
          </a>
        </div>
      </div>
    </MarseySubpageShell>
  );
}
