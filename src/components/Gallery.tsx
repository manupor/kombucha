"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type GalleryItem = { img?: string; alt?: string; title?: string; sub?: string; text?: string; fill?: string };

export default function Gallery({
  id,
  heading,
  intro,
  items,
  className = "bg-cream",
}: {
  id?: string;
  heading: ReactNode;
  intro?: ReactNode;
  items: GalleryItem[];
  className?: string;
}) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(1);
  const [p, setP] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const dist = () => Math.max(0, track.current!.scrollWidth - window.innerWidth + 40);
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
            setN(Math.min(items.length, Math.floor(s.progress * items.length) + 1));
          },
        },
      });
    }, sec);
    return () => ctx.revert();
  }, [items.length]);

  return (
    <section id={id} ref={sec} className={`relative z-10 flex h-[100svh] min-h-[620px] flex-col overflow-hidden ${className}`}>
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-20 md:px-8 md:pt-24">
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-[32px] font-medium leading-[0.98] md:text-[52px]">{heading}</h2>
            {intro && <p className="mt-3 max-w-lg text-[14px] leading-snug text-ink/70 md:text-[16px]">{intro}</p>}
          </div>
          <span className="shrink-0 text-[12px] tabular-nums">
            0{n} / 0{items.length}
          </span>
        </div>
        <div className="mt-5 h-px w-full bg-ink/15 md:mt-6">
          <div className="h-px bg-ink" style={{ width: `${Math.max(p, 0.08) * 100}%` }} />
        </div>
      </div>
      <div ref={track} className="mt-6 flex min-h-0 flex-1 w-max gap-5 pb-8 pl-5 md:mt-8 md:pl-8">
        {items.map((s, i) => (
          <article key={i} className="flex w-[78vw] flex-col md:w-[34vw]">
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl md:max-h-[60vh]" style={{ backgroundColor: s.fill }}>
              {s.img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.img} alt={s.alt ?? ""} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              ) : (
                <Fizz />
              )}
            </div>
            {(s.title || s.text) && (
              <div className="shrink-0">
                <div className="mt-4 flex flex-wrap items-baseline gap-x-3">
                  <span className="text-[11px] text-ink/60">0{i + 1}</span>
                  <h3 className="font-display text-[22px] font-medium md:text-[26px]">{s.title}</h3>
                  {s.sub && <span className="text-[13px] text-ink/70">— {s.sub}</span>}
                </div>
                {s.text && <p className="mt-1 max-w-sm text-[13px] leading-snug text-ink/70 md:text-[14px]">{s.text}</p>}
              </div>
            )}
          </article>
        ))}
        <div className="w-[10vw] shrink-0" />
      </div>
    </section>
  );
}

function Fizz() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 34 }).map((_, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full border border-white/50 bg-white/25"
          style={{
            left: `${(i * 29) % 100}%`,
            width: 6 + ((i * 7) % 22),
            height: 6 + ((i * 7) % 22),
            animation: `bubble ${6 + (i % 5) * 2}s linear ${-i * 0.9}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
