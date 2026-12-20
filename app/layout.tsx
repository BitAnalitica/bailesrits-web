import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import RevealObserver from "@/components/RevealObserver";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Static instances of Syne / Inter (same families as the brief). Variable fonts made
// the first layout ~4x slower on throttled mobile, which hurt TBT.
const syne = localFont({
  src: [
    { path: "./fonts/Syne-700-static.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Syne-800-static.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
  variable: "--font-syne",
});

const inter = localFont({
  src: [
    { path: "./fonts/Inter-400-static.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Inter-500-static.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Inter-600-static.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Inter-700-static.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-inter",
});

const title = "Escuela de Baile Rits | Salsa y bachata en Jesús María, Lima";
const description =
  "Academia de baile en Jesús María, Lima: clases de salsa y bachata desde cero, merengue y ritmos latinos, y ensayo de coreografías. Escríbenos por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Escuela de Baile Rits",
  },
  description,
  alternates: { canonical: "/" },
  applicationName: "Escuela de Baile Rits",
  keywords: [
    "escuela de baile Jesús María",
    "clases de salsa Lima",
    "clases de bachata Lima",
    "baile de novios",
  ],
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    siteName: "Escuela de Baile Rits",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#7A1C32",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-PE" className={`${syne.variable} ${inter.variable}`}>
      <body className="antialiased">
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}
