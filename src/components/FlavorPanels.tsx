"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { flavors, flavorHref } from "@/lib/content";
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
    <div ref={root}>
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
          <Ink name={f.heroes[0].ink} className="float absolute left-[38%] top-[18%] hidden h-24 w-24 md:block md:h-28 md:w-28" style={{ color: f.accent }} />
          <Ink name={f.heroes[1].ink} className="float absolute right-[8%] top-[16%] h-16 w-16 md:right-[30%] md:top-auto md:bottom-[12%] md:h-20 md:w-20" style={{ color: f.accent, animationDelay: "-3s" }} />
          <div className="relative mx-auto grid h-full max-w-[1440px] grid-cols-1 content-center items-center gap-4 px-5 pb-6 pt-28 md:grid-cols-[1fr_auto_1fr] md:gap-0 md:px-8 md:pb-0 md:pt-0">
            <div className="z-10 order-2 max-w-sm md:order-1">
              <p className="eyebrow !text-ink/70">{f.index} / 0{flavors.length}</p>
              <h2 className="font-display mt-2 text-[36px] font-bold leading-none md:text-[48px]">{f.name}</h2>
              <p className="mt-2 text-[13px] font-medium tracking-wide" style={{ color: f.accent }}>{f.descriptors}</p>
              <p className="mt-3 text-[14px] leading-snug text-ink/75 md:text-[15px]">{f.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={flavorHref(f)} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] text-paper transition-transform hover:scale-[1.03]">
                  Descubre este sabor <span aria-hidden>→</span>
                </Link>
                <Link href="/encuentranos" className="inline-flex items-center rounded-full border border-ink/70 px-5 py-2.5 text-[13px] transition-colors hover:bg-ink hover:text-paper">
                  Encuéntranos
                </Link>
              </div>
            </div>
            <div className="fp-can z-10 order-1 mx-auto aspect-[510/1402] h-[46svh] md:order-2 md:h-[76vh]">
              <Can3D state={cans.current[i]} alt={`Lata ${f.name}`} className="h-full w-full" />
            </div>
            <div className="z-10 order-3 hidden justify-self-end md:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.scene} alt="" loading="lazy" className="aspect-[4/5] w-60 rounded-[999px_999px_24px_24px] object-cover shadow-[0_30px_60px_-30px_rgba(27,26,22,0.5)] lg:w-72" />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
