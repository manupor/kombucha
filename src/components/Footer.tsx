"use client";
import { useState } from "react";
import { contact } from "@/lib/content";
import Logo from "./Logo";

const cols = [
  { h: "Tienda", l: [["Todos los sabores", "#sabores"], ["Packs", "#tienda"], ["Dónde comprar", "#puntos"]] },
  { h: "Alma Pura", l: [["Nuestra historia", "#proceso"], ["Journal", "#journal"], ["Mayoristas", `mailto:${contact.email}`]] },
  { h: "Ayuda", l: [[contact.email, `mailto:${contact.email}`], [contact.phone, "#"], ["Privacidad", "#"], ["Términos", "#"]] },
];

export default function Footer() {
  const [sent, setSent] = useState(false);
  return (
    <footer className="relative z-10 overflow-hidden bg-ink text-cream">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pt-20 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          <h2 className="font-display text-[30px]">Sabores nuevos, primero.</h2>
          <p className="mt-2 max-w-xs text-[13px] text-cream/60">Un correo al mes. Lanzamientos de temporada, nuevos puntos de venta, nada de spam.</p>
          <form
            className="mt-5 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <input required type="email" placeholder="tu@correo.com" className="w-56 rounded-full border border-cream/30 bg-transparent px-4 py-2 text-[13px] outline-none placeholder:text-cream/40 focus:border-cream" />
            <button className="rounded-full bg-cream px-5 py-2 text-[13px] text-ink">{sent ? "¡Listo!" : "Unirme"}</button>
          </form>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <p className="text-[11px] uppercase tracking-widest text-cream/50">{c.h}</p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              {c.l.map(([t, h]) => (
                <li key={t}>
                  <a href={h} className="hover:opacity-60">{t}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Logo className="mt-16 w-full max-w-[900px]" color="#f4efe4" />
        <div className="flex flex-col justify-between gap-2 py-8 text-[11px] text-cream/50 md:flex-row">
          <span>© 2026 Alma Pura Kombucha. {contact.producer}. Hecho en lotes pequeños.</span>
          <span>{contact.address}</span>
        </div>
      </div>
    </footer>
  );
}
