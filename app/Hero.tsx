"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import HeroCircularGallery, {
  type HeroCircularGalleryHandle,
} from "./HeroCircularGallery";

gsap.registerPlugin(ScrollTrigger);

const PIN_VIEWPORTS = 5;
const APERTURE_VIEWPORTS = 3;
const APERTURE_SCALE = PIN_VIEWPORTS / APERTURE_VIEWPORTS;

const COPY_START = 0.78;
const FADE_START = 0.78;
const FADE_SPAN = 0.12;

export default function Hero() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const fadeRef = useRef<HTMLDivElement | null>(null);
  const galleryRef = useRef<HeroCircularGalleryHandle | null>(null);

  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const lenis = new Lenis();

    const resetToStart = () =>
      lenis.scrollTo(0, { immediate: true, force: true });

    resetToStart();
    const resetRaf = requestAnimationFrame(resetToStart);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const windowContainer = document.querySelector(".window-container");
      const skyContainer = document.querySelector(".sky-container");
      const heroCopy = document.querySelector(".hero-copy");
      const heroHeader = document.querySelector(".hero-header");
      const hero = document.querySelector(".hero");

      if (
        !windowContainer ||
        !skyContainer ||
        !heroCopy ||
        !heroHeader ||
        !hero
      )
        return;

      const skyContainerHeight = (skyContainer as HTMLElement).offsetHeight;
      const viewportHeight = window.innerHeight;
      const skyMoveDistance = skyContainerHeight - viewportHeight;

      gsap.set(heroCopy, { yPercent: 100, autoAlpha: 1 });

      ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: () => `+=${window.innerHeight * PIN_VIEWPORTS}px`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;

          const ap = Math.min(1, progress * APERTURE_SCALE);

          const windowScale = ap <= 0.5 ? 1 + (ap / 0.5) * 3 : 4;

          gsap.set(windowContainer, { scale: windowScale });
          gsap.set(heroHeader, { scale: windowScale, z: ap * 500 });

          gsap.set(skyContainer, { y: -progress * skyMoveDistance });

          let heroCopyY: number;
          if (progress <= COPY_START) {
            heroCopyY = 100;
          } else if (progress >= 1) {
            heroCopyY = 0;
          } else {
            heroCopyY = 100 * (1 - (progress - COPY_START) / (1 - COPY_START));
          }

          gsap.set(heroCopy, {
            yPercent: heroCopyY,
            rotateX: (heroCopyY / 100) * 28,
            scale: 1 - (heroCopyY / 100) * 0.12,
            transformPerspective: 1000,
          });

          if (fadeRef.current) {
            const fade = gsap.utils.clamp(
              0,
              1,
              (progress - FADE_START) / FADE_SPAN,
            );
            gsap.set(fadeRef.current, { opacity: fade });
          }

          galleryRef.current?.update(progress);
        },
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => {
      cancelAnimationFrame(resetRaf);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <section className="hero">
        <div className="hero-fade" ref={fadeRef} />

        <div className="sky-container">
          <div className="relative h-full w-full overflow-hidden bg-[#120b1f]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/editorial/hero-serum-lavanda.webp"
              alt="Exhibición Editorial Marsey SEYTÚ"
              className="h-1/3 w-full object-cover object-top"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/editorial/retrato-primer-1.webp"
              alt="Modelo SEYTÚ Primer Facial"
              className="h-1/3 w-full object-cover object-top"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/editorial/modelo-sol-seytu.webp"
              alt="Belleza Botánica SEYTÚ Costa Rica"
              className="h-1/3 w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0c0912]/35 via-transparent to-[#0c0912]/55" />
          </div>
        </div>

        <HeroCircularGallery ref={galleryRef} />

        <div className="hero-copy">
          <h1 className="bg-gradient-to-r from-[#f6e7ff] via-[#e2c2ff] to-[#f4d47c] bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(12,9,18,0.85)]">
            Tu piel no pide exceso, sino precisión botánica. Fórmulas
            hipoalergénicas SEYTÚ creadas para nuestro clima, donde la
            luminosidad permanece intacta todo el día.
          </h1>
        </div>

        <div className="window-container">
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <mask id="marsey-salon-arch">
                <rect width="1440" height="900" fill="white" />
                <rect
                  x="500"
                  y="110"
                  width="440"
                  height="680"
                  rx="220"
                  ry="220"
                  fill="black"
                />
              </mask>
            </defs>
            <rect
              width="1440"
              height="900"
              fill="#0c0912"
              mask="url(#marsey-salon-arch)"
            />
            <rect
              x="500"
              y="110"
              width="440"
              height="680"
              rx="220"
              ry="220"
              fill="none"
              stroke="rgba(212, 164, 55, 0.55)"
              strokeWidth="2.5"
            />
            <rect
              x="488"
              y="98"
              width="464"
              height="704"
              rx="232"
              ry="232"
              fill="none"
              stroke="rgba(201, 174, 245, 0.25)"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="hero-header">
          <div className="col">
            <div className="hero-brand-lockup">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-marsey.webp"
                alt="Marsey"
                className="hero-brand-logo"
              />
              <h1>
                Marsey <br />
                SEYTÚ
              </h1>
            </div>
            <p>
              Cosmética botánica hipoalergénica en Costa Rica. Cuidado facial,
              maquillaje waterproof y rutinas reales diseñadas para sentirse
              desde la primera aplicación.
            </p>
          </div>

          <div className="col">
            <p>Cosmética Botánica · Costa Rica</p>
            <h1>
              Donde la piel <br />
              encuentra su luz
            </h1>
          </div>
        </div>
      </section>
    </div>
  );
}
