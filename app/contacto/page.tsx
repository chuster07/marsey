import type { Metadata } from "next";
import MarseySubpageShell from "@/components/MarseySubpageShell";
import ContactoForm from "@/components/ContactoForm";
import { CONTACT_EMAIL, SITE_URL, buildWhatsAppUrl } from "@/lib/marsey-data";

export const metadata: Metadata = {
  title: "Contacto y Asesoría SEYTÚ | Marsey Costa Rica",
  description:
    "Contáctanos por WhatsApp o formulario para asesoría personalizada en maquillaje y cuidado facial SEYTÚ en Costa Rica.",
  alternates: { canonical: `${SITE_URL}/contacto` },
};

export default function ContactoPage() {
  return (
    <MarseySubpageShell>
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
            Contacto y Asesoría Directa
          </h1>
          <p className="mt-3 text-base leading-relaxed text-white/80">
            ¿Dudas sobre tonos de maquillaje UP+, rutinas faciales o envíos a tu
            cantón? Escríbenos y te respondemos en minutos.
          </p>
        </div>

        <ContactoForm />

        <div className="grid gap-4 sm:grid-cols-2 text-sm text-white/80">
          <div className="rounded-2xl border border-purple-200/15 bg-white/5 p-5">
            <div className="font-semibold text-purple-200">WhatsApp Directo</div>
            <a
              href={buildWhatsAppUrl("Hola Marsey, necesito asesoría SEYTÚ.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-white underline"
            >
              +506 7216-1394
            </a>
          </div>
          <div className="rounded-2xl border border-purple-200/15 bg-white/5 p-5">
            <div className="font-semibold text-purple-200">Correo</div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block text-white underline">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </MarseySubpageShell>
  );
}
