"use client";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { flavors, flavorHref } from "@/lib/content";
import Can3D, { type CanState } from "./Can3D";
import Ink from "./Ink";

gsap.registerPlugin(ScrollTrigger);

export default function ProductView({ idx }: { idx: number }) {
  const f = flavors[idx];
  const other = flavors[(idx + 1) % flavors.length];
  const root = useRef<HTMLElement>(null);
  const can = useRef<CanState>({ spin: -0.4, tilt: 0.05, idx });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const intro = { s: -Math.PI * 2 - 0.4 };
      gsap.to(intro, { s: -0.4, duration: 1.8, ease: "power3.out", onUpdate: () => (can.current.spin = intro.s) });
      gsap.from(".ph-in", { y: 40, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.15 });
      ScrollTrigger.create({
        trigger: ".ph",
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (s) => (can.current.spin = -0.4 + s.progress * Math.PI * 1.5),
      });
      gsap.to(".ph-can", { yPercent: 14, scale: 0.92, ease: "none", scrollTrigger: { trigger: ".ph", start: "top top", end: "bottom top", scrub: true } });
      gsap.fromTo(".ph-word", { xPercent: 6 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: ".ph", start: "top top", end: "bottom top", scrub: true } });
      gsap.from(".ing", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".ing-list", start: "top 80%" },
      });
      gsap.from(".info > *", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ".info", start: "top 80%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={root}>
      {/* PRESENTACIÓN */}
      <section className="ph relative h-[100svh] min-h-[640px] overflow-hidden" style={{ backgroundColor: f.bg }}>
        <div className="ph-word pointer-events-none absolute inset-0 flex items-center justify-center select-none font-display font-extrabold leading-none" style={{ color: f.accent, fontSize: f.word.length > 6 ? "20vw" : "26vw" }} aria-hidden>
          {f.word}
        </div>
        <Ink name={f.icon} className="float absolute left-[6%] top-[18%] h-20 w-20 md:h-32 md:w-32" style={{ color: f.accent }} />
        <Ink name={f.heroes[0].ink} className="float absolute right-[8%] top-[24%] h-16 w-16 md:h-24 md:w-24" style={{ color: f.accent, animationDelay: "-2s" }} />
        <Ink name={f.heroes[1].ink} className="float absolute bottom-[22%] right-[26%] hidden h-20 w-20 md:block" style={{ color: f.accent, animationDelay: "-4s" }} />
        <div className="absolute inset-0 flex items-center justify-center pt-6">
          <div className="ph-can aspect-[510/1402] h-[62svh] md:h-[80vh]">
            <Can3D state={can} alt={`Lata Alma Pura ${f.name}`} className="h-full w-full" />
          </div>
        </div>
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-8 md:px-8 md:pb-12">
          <Link href="/coleccion" className="ph-in absolute top-24 text-[12px] text-ink/70 hover:text-ink">
            ← Nuestra colección
          </Link>
          <h1 className="ph-in font-display text-[46px] font-bold leading-[0.92] md:text-[84px]">{f.name}</h1>
          <p className="ph-in mt-3 text-[14px] font-medium tracking-wide md:text-[17px]" style={{ color: f.accent }}>{f.descriptors}</p>
        </div>
      </section>

      {/* INGREDIENTES PROTAGONISTAS */}
      <section className="relative z-10 bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:grid-cols-[1fr_1.3fr] md:px-8">
          <div className="md:sticky md:top-28 md:self-start">
            <h2 className="font-display text-[40px] font-medium leading-[0.95] md:text-[60px]">La inteligencia detrás de cada ingrediente</h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.scene} alt="" loading="lazy" className="mt-10 hidden aspect-[4/3] w-full max-w-md rounded-2xl object-cover md:block" />
          </div>
          <ul className="ing-list border-b border-ink/20">
            {f.heroes.map((h) => (
              <li key={h.name} className="ing group grid grid-cols-[52px_1fr] gap-4 border-t border-ink/20 py-6 md:grid-cols-[64px_1fr] md:gap-6">
                <Ink name={h.ink} className="h-12 w-12 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 md:h-16 md:w-16" style={{ color: f.accent }} />
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-[24px] font-medium md:text-[30px]">{h.name}</h3>
                    <span className="text-[12px] font-semibold tracking-wide" style={{ color: f.accent }}>{h.attrs}</span>
                  </div>
                  <p className="mt-1.5 max-w-lg text-[14px] leading-snug text-ink/70 md:text-[15px]">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* INFORMACIÓN DEL PRODUCTO */}
      <section id="informacion" className="relative z-10 px-5 pb-24 md:px-8 md:pb-32" style={{ backgroundColor: "var(--color-paper)" }}>
        <div className="info mx-auto grid max-w-[1440px] gap-5 rounded-3xl p-6 md:grid-cols-[1.3fr_1fr] md:gap-10 md:p-12" style={{ backgroundColor: f.soft }}>
          <div>
            <h2 className="font-display text-[26px] font-semibold md:text-[32px]">Ingredientes</h2>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink/80 md:text-[15px]">{f.ingredients}</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-[12px] font-medium">
              {["100% artesanal", "No pasteurizada", "Hecho en Costa Rica"].map((b) => (
                <li key={b} className="rounded-full border border-ink/25 bg-paper/60 px-3 py-1.5">{b}</li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-3 text-[15px] font-semibold">
              <span className="grid h-9 w-9 place-items-center rounded-full text-[13px] text-paper" style={{ backgroundColor: f.accent }} aria-hidden>❄</span>
              Mantener a 4 °C.
            </p>
            <p className="mt-4 text-[13px] text-ink/70">Lata y botella de vidrio.</p>
            <p className="mt-1 text-[12px] text-ink/60">Registro sanitario: {f.registry}</p>
          </div>
          <div>
            <h2 className="font-display text-[22px] font-semibold md:text-[26px]">Información nutricional por 355 ml</h2>
            <table className="mt-3 w-full text-[14px]">
              <tbody>
                {f.nutrition.map((n) => (
                  <tr key={n.label} className="border-t border-ink/20">
                    <th scope="row" className="py-2.5 text-left font-normal">{n.label}</th>
                    <td className="py-2.5 text-right font-semibold tabular-nums">{n.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* NAVEGACIÓN */}
      <section className="relative z-10 grid md:grid-cols-[1fr_1.4fr]">
        <Link href="/encuentranos" className="group flex min-h-[220px] flex-col justify-between bg-ink p-8 text-cream md:min-h-[360px] md:p-12">
          <Ink name="volcano" className="h-14 w-14 transition-transform duration-500 group-hover:rotate-12" style={{ color: "var(--color-gold)" }} ink="#1b1a16" />
          <span className="font-display flex items-center justify-between text-[34px] font-medium md:text-[48px]">
            Encuéntranos <span aria-hidden className="transition-transform group-hover:translate-x-2">→</span>
          </span>
        </Link>
        <Link href={flavorHref(other)} className="group relative flex min-h-[260px] items-end overflow-hidden p-8 md:min-h-[360px] md:p-12" style={{ backgroundColor: other.bg }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={other.can} alt="" className="absolute -bottom-10 right-6 h-[115%] rotate-12 drop-shadow-[0_24px_24px_rgba(27,26,22,0.3)] transition-transform duration-700 group-hover:-translate-y-4 group-hover:rotate-6 md:right-16" />
          <span className="font-display relative max-w-[60%] text-[28px] font-medium leading-[1] md:text-[44px]">
            Descubre {other.name} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-2">→</span>
          </span>
        </Link>
      </section>
    </main>
  );
}
