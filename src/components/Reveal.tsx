"use client";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Words({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".fw").forEach((w) => {
        gsap.fromTo(w, { opacity: 0.18 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: w, start: "top 88%", end: "top 60%", scrub: true } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <span ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="fw">
          {w}{" "}
        </span>
      ))}
    </span>
  );
}

export function Rise({ children, className = "", stagger = 0.08 }: { children: ReactNode; className?: string; stagger?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.children, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger,
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      });
    }, ref);
    return () => ctx.revert();
  }, [stagger]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
