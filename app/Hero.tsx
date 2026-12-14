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

          gsap.set(skyContainer, { y: -progress * skyMoveDistance * 0.25 });
          const portraitEl = skyContainer.querySelector(".hero-window-portrait");
          if (portraitEl) {
            const pOpacity = gsap.utils.clamp(0, 1, 1 - (progress - 0.24) / 0.22);
            const pScale = 1 + progress * 0.14;
            gsap.set(portraitEl, { opacity: pOpacity, scale: pScale });
          }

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
          <div
            className="relative h-full w-full overflow-hidden"
            style={{
              background:
                "radial-gradient(65% 42% at 50% 20%, rgba(212, 164, 55, 0.22) 0%, rgba(16, 14, 11, 0.94) 55%, #090909 100%), linear-gradient(180deg, #12100c 0%, #0a0a0a 52%, #090909 100%)",
            }}
          >
            {/* Retrato ovalado con borde difuminado luminoso que llena el arco dorado sin cortes cuadrados */}
            <div className="hero-window-portrait sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#090909]">
              <div
                className="relative h-[86svh] w-[58svh] max-w-[82vw] overflow-hidden rounded-full shadow-[0_0_90px_rgba(212,164,55,0.35)]"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 100%)",
                  maskImage:
                    "radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 100%)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/models/glam-04.webp"
                  alt="Modelo Editorial Marsey SEYTÚ"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(9,9,9,0.55)_100%)]" />
              </div>
            </div>
          </div>
        </div>

        <HeroCircularGallery ref={galleryRef} />

        <div className="hero-copy">
          <h1 className="text-metallic-gold">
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
                  x="480"
                  y="95"
                  width="480"
                  height="710"
                  rx="240"
                  ry="240"
                  fill="black"
                />
              </mask>
            </defs>
            <rect
              width="1440"
              height="900"
              fill="#090909"
              mask="url(#marsey-salon-arch)"
            />
            <rect
              x="480"
              y="95"
              width="480"
              height="710"
              rx="240"
              ry="240"
              fill="none"
              stroke="rgba(212, 164, 55, 0.75)"
              strokeWidth="2.5"
            />
            <rect
              x="468"
              y="83"
              width="504"
              height="734"
              rx="252"
              ry="252"
              fill="none"
              stroke="rgba(247, 243, 235, 0.22)"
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
