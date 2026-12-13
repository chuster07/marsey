import type { Metadata } from "next";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import { SITE_URL } from "@/lib/marsey-data";

export const metadata: Metadata = {
  title: "Garantías y Autenticidad SEYTÚ | Marsey Costa Rica",
  description:
    "Productos 100% originales SEYTÚ Cosmética sellados de fábrica, precios oficiales en colones y acompañamiento postventa en Costa Rica.",
  alternates: { canonical: `${SITE_URL}/garantias` },
};

export default function GarantiasPage() {
  return (
    <MarseySubpageShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
          Garantía y Autenticidad SEYTÚ
        </h1>
        <p className="text-base leading-relaxed text-white/80">
          Todos los cosméticos y líneas de cuidado facial distribuidos por{" "}
          <strong>Marsey Costa Rica</strong> provienen directamente de canales
          oficiales de <strong>SEYTÚ / OMNILIFE</strong>, sellados de fábrica y
          con respaldo de calidad.
        </p>
        <ul className="space-y-3 rounded-2xl border border-purple-200/15 bg-white/5 p-6 text-sm leading-relaxed text-white/80">
          <li>• Fórmulas hipoalergénicas, libres de parabenos y no probadas en animales.</li>
          <li>• Precios oficiales actualizados en colones costarricenses (₡).</li>
          <li>• Asesoría antes y después de tu compra para elegir tonos y rutinas.</li>
          <li>• Revisión inmediata en caso de cualquier daño durante el transporte.</li>
        </ul>
      </div>
    </MarseySubpageShell>
  );
}
