import type { Metadata } from "next";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import { SITE_URL, buildWhatsAppUrl } from "@/lib/marsey-data";

export const metadata: Metadata = {
  title: "Envíos a Todo Costa Rica | Marsey SEYTÚ",
  description:
    "Información de envíos de cosmética y maquillaje SEYTÚ en el GAM, zonas rurales y retiro coordinado en CEDIS de Costa Rica.",
  alternates: { canonical: `${SITE_URL}/envios` },
};

export default function EnviosPage() {
  return (
    <MarseySubpageShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
          Envíos a Todo Costa Rica
        </h1>
        <p className="text-base leading-relaxed text-white/80">
          En <strong>Marsey Costa Rica</strong> coordinamos el envío de tus
          productos oficiales SEYTÚ a las 7 provincias del país de forma rápida y
          segura.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#d4a437]/30 bg-white/5 p-5">
            <h2 className="text-lg font-semibold text-[#f0d27a]">
              Gran Área Metropolitana (GAM)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Entregas rápidas por mensajería o paquetería oficial en San José,
              Alajuela, Heredia y Cartago.
            </p>
          </div>
          <div className="rounded-2xl border border-[#d4a437]/30 bg-white/5 p-5">
            <h2 className="text-lg font-semibold text-[#f0d27a]">
              Todo el país y CEDIS
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Envíos a Guanacaste, Puntarenas, Limón, Zona Sur (Pérez Zeledón) y
              San Carlos, más opción de retiro en CEDIS oficiales.
            </p>
          </div>
        </div>

        <a
          href={buildWhatsAppUrl(
            "Hola Marsey, quiero consultar el tiempo y costo de envío a mi cantón.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-[#c99628] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e2b84c]"
        >
          Coordinar envío por WhatsApp
        </a>
      </div>
    </MarseySubpageShell>
  );
}
