"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cities = [
  { c: "San José", n: 48 },
  { c: "Heredia", n: 21 },
  { c: "Cartago", n: 14 },
  { c: "Alajuela", n: 17 },
  { c: "Zona de los Santos", n: 9 },
  { c: "Guanacaste", n: 15 },
];
const places = ["Cafeterías de especialidad", "Ferias orgánicas", "Tiendas naturistas", "Restaurantes", "Hoteles boutique", "Estudios de yoga", "Mercados locales", "Surf shops"];
const total = cities.reduce((a, b) => a + b.n, 0);

export default function Stockists() {
  const num = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const o = { v: 0 };
      gsap.to(o, {
        v: total,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
          if (num.current) num.current.textContent = String(Math.round(o.v));
        },
        scrollTrigger: { trigger: num.current, start: "top 80%" },
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <section id="puntos" className="relative z-10 bg-ink py-24 text-cream md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:grid-cols-2 md:px-8">
        <div>
          <p className="eyebrow !text-cream/60">Dónde comprar</p>
          <p className="font-display mt-4 text-[110px] font-bold leading-[0.85] md:text-[150px]">
            <span ref={num}>0</span>
          </p>
          <p className="font-display mt-2 text-[40px] leading-[0.95] md:text-[52px]">
            refris y
            <br />
            contando.
          </p>
          <a href="#puntos" className="mt-8 inline-flex rounded-full bg-cream px-5 py-2.5 text-[13px] text-ink">Encontrá un punto de venta →</a>
        </div>
        <ul className="self-center border-b border-cream/20">
          {cities.map((c) => (
            <li key={c.c} className="flex items-baseline justify-between border-t border-cream/20 py-3.5">
              <span className="font-display text-[22px]">{c.c}</span>
              <span className="text-[11px] text-cream/60">{c.n} puntos</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-20 overflow-hidden">
        <div className="marquee flex w-max whitespace-nowrap font-display text-[36px] md:text-[44px]">
          {Array.from({ length: 3 }).flatMap((_, k) =>
            places.map((p) => (
              <span key={k + p} className="flex items-center">
                <span className="px-6">{p}</span>
                <span className="text-gold">✳</span>
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
