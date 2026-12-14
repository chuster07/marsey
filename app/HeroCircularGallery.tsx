"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useSyncExternalStore,
} from "react";
import CircularGallery, {
  type CircularGalleryApi,
} from "@/components/CircularGallery";

const GALLERY_ITEMS = [
  { image: "/images/models/glam-01.webp", text: "Labial Mate Cereza SEYTÚ" },
  { image: "/images/models/model-seytu-3.webp", text: "Maquillaje UP+ Waterproof" },
  { image: "/images/models/glam-02.webp", text: "Delineador & Mirada Intensa" },
  { image: "/images/editorial/hero-serum-lavanda.webp", text: "Suero Hidratación Profunda" },
  { image: "/images/models/glam-04.webp", text: "Labial Rojo Larga Duración" },
  { image: "/images/models/model-seytu-1.webp", text: "Tónico Hidratante Botánico" },
  { image: "/images/models/glam-03.webp", text: "Polvo Compacto 2 en 1" },
  { image: "/images/editorial/retrato-primer-1.webp", text: "Primer Facial Acabado Seda" },
  { image: "/images/models/glam-09.webp", text: "Sombras Alta Pigmentación" },
  { image: "/images/models/model-seytu-5.webp", text: "Labial Kenya Vergara" },
  { image: "/images/models/model-camila.webp", text: "Crema Facial FPS 20" },
  { image: "/images/models/glam-10.webp", text: "Colección Glam SEYTÚ" },
  { image: "/images/editorial/modelo-sol-seytu.webp", text: "Protector Solar FPS 50" },
  { image: "/images/models/model-seytu-4.webp", text: "OmniPlus Gel Premium" },
  { image: "/images/models/model-sofia.webp", text: "Rutina Piel Radiante" },
  { image: "/images/models/model-seytu-2.webp", text: "Barrera Hidratante Día" },
];

const ENTER_START = 0.3;
const ENTER_END = 0.48;
const ITEMS_TRAVELLED = 5;

const DPR_DESKTOP = 1.5;
const DPR_MOBILE = 1;

function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export type HeroCircularGalleryHandle = {
  update: (progress: number) => void;
};

const HeroCircularGallery = forwardRef<HeroCircularGalleryHandle>(
  function HeroCircularGallery(_props, ref) {
    const wrapRef = useRef<HTMLDivElement | null>(null);
    const apiRef = useRef<CircularGalleryApi | null>(null);
    const shownRef = useRef(false);

    const isMobile = useMediaQuery("(max-width: 900px)");
    const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

    useEffect(() => {
      if (reducedMotion) return;
      GALLERY_ITEMS.forEach((item) => {
        const img = new Image();
        img.decoding = "async";
        img.src = item.image;
        void img.decode().catch(() => undefined);
      });
    }, [reducedMotion]);

    useImperativeHandle(
      ref,
      () => ({
        update(progress: number) {
          const wrap = wrapRef.current;
          if (!wrap) return;

          const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
          const slide = clamp01(
            (progress - ENTER_START) / (ENTER_END - ENTER_START),
          );

          wrap.style.transform = `translateY(${((1 - slide) * 100).toFixed(2)}svh)`;

          const shouldShow = progress >= ENTER_START;
          if (shouldShow !== shownRef.current) {
            shownRef.current = shouldShow;
            wrap.style.visibility = shouldShow ? "visible" : "hidden";
          }

          const interactive = slide >= 1;
          wrap.style.pointerEvents = interactive ? "auto" : "none";

          if (!shouldShow || reducedMotion) return;

          const api = apiRef.current;
          if (!api) return;

          const span = Math.max(0.0001, 1 - ENTER_END);
          const travel = clamp01((progress - ENTER_END) / span);
          const width = api.getItemWidth();
          if (width > 0) api.setScrollBase(travel * ITEMS_TRAVELLED * width);
        },
      }),
      [reducedMotion],
    );

    return (
      <div className="hero-gallery" ref={wrapRef}>
        <div className="hero-gallery-stage">
          {reducedMotion && (
            <div className="hero-gallery-static">
              {GALLERY_ITEMS.slice(0, 3).map((item) => (
                <figure key={item.text}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt="" decoding="async" />
                  <figcaption>{item.text}</figcaption>
                </figure>
              ))}
            </div>
          )}

          {!reducedMotion && (
            <CircularGallery
              items={GALLERY_ITEMS}
              bend={isMobile ? 2 : 3}
              textColor="#f8e8ff"
              borderRadius={0.03}
              scrollEase={0.06}
              dpr={isMobile ? DPR_MOBILE : DPR_DESKTOP}
              captureWheel={false}
              capturePointer
              apiRef={apiRef}
            />
          )}
        </div>
      </div>
    );
  },
);

export default HeroCircularGallery;
