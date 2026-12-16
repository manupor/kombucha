import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700", "800"] });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://almapurakombucha.com"),
  title: { default: "Alma Pura — A Living Drink", template: "%s — Alma Pura" },
  description: "Kombucha artesanal con alma botánica y energía tropical. Nacida en Costa Rica. Inspirada en la naturaleza.",
  openGraph: { siteName: "Alma Pura", locale: "es_CR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#FBF8F1" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
