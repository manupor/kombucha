"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { flavors, flavorHref, pillars } from "@/lib/content";
import Ink from "./Ink";
import Can3D, { type CanState } from "./Can3D";

gsap.registerPlugin(ScrollTrigger);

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
            x: desktop ? "22vw" : "28vw",
            rotate: 0,
            scale: desktop ? 0.82 : 0.5,
            y: desktop ? "4vh" : "20vh",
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
      {/* APERTURA */}
      <section
        className="relative h-[100svh] min-h-[640px] overflow-hidden transition-colors duration-1000"
        style={{ backgroundColor: f.bg }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div key={f.id} className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
          <h1 className="flex flex-col items-center font-display text-[33vw] font-extrabold leading-[0.82] md:flex-row md:text-[16vw] md:leading-none" style={{ color: f.accent }}>
            <span className="sr-only">ALMA PURA</span>
            {["ALMA", "PURA"].map((w, wi) => (
              <span key={w} aria-hidden className="flex md:mr-[0.25em] md:last:mr-0">
                {w.split("").map((l, i) => (
                  <span key={i} className="inline-block animate-[rise_.9s_cubic-bezier(.2,.8,.2,1)_both]" style={{ animationDelay: `${(wi * 5 + i) * 0.05}s` }}>
                    {l}
                  </span>
                ))}
              </span>
            ))}
          </h1>
        </div>

        <Ink name="hibiscus" className="float absolute left-[6%] top-[16%] h-24 w-24 md:h-32 md:w-32 transition-colors duration-1000" style={{ color: f.accent, ["--r" as string]: "-12deg" }} />
        <Ink name="maracuya" className="float absolute right-[30%] bottom-[16%] hidden h-20 w-20 md:block md:h-28 md:w-28 transition-colors duration-1000" style={{ color: f.accent, animationDelay: "-2s", ["--r" as string]: "10deg" }} />
        <Ink name="passionflower" className="float absolute right-[8%] top-[22%] h-16 w-16 md:top-[46%] md:h-24 md:w-24 transition-colors duration-1000" style={{ color: f.accent, animationDelay: "-4s" }} />

        <div aria-hidden className="absolute inset-x-0 bottom-0 z-[25] h-[46%] md:hidden transition-[background] duration-1000" style={{ background: `linear-gradient(to top, ${f.bg} 62%, transparent)` }} />
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-8 pt-24 md:px-8">
          <div className="flex items-end justify-between gap-6">
            <div className="relative z-30 max-w-md">
              <h2 className="font-display text-[44px] font-bold leading-[0.95] md:text-[68px]">A Living Drink.</h2>
              <p className="mt-4 max-w-sm text-[15px] leading-snug text-ink/80 md:text-[17px]">
                Kombucha artesanal con alma botánica y energía tropical.
              </p>
              <p className="mt-2 max-w-sm text-[13px] text-ink/65 md:text-[14px]">Nacida en Costa Rica. Inspirada en la naturaleza.</p>
              <Link
                href="/coleccion"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm text-paper transition-transform hover:scale-[1.03]"
              >
                Descubre la colección <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="relative z-30 hidden flex-col items-end gap-3 md:flex">
              <span className="text-[12px] font-medium transition-colors duration-700" style={{ color: f.accent }}>
                {f.index} / 0{flavors.length} · {f.name}
              </span>
              <div className="flex gap-2">
                {flavors.map((fl, i) => (
                  <button
                    key={fl.id}
                    aria-label={fl.name}
                    aria-pressed={i === idx}
                    onClick={() => setIdx(i)}
                    className={`h-3 w-3 rounded-full border border-ink/40 transition-transform ${i === idx ? "scale-125" : ""}`}
                    style={{ backgroundColor: fl.accent }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLECCIÓN */}
      <section className="relative h-[120vh] bg-cream">
        <Bubbles />
        <div className="sticky top-0 mx-auto flex h-screen max-w-[1440px] items-center px-5 md:px-8">
          <div className="relative z-30 w-full max-w-xl pt-10 md:pt-0">
            <h2 className="font-display text-[42px] font-bold leading-[0.95] md:text-[68px]">
              {"Dos expresiones de una misma esencia.".split(" ").map((w, i) => (
                <span key={i} className="fw">
                  {w}{" "}
                </span>
              ))}
            </h2>
            <ul className="mt-8 max-w-[58%] border-b border-ink/20 md:mt-10 md:max-w-md">
              {flavors.map((fl, i) => (
                <li key={fl.id} className="border-t border-ink/20" onMouseEnter={() => { setIdx(i); setPaused(true); }} onMouseLeave={() => setPaused(false)}>
                  <Link href={flavorHref(fl)} onFocus={() => setIdx(i)} className="group block py-4 md:py-5">
                    <span className="flex items-center gap-3">
                      <i className={`h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-500 ${i === idx ? "scale-150" : ""}`} style={{ backgroundColor: fl.accent }} />
                      <span className="font-display text-[22px] font-semibold leading-tight md:text-[30px]">{fl.name}</span>
                    </span>
                    <span className="mt-1 block pl-[22px] text-[12px] tracking-wide text-ink/65 md:text-[13px]">{fl.descriptors}</span>
                    <span className="mt-2 inline-flex items-center gap-2 pl-[22px] text-[12px] font-medium underline-offset-4 group-hover:underline md:text-[13px]" style={{ color: fl.accent }}>
                      Descubre este sabor <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* DIFERENCIACIÓN */}
      <section className="relative h-[100svh] min-h-[680px] overflow-hidden bg-paper">
        <div className="absolute inset-x-0 top-20 z-30 px-5 text-center md:top-24">
          <h2 className="font-display text-[34px] font-medium leading-none md:text-[52px]">La inteligencia de la naturaleza.</h2>
        </div>
        {pillars.map((n, i) => (
          <div
            key={n.t}
            className={`blob absolute z-30 flex aspect-[1.1] w-[42vw] max-w-[260px] flex-col items-center justify-center p-4 text-center md:p-7 ${["left-[3%] top-[24%] md:left-[12%] md:top-[24%]", "right-[3%] top-[24%] md:right-[12%] md:top-[24%]", "left-[3%] bottom-[22%] md:left-[15%] md:bottom-[18%]", "right-[3%] bottom-[22%] md:right-[15%] md:bottom-[18%]"][i]}`}
            style={{
              backgroundColor: n.bg,
              borderRadius: ["58% 42% 50% 50% / 52% 48% 52% 48%", "45% 55% 42% 58% / 50% 46% 54% 50%", "52% 48% 60% 40% / 44% 56% 44% 56%", "40% 60% 48% 52% / 58% 42% 58% 42%"][i],
            }}
          >
            <Ink name={n.ink} className={`absolute h-12 w-12 md:h-20 md:w-20 ${i % 2 ? "-right-3 -top-5" : "-left-4 -top-3"}`} style={{ color: f.accent }} />
            <h3 className="font-display text-[17px] font-bold leading-[1.05] md:text-[24px]">{n.t}</h3>
            <p className="mt-1.5 max-w-[180px] text-[11px] leading-snug text-ink/70 md:text-[13px]">{n.d}</p>
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-6 z-30 flex flex-col items-center gap-3 px-5 text-center md:bottom-8">
          <p className="font-display text-[17px] font-medium md:text-[20px]">Ingredientes seleccionados con intención.</p>
          <Link href="/nuestra-esencia" className="inline-flex items-center gap-2 rounded-full border border-ink/80 bg-paper/80 px-5 py-2.5 text-[13px] backdrop-blur transition-colors hover:bg-ink hover:text-paper">
            Descubre nuestra esencia <span aria-hidden>→</span>
          </Link>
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
