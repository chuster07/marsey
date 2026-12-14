"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PlaneOutro() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const leftTextRef = useRef<HTMLDivElement | null>(null);
  const rightTextRef = useRef<HTMLDivElement | null>(null);
  const bgFadeRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !showcaseRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(showcaseRef.current, { yPercent: 32, scale: 0.9, opacity: 0.85 });

      if (leftTextRef.current)
        gsap.set(leftTextRef.current, { y: 80, opacity: 0 });
      if (rightTextRef.current)
        gsap.set(rightTextRef.current, { y: 80, opacity: 0 });

      const toShowcaseY = gsap.quickTo(showcaseRef.current, "yPercent", {
        duration: 0.7,
        ease: "power3.out",
        overwrite: true,
      });

      const toShowcaseScale = gsap.quickTo(showcaseRef.current, "scale", {
        duration: 0.7,
        ease: "power3.out",
        overwrite: true,
      });

      const toLeftY = leftTextRef.current
        ? gsap.quickTo(leftTextRef.current, "y", {
            duration: 0.6,
            ease: "power3.out",
            overwrite: true,
          })
        : null;

      const toLeftOpacity = leftTextRef.current
        ? gsap.quickTo(leftTextRef.current, "opacity", {
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          })
        : null;

      const toRightY = rightTextRef.current
        ? gsap.quickTo(rightTextRef.current, "y", {
            duration: 0.6,
            ease: "power3.out",
            overwrite: true,
          })
        : null;

      const toRightOpacity = rightTextRef.current
        ? gsap.quickTo(rightTextRef.current, "opacity", {
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          })
        : null;

      const toBg = bgFadeRef.current
        ? gsap.quickTo(bgFadeRef.current, "opacity", {
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
          })
        : null;

      const st = ScrollTrigger.create({
        trigger: sectionRef.current!,
        start: "top top",
        end: "+=140%",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;

          toShowcaseY(gsap.utils.interpolate(32, -16, p));
          toShowcaseScale(gsap.utils.interpolate(0.9, 1.06, p));

          const leftP = gsap.utils.clamp(0, 1, (p - 0.08) / 0.22);
          if (toLeftY) toLeftY(gsap.utils.interpolate(80, 0, leftP));
          if (toLeftOpacity) toLeftOpacity(leftP);

          const rightP = gsap.utils.clamp(0, 1, (p - 0.14) / 0.22);
          if (toRightY) toRightY(gsap.utils.interpolate(80, 0, rightP));
          if (toRightOpacity) toRightOpacity(rightP);

          const bgP = gsap.utils.clamp(0, 1, (p - 0.72) / 0.28);
          if (toBg) toBg(bgP);

          const textP = gsap.utils.clamp(0, 1, (p - 0.78) / 0.22);
          const rr = Math.round(23 + (255 - 23) * textP);
          const gg = Math.round(17 + (255 - 17) * textP);
          const bb = Math.round(35 + (255 - 35) * textP);

          document.documentElement.style.setProperty(
            "--plane-text-color",
            `rgb(${rr},${gg},${bb})`,
          );
        },
      });

      return () => st.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="plane-section relative z-10"
      style={{ boxShadow: "0 160px 140px -80px rgba(12,9,18,0.95)" }}
    >
      <div className="plane-wrapper">
        <div
          ref={bgFadeRef}
          className="pointer-events-none absolute inset-0 z-[1] bg-[#0c0912] opacity-0"
          aria-hidden
        />

        <div className="left-text" ref={leftTextRef}>
          <h2 className="bg-gradient-to-r from-[#7b3fc4] via-[#b469ff] to-[#d4a437] bg-clip-text text-transparent">
            Belleza
          </h2>
          <p>Exhibición botánica SEYTÚ para tu piel</p>
        </div>

        <div className="right-text" ref={rightTextRef}>
          <h2 className="bg-gradient-to-r from-[#d4a437] via-[#b469ff] to-[#7b3fc4] bg-clip-text text-transparent">
            Botánica
          </h2>
        </div>

        {/* Exhibición Editorial de Modelos SEYTÚ (sin avión 3D) */}
        <div
          ref={showcaseRef}
          className="pointer-events-none relative z-[5] flex h-full w-full items-center justify-center px-6"
        >
          <div className="relative flex items-center justify-center gap-4 md:gap-7">
            <div className="hidden h-[340px] w-[220px] overflow-hidden rounded-[120px] border border-[#d4a437]/40 bg-[#171123] shadow-2xl md:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/models/model-seytu-3.webp"
                alt="Maquillaje Waterproof SEYTÚ"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="relative h-[460px] w-[300px] overflow-hidden rounded-[160px] border-2 border-[#d4a437]/65 bg-[#171123] shadow-[0_30px_90px_rgba(91,44,142,0.45)] sm:h-[520px] sm:w-[340px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/editorial/retrato-primer-1.webp"
                alt="Modelo Editorial Marsey SEYTÚ"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c0912]/90 via-[#0c0912]/35 to-transparent p-6 text-center text-white">
                <div className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#d4a437]">
                  Colección Botánica · Costa Rica
                </div>
                <div className="mt-1 text-xl font-medium">
                  Marsey · SEYTÚ
                </div>
              </div>
            </div>

            <div className="hidden h-[340px] w-[220px] overflow-hidden rounded-[120px] border border-[#d4a437]/40 bg-[#171123] shadow-2xl md:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/models/model-seytu-5.webp"
                alt="Labial Mate SEYTÚ"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
