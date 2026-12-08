"use client";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { useCart } from "./cart";
import Logo from "./Logo";

export default function Header() {
  const cart = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!cart) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 400);
    return () => clearTimeout(t);
  }, [cart]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-paper/70 backdrop-blur-md" : ""}`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <Logo className="h-9 text-ink" />
          <span className="text-[10px] font-semibold tracking-[0.2em] text-ink/70">KOMBUCHA</span>
        </a>
        <nav className="hidden items-center gap-7 text-[13px] md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:opacity-60 transition-opacity">
              {n.label}
            </a>
          ))}
          <a
            href="#tienda"
            className={`rounded-full border border-ink/80 px-4 py-1.5 transition-transform ${bump ? "scale-110" : ""}`}
          >
            Carrito ( {cart} )
          </a>
        </nav>
        <button className="md:hidden text-sm" onClick={() => setOpen((o) => !o)}>
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>
      {open && (
        <div className="md:hidden flex flex-col gap-4 bg-paper px-5 pb-6 pt-2 text-2xl font-display">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="#tienda" onClick={() => setOpen(false)}>Carrito ({cart})</a>
        </div>
      )}
    </header>
  );
}
