import type { Metadata } from "next";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import { SITE_URL } from "@/lib/marsey-data";

export const metadata: Metadata = {
  title: "Aviso Sanitario y Cosmético | Marsey Costa Rica",
  description:
    "Información regulatoria y uso cosmético responsable de los productos SEYTÚ distribuidos por Marsey en Costa Rica.",
  alternates: { canonical: `${SITE_URL}/aviso-sanitario` },
};

export default function AvisoSanitarioPage() {
  return (
    <MarseySubpageShell>
      <div className="mx-auto max-w-3xl space-y-5">
        <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
          Aviso Sanitario y Uso Cosmético
        </h1>
        <p className="text-base leading-relaxed text-white/80">
          <strong>Marsey Costa Rica</strong> opera como Distribuidor Mercantil
          Independiente autorizado de la línea cosmética SEYTÚ. Este sitio es un
          portal independiente y no sustituye el sitio corporativo oficial de
          OMNILIFE.
        </p>
        <p className="text-base leading-relaxed text-white/80">
          Todos los productos de maquillaje, cuidado facial, capilar y corporal
          publicados en este catálogo son de uso cosmético externo. No están
          destinados a diagnosticar, tratar, curar ni prevenir enfermedades
          dermatológicas o médicas. Ante irritación o condiciones específicas de
          la piel, suspende el uso y consulta a un especialista en dermatología.
        </p>
      </div>
    </MarseySubpageShell>
  );
}
