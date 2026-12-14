"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PlaneOutro() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const centerCardRef = useRef<HTMLDivElement | null>(null);
  const leftCardRef = useRef<HTMLDivElement | null>(null);
  const rightCardRef = useRef<HTMLDivElement | null>(null);
  const leftTextRef = useRef<HTMLDivElement | null>(null);
  const rightTextRef = useRef<HTMLDivElement | null>(null);
  const bgFadeRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !centerCardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(centerCardRef.current, {
        yPercent: 115,
        scale: 0.74,
        rotateX: 26,
        rotateY: -8,
        transformPerspective: 1200,
      });

      if (leftCardRef.current) {
        gsap.set(leftCardRef.current, {
          yPercent: 135,
          xPercent: -12,
          rotateY: 22,
          rotateZ: -6,
          scale: 0.75,
          transformPerspective: 1200,
        });
      }

      if (rightCardRef.current) {
        gsap.set(rightCardRef.current, {
          yPercent: 145,
          xPercent: 12,
          rotateY: -22,
          rotateZ: 6,
          scale: 0.75,
          transformPerspective: 1200,
        });
      }

      if (leftTextRef.current)
        gsap.set(leftTextRef.current, { y: 80, opacity: 0 });
      if (rightTextRef.current)
        gsap.set(rightTextRef.current, { y: 80, opacity: 0 });

      const toCenterY = gsap.quickTo(centerCardRef.current, "yPercent", {
        duration: 0.75,
        ease: "power3.out",
        overwrite: true,
      });
      const toCenterScale = gsap.quickTo(centerCardRef.current, "scale", {
        duration: 0.75,
        ease: "power3.out",
        overwrite: true,
      });
      const toCenterRotX = gsap.quickTo(centerCardRef.current, "rotateX", {
        duration: 0.75,
        ease: "power3.out",
        overwrite: true,
      });
      const toCenterRotY = gsap.quickTo(centerCardRef.current, "rotateY", {
        duration: 0.75,
        ease: "power3.out",
        overwrite: true,
      });

      const toLeftCardY = leftCardRef.current
        ? gsap.quickTo(leftCardRef.current, "yPercent", {
            duration: 0.85,
            ease: "power3.out",
            overwrite: true,
          })
        : null;
      const toLeftCardRotY = leftCardRef.current
        ? gsap.quickTo(leftCardRef.current, "rotateY", {
            duration: 0.85,
            ease: "power3.out",
            overwrite: true,
          })
        : null;

      const toRightCardY = rightCardRef.current
        ? gsap.quickTo(rightCardRef.current, "yPercent", {
            duration: 0.9,
            ease: "power3.out",
            overwrite: true,
          })
        : null;
      const toRightCardRotY = rightCardRef.current
        ? gsap.quickTo(rightCardRef.current, "rotateY", {
            duration: 0.9,
            ease: "power3.out",
            overwrite: true,
          })
        : null;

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
        end: "+=180%",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;

          // Mismo recorrido vertical envolvente en 3D que hacía el avión, ahora con los retratos SEYTÚ
          toCenterY(gsap.utils.interpolate(115, -105, p));
          const arcScale = 0.78 + Math.sin(p * Math.PI) * 0.34;
          toCenterScale(arcScale);
          toCenterRotX(gsap.utils.interpolate(26, -20, p));
          toCenterRotY(gsap.utils.interpolate(-10, 10, p));

          if (toLeftCardY) toLeftCardY(gsap.utils.interpolate(145, -125, p));
          if (toLeftCardRotY) toLeftCardRotY(gsap.utils.interpolate(24, 6, p));

          if (toRightCardY) toRightCardY(gsap.utils.interpolate(165, -115, p));
          if (toRightCardRotY)
            toRightCardRotY(gsap.utils.interpolate(-24, -6, p));

          const leftP = gsap.utils.clamp(0, 1, (p - 0.08) / 0.2);
          if (toLeftY) toLeftY(gsap.utils.interpolate(80, 0, leftP));
          if (toLeftOpacity) toLeftOpacity(leftP);

          const rightP = gsap.utils.clamp(0, 1, (p - 0.12) / 0.2);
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
      style={{
        boxShadow: "0 160px 140px -80px rgba(9, 9, 9,0.95)",
        perspective: "1400px",
      }}
    >
      <div className="plane-wrapper">
        <div
          ref={bgFadeRef}
          className="pointer-events-none absolute inset-0 z-[1] bg-[#090909] opacity-0"
          aria-hidden
        />

        <div className="left-text" ref={leftTextRef}>
          <h2 className="bg-gradient-to-r from-[#c99628] via-[#f0d27a] to-[#d4a437] bg-clip-text text-transparent">
            Belleza
          </h2>
          <p>Exhibición botánica SEYTÚ para tu piel</p>
        </div>

        <div className="right-text" ref={rightTextRef}>
          <h2 className="bg-gradient-to-r from-[#d4a437] via-[#f0d27a] to-[#c99628] bg-clip-text text-transparent">
            Botánica
          </h2>
        </div>

        {/* Pasarela 3D en scroll con las modelos nuevas SEYTÚ (mismo recorrido vertical que el avión) */}
        <div className="pointer-events-none relative z-[5] flex h-full w-full items-center justify-center px-6">
          <div className="relative flex items-center justify-center gap-4 md:gap-8">
            <div
              ref={leftCardRef}
              className="hidden h-[360px] w-[230px] overflow-hidden rounded-[125px] border border-[#d4a437]/45 bg-[#111111] shadow-2xl md:block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/models/model-seytu-3.webp"
                alt="Maquillaje Waterproof SEYTÚ"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div
              ref={centerCardRef}
              className="relative h-[470px] w-[305px] overflow-hidden rounded-[160px] border-2 border-[#d4a437]/70 bg-[#111111] shadow-[0_35px_100px_rgba(212, 164, 55,0.55)] sm:h-[530px] sm:w-[350px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/models/glam-01.webp"
                alt="Modelo Editorial Marsey SEYTÚ"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090909]/90 via-[#090909]/35 to-transparent p-6 text-center text-white">
                <div className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#d4a437]">
                  Colección Botánica · Costa Rica
                </div>
                <div className="mt-1 text-xl font-medium">Marsey · SEYTÚ</div>
              </div>
            </div>

            <div
              ref={rightCardRef}
              className="hidden h-[360px] w-[230px] overflow-hidden rounded-[125px] border border-[#d4a437]/45 bg-[#111111] shadow-2xl md:block"
            >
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
