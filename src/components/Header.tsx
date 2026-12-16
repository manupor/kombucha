"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import Logo from "./Logo";

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  const lang = (
    <span className="flex items-center gap-1.5 text-[12px] tracking-wide">
      <span className="font-semibold" aria-current="true">ES</span>
      <span className="opacity-40">/</span>
      <span className="opacity-40" aria-disabled="true">EN</span>
    </span>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-paper/80 backdrop-blur-md" : ""}`}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Alma Pura — Inicio">
          <Logo className="h-9 text-ink" />
          <span className="text-[10px] font-semibold tracking-[0.2em] text-ink/70">KOMBUCHA</span>
        </Link>
        <nav className="hidden items-center gap-7 text-[13px] md:flex" aria-label="Principal">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`relative transition-opacity hover:opacity-60 after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-current after:transition-all ${active(n.href) ? "after:w-full" : "after:w-0"}`}
            >
              {n.label}
            </Link>
          ))}
          <span className="h-4 w-px bg-ink/25" />
          {lang}
        </nav>
        <button className="text-sm md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="flex h-8 w-8 flex-col items-center justify-center gap-1.5" aria-label={open ? "Cerrar menú" : "Abrir menú"}>
            <i className={`block h-px w-6 bg-ink transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <i className={`block h-px w-6 bg-ink transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      <div
        id="mobile-menu"
        className={`grid transition-all duration-500 md:hidden ${open ? "h-[calc(100svh-4rem)] grid-rows-[1fr]" : "h-0 grid-rows-[0fr]"}`}
      >
        <div className="flex flex-col justify-between overflow-hidden bg-paper/95 px-5">
          <nav className="flex flex-col gap-1 pt-6" aria-label="Principal móvil">
            {nav.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                className={`font-display border-b border-ink/10 py-3 text-[34px] font-medium leading-none transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
                aria-current={active(n.href) ? "page" : undefined}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="pb-8">{lang}</div>
        </div>
      </div>
    </header>
  );
}
