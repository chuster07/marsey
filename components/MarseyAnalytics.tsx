"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA4_ID } from "@/lib/marsey-data";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    beTracker?: { t: (opts: { hash: string }) => void; event?: (name: string, params?: Record<string, unknown>) => void };
  }
}

export default function MarseyAnalytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest("a") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.includes("wa.me/")) {
        const params = {
          page_path: window.location.pathname,
          link_text: (link.textContent || "").trim().slice(0, 80),
          brand: "Marsey",
        };
        window.gtag?.("event", "whatsapp_click", params);
        window.beTracker?.event?.("whatsapp_click", params);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
      />
      <Script id="marsey-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA4_ID}', {
            page_path: window.location.pathname,
            site_section: 'marsey'
          });
        `}
      </Script>
    </>
  );
}
