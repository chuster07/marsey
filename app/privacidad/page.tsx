import type { Metadata } from "next";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/marsey-data";

export const metadata: Metadata = {
  title: "Política de Privacidad y Cookies | Marsey Costa Rica",
  description:
    "Política de privacidad, uso de cookies, Google Analytics y publicidad de Google AdSense en Marsey Costa Rica.",
  alternates: { canonical: `${SITE_URL}/privacidad` },
};

export default function PrivacidadPage() {
  return (
    <MarseySubpageShell>
      <div className="mx-auto max-w-3xl space-y-5">
        <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
          Política de Privacidad y Cookies
        </h1>
        <p className="text-sm text-purple-300">Última actualización: diciembre 2026</p>

        <p className="text-base leading-relaxed text-white/80">
          En <strong>Marsey Costa Rica</strong> respetamos tu privacidad. Este sitio
          recopila únicamente los datos que proporcionas voluntariamente al
          escribirnos por formulario o WhatsApp (nombre, teléfono o correo) con el
          fin exclusivo de brindarte asesoría y coordinar tus pedidos de productos
          SEYTÚ.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-purple-200">
          Analítica y Cookies de Terceros
        </h2>
        <p className="text-base leading-relaxed text-white/80">
          Utilizamos <strong>Google Analytics (GA4)</strong> y herramientas de
          medición de tráfico para comprender qué productos y guías resultan más
          útiles. Asimismo, cuando el sitio muestre anuncios mediante{" "}
          <strong>Google AdSense</strong>, Google y sus socios pueden utilizar
          cookies para mostrar anuncios relevantes según visitas previas. Puedes
          gestionar o desactivar la personalización de anuncios en{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-300 underline"
          >
            adssettings.google.com
          </a>
          .
        </p>

        <h2 className="pt-2 text-xl font-semibold text-purple-200">
          Derechos y Contacto
        </h2>
        <p className="text-base leading-relaxed text-white/80">
          Para solicitar actualización o eliminación de tus datos de contacto,
          escríbenos a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-purple-300 underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    </MarseySubpageShell>
  );
}
