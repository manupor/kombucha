"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { t: "Cosechado", d: "Flores, frutas y hojas de productores de Tarrazú y la Zona de los Santos, recogidas por encargo.", img: "/img/scene-volcano.jpg" },
  { t: "Fermentado", d: "Té y cáscara de café fermentan con un cultivo vivo de kombucha, en lotes pequeños y sin prisa.", img: "/img/scene-mushroom.jpg" },
  { t: "Infusionado", d: "Sumamos los botánicos y hongos funcionales en frío, para que no pierdan nada en el camino.", img: "/img/scene-toucan.jpg" },
  { t: "Envasado en frío", d: "No pasteurizada. Se envasa y se mantiene a 4 °C, para que la bebida que abrís siga viva.", img: "/img/scene-sloth.jpg" },
];

export default function Process() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(1);
  const [p, setP] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const dist = () => track.current!.scrollWidth - window.innerWidth + 40;
      gsap.to(track.current, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: sec.current,
          start: "top top",
          end: () => "+=" + dist(),
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            setP(s.progress);
            setN(Math.min(steps.length, Math.floor(s.progress * steps.length) + 1));
          },
        },
      });
    }, sec);
    return () => ctx.revert();
  }, []);

  return (
    <section id="proceso" ref={sec} className="relative h-screen overflow-hidden bg-cream">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 md:px-8">
        <p className="eyebrow">Proceso</p>
        <div className="mt-3 flex items-end justify-between">
          <h2 className="font-display max-w-xl text-[36px] font-medium leading-[0.98] md:text-[52px]">
            De la finca a la lata, sin atajos.
          </h2>
          <span className="text-[12px]">0{n} / 0{steps.length}</span>
        </div>
        <div className="mt-6 h-px w-full bg-ink/15">
          <div className="h-px bg-ink" style={{ width: `${Math.max(p, 0.08) * 100}%` }} />
        </div>
      </div>
      <div ref={track} className="mt-8 flex w-max gap-5 pl-5 md:pl-8">
        {steps.map((s, i) => (
          <article key={s.t} className="w-[78vw] md:w-[34vw]">
            <div className="aspect-[4/3] overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt={s.t} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-[11px] text-ink/60">0{i + 1}</span>
              <h3 className="font-display text-[24px] font-medium">{s.t}</h3>
            </div>
            <p className="mt-1 max-w-sm text-[13px] text-ink/70">{s.d}</p>
          </article>
        ))}
        <div className="w-[10vw]" />
      </div>
    </section>
  );
}
