"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PLANE_BG = "#e8dff7";
const FOOTER_BG = "#0c0912";

export default function GlobalFooter() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pageBg =
      typeof document !== "undefined"
        ? document.getElementById("page-bg")
        : null;

    if (!section) return;

    const stConfig = {
      trigger: section,
      start: "top 80%",
      end: "top 20%",
      scrub: true,
    };

    const ctx = gsap.context(() => {
      if (pageBg) {
        gsap.fromTo(
          pageBg,
          { backgroundColor: PLANE_BG },
          {
            backgroundColor: FOOTER_BG,
            ease: "none",
            scrollTrigger: { ...stConfig },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="global"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0c0912] text-white"
    >
      {/* vignette + soft orchid gradients */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 [background:radial-gradient(55%_60%_at_50%_30%,rgba(155,93,229,0.22)_0%,rgba(12,9,18,0)_58%),radial-gradient(70%_70%_at_50%_80%,rgba(12,9,18,0)_0%,rgba(12,9,18,0.94)_72%)]" />
        <div className="absolute inset-0 opacity-60 [background:radial-gradient(70%_40%_at_50%_45%,rgba(212,164,55,0.10)_0%,rgba(12,9,18,0)_60%)]" />
      </div>

      {/* huge background word */}
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-[600] tracking-tight text-purple-200/10 blur-[0.2px] [font-size:clamp(140px,26vw,420px)] max-md:top-1/2 max-md:-translate-y-[calc(50%-10px)] md:top-14 md:-translate-y-[160px]">
        Marsey
      </div>

      {/* Blur halo orquídea */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <div className="mx-auto aspect-square w-[min(94vh,1020px)] translate-y-[-280px] rounded-full bg-purple-500/15 blur-3xl" />
      </div>

      {/* Galería circular de varios rostros de modelos SEYTÚ (reemplaza el globo terráqueo) */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[11] flex -translate-x-1/2 -translate-y-1/2 translate-y-[-140px] items-center justify-center gap-4 sm:gap-7">
        <div className="hidden aspect-square w-[min(22vw,190px)] overflow-hidden rounded-full border border-purple-300/40 shadow-[0_0_50px_rgba(155,93,229,0.35)] sm:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/models/model-seytu-1.webp"
            alt="Modelo SEYTÚ Tónico Hidratante"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="relative aspect-square w-[min(52vw,310px)] overflow-hidden rounded-full border-2 border-[#d4a437]/65 shadow-[0_0_90px_rgba(155,93,229,0.5)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/editorial/retrato-primer-2.webp"
            alt="Rostro editorial Marsey SEYTÚ"
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-[#0c0912]/65 via-transparent to-purple-500/15" />
        </div>
        <div className="hidden aspect-square w-[min(22vw,190px)] overflow-hidden rounded-full border border-purple-300/40 shadow-[0_0_50px_rgba(155,93,229,0.35)] sm:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/models/model-seytu-4.webp"
            alt="Modelo SEYTÚ OmniPlus Gel"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      {/* Foreground content */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1400px] flex-col px-8">
        <div className="pointer-events-auto border-b border-purple-200/10 pb-6 pt-6">
          <div className="flex flex-col gap-4 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
            <div>©2026 MARSEY COSTA RICA. COSMÉTICA BOTÁNICA SEYTÚ.</div>
            <div className="flex flex-wrap gap-6">
              <a className="hover:text-white" href="#catalogo">
                CATÁLOGO 82
              </a>
              <a className="hover:text-white" href="#services">
                ESPECIALIDAD
              </a>
              <a
                className="hover:text-white"
                href="https://wa.me/50672161394"
                target="_blank"
                rel="noopener noreferrer"
              >
                WHATSAPP
              </a>
            </div>
          </div>
        </div>

        <div className="pointer-events-auto flex items-start justify-between gap-10 pt-4">
          <nav className="flex flex-wrap gap-6 text-sm text-white/80">
            <a className="hover:text-white" href="#catalogo">
              Catálogo
            </a>
            <a className="hover:text-white" href="/categorias/maquillaje">
              Maquillaje
            </a>
            <a className="hover:text-white" href="/blog">
              Blog
            </a>
            <a className="hover:text-white" href="/envios">
              Envíos
            </a>
            <a className="hover:text-white" href="/garantias">
              Garantías
            </a>
            <a className="hover:text-white" href="/nosotros">
              Nosotros
            </a>
            <a className="hover:text-white" href="/contacto">
              Contacto
            </a>
            <a className="hover:text-white" href="/privacidad">
              Privacidad
            </a>
            <a className="hover:text-white" href="/aviso-sanitario">
              Aviso Sanitario
            </a>
          </nav>
          <div className="text-right text-sm text-white/80">
            <div className="font-medium text-white">Marsey</div>
            <div className="mt-1 text-purple-200/80">
              Cosmética Botánica SEYTÚ
            </div>
            <a className="hover:text-white" href="#start">
              Solicitar asesoría
            </a>
          </div>
        </div>

        <div className="pointer-events-auto grid min-h-[calc(100svh-280px)] flex-1 grid-cols-[1fr_1.6fr_1fr] items-end gap-10 pb-10 pt-10">
          <div>
            <h3 className="max-w-[18ch] text-[clamp(30px,2.4vw,44px)] font-semibold leading-[0.95] tracking-tight">
              Belleza botánica <br />
              con envíos a todo <br />
              Costa Rica
            </h3>
          </div>
          <div className="pointer-events-none flex items-center justify-center" />
          <div className="mt-10 text-sm text-white/80 lg:mt-0 lg:text-right">
            <div className="font-medium text-[#d4a437]">PEDIDOS Y ASESORÍA</div>
            <div className="mt-3 space-y-1">
              <div>WhatsApp +506 7216-1394</div>
              <div>San José · GAM · Todo Costa Rica</div>
            </div>
            <div className="mt-7 flex items-center gap-3 lg:justify-end">
              <span className="h-px w-10 bg-purple-300/40" />
              <span className="text-purple-200/70">—</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-black/40 lg:hidden" />
    </section>
  );
}
