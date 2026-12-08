import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700", "800"] });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Alma Pura — Kombucha viva, hecha en Costa Rica",
  description:
    "Kombucha artesanal no pasteurizada con botánicos funcionales y adaptógenos. Jamaica & Maracuyá y Mango & Diente de León. Hecho en Tarrazú, Costa Rica.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
