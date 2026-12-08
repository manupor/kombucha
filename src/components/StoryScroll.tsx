"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { flavors } from "@/lib/content";
import Ink from "./Ink";
import Can3D, { type CanState } from "./Can3D";

gsap.registerPlugin(ScrollTrigger);

const formula =
  "La mayoría de las bebidas son azúcar con una fruta dibujada en la etiqueta. Nosotros empezamos por la planta. Té fermentado vivo, flores y frutas de Costa Rica y hongos funcionales, para que cada lata quede por debajo de 90 calorías y todavía sepa a algo.";

const notes = {
  jamaica: [
    { t: "Floral", d: "Flor de jamaica, ácida y profunda.", bg: "#F7E0A0", ink: "hibiscus" },
    { t: "Tropical", d: "Maracuyá maduro de la zona.", bg: "#F2C2A8", ink: "maracuya" },
    { t: "Viva", d: "Fermentación natural, no pasteurizada.", bg: "#D9E4EC", ink: "flower2" },
    { t: "Botánica", d: "Juanilama y hongo cola de pavo.", bg: "#CFE3D3", ink: "mushroom" },
  ],
  mango: [
    { t: "Luminosa", d: "Mango y naranja, dulces sin exceso.", bg: "#F7E0A0", ink: "maracuya" },
    { t: "Herbal", d: "Diente de león, fresco y limpio.", bg: "#F2C2A8", ink: "flower2" },
    { t: "Viva", d: "Fermentación natural, no pasteurizada.", bg: "#D9E4EC", ink: "passionflower" },
    { t: "Cálida", d: "Un final suave de cardamomo.", bg: "#CFE3D3", ink: "cacao" },
  ],
};
const profile = {
  jamaica: [2, 4, 3, 3, 2],
  mango: [3, 2, 4, 3, 3],
};
const profileLabels = ["Dulce", "Ácido", "Botánico", "Burbuja", "Cuerpo"];

export default function StoryScroll() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const f = flavors[idx];
  const wrap = useRef<HTMLDivElement>(null);
  const can = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const canState = useRef<CanState>({ spin: 0, tilt: 0.06, idx: 0 });
  const motion = useRef({ scroll: 0, flip: 0, px: 0, py: 0 });
  const applyCan = () => {
    const m = motion.current;
    canState.current.spin = m.scroll + m.flip + m.px * 0.5;
    canState.current.tilt = 0.06 + m.py * 0.12;
  };
  const firstIdx = useRef(true);

  useEffect(() => {
    if (firstIdx.current) {
      firstIdx.current = false;
      return;
    }
    const m = motion.current;
    const target = Math.round(m.flip / (Math.PI * 2) + 1) * Math.PI * 2;
    const tw = gsap.to(m, { flip: target, duration: 1.4, ease: "power3.inOut", onUpdate: applyCan });
    const swap = gsap.delayedCall(0.6, () => {
      canState.current.idx = idx;
    });
    return () => {
      tw.kill();
      swap.kill();
      canState.current.idx = idx;
    };
  }, [idx]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % flavors.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => {
    const el = tilt.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      gsap.to(el, { x: x * 30, y: y * 20, duration: 1.2, ease: "power3.out" });
      gsap.to(motion.current, { px: x, py: y, duration: 1.2, ease: "power3.out", onUpdate: applyCan });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        { desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" },
        (c) => {
          const desktop = c.conditions?.desktop;
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: wrap.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.8,
              onUpdate: (self) => {
                motion.current.scroll = self.progress * Math.PI * 4;
                applyCan();
              },
            },
          });
          gsap.set(can.current, { xPercent: 0, rotate: 12, scale: 1 });
          tl.to(can.current, {
            x: desktop ? "22vw" : "18vw",
            rotate: 0,
            scale: desktop ? 0.82 : 0.6,
            y: desktop ? "4vh" : "18vh",
            duration: 100,
            ease: "none",
          })
            .to(can.current, { duration: 20 })
            .to(can.current, { x: 0, y: "4vh", scale: desktop ? 1.4 : 1, duration: 100, ease: "none" });
        },
      );

      gsap.to(tilt.current, {
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: wrap.current, start: "bottom bottom", end: "bottom 55%", scrub: true },
      });

      gsap.utils.toArray<HTMLElement>(".fw").forEach((w) => {
        gsap.fromTo(
          w,
          { opacity: 0.18 },
          { opacity: 1, ease: "none", scrollTrigger: { trigger: w, start: "top 85%", end: "top 55%", scrub: true } },
        );
      });
      gsap.utils.toArray<HTMLElement>(".blob").forEach((b, i) => {
        gsap.from(b, {
          scale: 0.4,
          opacity: 0,
          rotate: i % 2 ? 12 : -12,
          ease: "back.out(1.6)",
          duration: 1,
          scrollTrigger: { trigger: b, start: "top 85%" },
        });
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrap} className="relative" id="top">
      {/* HERO */}
      <section
        className="relative h-[100svh] min-h-[640px] overflow-hidden transition-colors duration-1000"
        style={{ backgroundColor: f.bg }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          key={f.id}
          className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
          aria-hidden
        >
          <div className="flex font-display font-extrabold leading-none" style={{ color: f.accent, fontSize: f.word.length > 6 ? "19vw" : "25vw" }}>
            {f.word.split("").map((l, i) => (
              <span key={i} className="inline-block animate-[rise_.9s_cubic-bezier(.2,.8,.2,1)_both]" style={{ animationDelay: `${i * 0.05}s` }}>
                {l}
              </span>
            ))}
          </div>
        </div>

        <Ink name="hibiscus" className="float absolute left-[6%] top-[16%] h-24 w-24 md:h-32 md:w-32 transition-colors duration-1000" style={{ color: f.accent, ["--r" as string]: "-12deg" }} />
        <Ink name="maracuya" className="float absolute right-[30%] bottom-[16%] h-20 w-20 md:h-28 md:w-28 transition-colors duration-1000" style={{ color: f.accent, animationDelay: "-2s", ["--r" as string]: "10deg" }} />
        <Ink name="passionflower" className="float absolute right-[8%] top-[46%] hidden h-24 w-24 md:block transition-colors duration-1000" style={{ color: f.accent, animationDelay: "-4s" }} />

        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 pb-8 pt-24 md:px-8">
          <div className="flex items-start justify-between">
            <p className="eyebrow !text-ink/70">
              {f.index} / 0{flavors.length} &nbsp; Kombucha {f.name}
            </p>
            <dl className="hidden w-64 text-[12px] md:block">
              {f.stats.map((s) => (
                <div key={s.label} className="flex justify-between border-t border-ink/30 py-2">
                  <dt>{s.label}</dt>
                  <dd className="font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="relative z-30 max-w-md">
              <h1 className="font-display text-[44px] font-bold leading-[0.95] md:text-[64px]">
                Una bebida viva, con alma botánica.
              </h1>
              <p className="mt-4 max-w-sm text-[15px] text-ink/75">
                Kombucha artesanal de Tarrazú con {f.botanicals[0].name.toLowerCase()}, {f.botanicals[1].name.toLowerCase()} y adaptógenos. Sin pasteurizar, como debe ser.
              </p>
              <a
                href="#tienda"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm text-paper transition-transform hover:scale-[1.03]"
              >
                Comprar el 6-pack <span>→</span>
              </a>
            </div>
            <div className="relative z-30 hidden items-center gap-6 md:flex">
              <div className="flex gap-2">
                {flavors.map((fl, i) => (
                  <button
                    key={fl.id}
                    aria-label={fl.name}
                    onClick={() => setIdx(i)}
                    className={`h-3 w-3 rounded-full border border-ink/40 transition-transform ${i === idx ? "scale-125" : ""}`}
                    style={{ backgroundColor: fl.accent }}
                  />
                ))}
              </div>
              <span className="text-[12px]">Desliza para descubrir ↓</span>
            </div>
          </div>
        </div>
      </section>

      {/* FORMULA */}
      <section className="relative h-[120vh] bg-cream">
        <Bubbles />
        <div className="sticky top-0 mx-auto flex h-screen max-w-[1440px] items-center px-5 md:px-8">
          <div className="relative z-30 max-w-xl pt-10 md:pt-0">
            <p className="eyebrow">La fórmula</p>
            <h2 className="font-display mt-4 text-[48px] font-bold leading-[0.92] md:text-[76px]">
              Menos azúcar.
              <br />
              Más vida.
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-snug md:text-[19px]">
              {formula.split(" ").map((w, i) => (
                <span key={i} className="fw">
                  {w}{" "}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* TASTING */}
      <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-paper">
        <div className="absolute inset-x-0 top-20 z-30 text-center md:top-24">
          <p className="eyebrow">Notas de cata</p>
          <h2 className="font-display mt-3 text-[36px] font-medium md:text-[52px]">Sabe a lo que es.</h2>
        </div>
        {notes[f.id].map((n, i) => (
          <div
            key={n.t}
            className={`blob absolute z-30 flex aspect-[1.15] w-[38vw] max-w-[250px] flex-col items-center justify-center p-4 text-center md:p-6 ${["left-[3%] top-[30%] md:left-[13%] md:top-[24%]", "right-[3%] top-[30%] md:right-[13%] md:top-[24%]", "left-[3%] bottom-[16%] md:left-[16%] md:bottom-[14%]", "right-[3%] bottom-[16%] md:right-[16%] md:bottom-[14%]"][i]}`}
            style={{
              backgroundColor: n.bg,
              borderRadius: ["58% 42% 50% 50% / 52% 48% 52% 48%", "45% 55% 42% 58% / 50% 46% 54% 50%", "52% 48% 60% 40% / 44% 56% 44% 56%", "40% 60% 48% 52% / 58% 42% 58% 42%"][i],
            }}
          >
            <Ink name={n.ink} className={`absolute h-14 w-14 md:h-20 md:w-20 ${i % 2 ? "-right-4 -top-6" : "-left-6 -top-4"}`} style={{ color: f.accent }} />
            <h3 className="font-display text-xl font-bold md:text-[28px]">{n.t}</h3>
            <p className="mt-1 max-w-[170px] text-[11px] leading-snug text-ink/70 md:text-[13px]">{n.d}</p>
          </div>
        ))}
        <div className="absolute bottom-6 left-1/2 flex w-[min(90vw,420px)] -translate-x-1/2 justify-between border-t border-ink/30 pt-3">
          {profileLabels.map((l, i) => (
            <div key={l} className="flex flex-col items-center gap-1">
              <span className="text-[9px] uppercase tracking-widest">{l}</span>
              <span className="flex gap-[3px]">
                {Array.from({ length: 5 }).map((_, k) => (
                  <i
                    key={k}
                    className="h-[6px] w-[6px] rounded-full border border-ink"
                    style={{ backgroundColor: k < profile[f.id][i] ? "var(--color-ink)" : "transparent" }}
                  />
                ))}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SHARED CAN */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-clip">
        <div className="sticky top-0 flex h-[100svh] items-center justify-center">
          <div ref={can} className="relative h-[74vh] max-h-[720px] min-h-[440px] aspect-[510/1402]">
            <div ref={tilt} className="relative h-full w-full">
              <Can3D state={canState} alt={`Lata Alma Pura ${f.name}`} className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bubbles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 26 }).map((_, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full border border-ink/15 bg-white/40"
          style={{
            left: `${(i * 37) % 100}%`,
            width: 6 + ((i * 7) % 18),
            height: 6 + ((i * 7) % 18),
            animation: `bubble ${8 + (i % 6) * 2}s linear ${-i * 1.3}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
