import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alma Pura Kombucha — Página en construcción",
  description: "Kombucha viva, hecha en Costa Rica. Muy pronto.",
  openGraph: { images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#F4ECE2" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
