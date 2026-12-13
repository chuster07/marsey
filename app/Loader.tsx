"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const CRITICAL = ["/sky.jpg", "/window.png"];
const MAX_HOLD_MS = 6000;

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!done) return;
    window.scrollTo(0, 0);
  }, [done]);

  useEffect(() => {
    let cancelled = false;
    let loaded = 0;

    const finish = () => {
      if (doneRef.current || cancelled) return;
      doneRef.current = true;
      setProgress(1);
      setDone(true);
    };

    const bump = () => {
      loaded += 1;
      if (cancelled) return;
      setProgress(loaded / CRITICAL.length);
      if (loaded >= CRITICAL.length) finish();
    };

    CRITICAL.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      img
        .decode()
        .then(bump)
        .catch(() => bump());
    });

    const guard = window.setTimeout(finish, MAX_HOLD_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(guard);
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setGone(true), 900);
    return () => window.clearTimeout(t);
  }, [done]);

  if (gone) return null;

  return (
    <div className={`site-loader${done ? " is-done" : ""}`} aria-hidden={done}>
      <div className="site-loader-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-marsey.webp"
          alt="Marsey"
          className="site-loader-logo"
        />
        <p className="site-loader-name">Marsey</p>
        <p className="site-loader-role">Cosmética Botánica · SEYTÚ Costa Rica</p>

        <div
          className="site-loader-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <span
            className="site-loader-bar"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>
    </div>
  );
}
