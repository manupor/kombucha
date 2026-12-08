"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { flavors } from "@/lib/content";
import Ink from "./Ink";
import Can3D, { type CanState } from "./Can3D";

gsap.registerPlugin(ScrollTrigger);

export default function FlavorPanels() {
  const root = useRef<HTMLDivElement>(null);
  const cans = useRef(flavors.map((_, i) => ({ current: { spin: -Math.PI, tilt: 0.05, idx: i } as CanState })));
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".fp").forEach((p, i) => {
        const can = p.querySelector(".fp-can");
        const word = p.querySelector(".fp-word");
        gsap.fromTo(can, { y: 160, rotate: -4 }, { y: -40, rotate: 14, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true } });
        ScrollTrigger.create({
          trigger: p,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            cans.current[i].current.spin = (self.progress - 0.5) * Math.PI * 2;
          },
        });
        gsap.fromTo(word, { xPercent: 8 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div id="sabores" ref={root}>
      {flavors.map((f, i) => (
        <section key={f.id} className="fp sticky top-0 h-[100svh] min-h-[620px] overflow-hidden" style={{ backgroundColor: f.bg }}>
          <div className="absolute left-1/2 top-24 flex -translate-x-1/2 gap-1.5">
            {flavors.map((_, k) => (
              <i key={k} className={`h-1.5 rounded-full bg-ink/70 ${k === i ? "w-6" : "w-1.5 opacity-40"}`} />
            ))}
          </div>
          <div className="fp-word pointer-events-none absolute inset-0 flex items-center justify-center select-none font-display font-extrabold leading-none" style={{ color: f.accent, fontSize: f.word.length > 6 ? "20vw" : "26vw" }} aria-hidden>
            {f.word}
          </div>
          <Ink name={f.botanicals[0].ink} className="float absolute left-[38%] top-[18%] h-24 w-24 md:h-28 md:w-28" style={{ color: f.accent }} />
          <Ink name={f.botanicals[1].ink} className="float absolute right-[30%] bottom-[12%] h-20 w-20" style={{ color: f.accent, animationDelay: "-3s" }} />
          <div className="relative mx-auto grid h-full max-w-[1440px] grid-cols-1 items-center px-5 md:grid-cols-[1fr_auto_1fr] md:px-8">
            <div className="z-10 order-2 max-w-sm md:order-1">
              <p className="eyebrow !text-ink/70">{f.index} / 0{flavors.length}</p>
              <h2 className="font-display mt-2 text-[40px] font-bold leading-none md:text-[48px]">{f.name}</h2>
              <p className="mt-3 text-[14px] text-ink/75">{f.tagline}</p>
              <a href="#tienda" className="mt-5 inline-flex rounded-full bg-ink px-5 py-2.5 text-[13px] text-paper">Lo quiero →</a>
            </div>
            <div className="fp-can z-10 order-1 mx-auto aspect-[510/1402] h-[46vh] md:order-2 md:h-[66vh]">
              <Can3D state={cans.current[i]} alt={`Lata ${f.name}`} className="h-full w-full" />
            </div>
            <dl className="z-10 order-3 hidden w-64 justify-self-end text-[12px] md:block">
              {f.stats.map((s) => (
                <div key={s.label} className="flex justify-between border-t border-ink/30 py-2">
                  <dt>{s.label}</dt>
                  <dd className="font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}
    </div>
  );
}
