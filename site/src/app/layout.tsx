import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: "../assets/fonts/barlow-condensed-latin-700-normal.woff2",
  weight: "700",
  variable: "--font-display",
  fallback: ["Arial Narrow", "sans-serif"],
});

const body = localFont({
  src: "../assets/fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-body",
  fallback: ["system-ui", "sans-serif"],
});

const title = "NARA Agency × Mezzo Goods";
const description = "Proposta de gestão de redes sociais · Aveiro";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "pt_PT", type: "website" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F4F1EB" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
