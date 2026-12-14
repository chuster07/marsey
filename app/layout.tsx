import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MarseyAnalytics from "@/components/MarseyAnalytics";
import MarseyChatWidget from "@/components/MarseyChatWidget";
import MarseyAnnotator from "@/components/MarseyAnnotator";
import MarseyMegaNav from "@/components/MarseyMegaNav";
import {
  GSC_VERIFICATION,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_NUMBER,
} from "@/lib/marsey-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Marsey — Cosmética Botánica y Maquillaje SEYTÚ en Costa Rica",
  description:
    "Marsey Costa Rica: belleza botánica, cuidado facial hipoalergénico, maquillaje waterproof y 82 productos SEYTÚ con precios en colones y envíos a todo el país.",
  keywords: [
    "Marsey Costa Rica",
    "SEYTÚ Costa Rica",
    "maquillaje waterproof Costa Rica",
    "cuidado facial hipoalergénico",
    "cosmética sin parabenos SEYTÚ",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    google: GSC_VERIFICATION,
  },
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Marsey — Cosmética Botánica y Maquillaje SEYTÚ en Costa Rica",
    description:
      "Catálogo oficial de 82 productos SEYTÚ en Costa Rica con asesoría directa por WhatsApp y envíos a las 7 provincias.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marsey — Cosmética Botánica SEYTÚ en Costa Rica",
    description:
      "Maquillaje waterproof y cuidado facial botánico SEYTÚ con envíos a todo Costa Rica.",
  },
  icons: {
    icon: "/images/favicon-marsey.png",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "es-CR",
    },
    {
      "@type": "HealthAndBeautyBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      telephone: `+${WHATSAPP_NUMBER}`,
      areaServed: "CR",
      description:
        "Distribuidor Mercantil Independiente especializado en maquillaje y cosmética botánica SEYTÚ en Costa Rica.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CR">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{history.scrollRestoration='manual';window.scrollTo(0,0)}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <MarseyMegaNav />
        {children}
        <MarseyAnalytics />
        <MarseyChatWidget />
        <MarseyAnnotator />
      </body>
    </html>
  );
}
