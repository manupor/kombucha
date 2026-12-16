"use client";
import Link from "next/link";
import { useState } from "react";
import { faqs } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="preguntas" className="relative z-10 bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 md:grid-cols-[1fr_1.4fr] md:px-8">
        <h2 className="font-display text-[40px] font-medium leading-none md:text-[56px]">Preguntas frecuentes</h2>
        <ul className="border-b border-ink/25">
          {faqs.map((f, i) => (
            <li key={f.q} className="border-t border-ink/25">
              <h3>
                <button
                  id={`faq-q-${i}`}
                  aria-expanded={open === i}
                  aria-controls={`faq-a-${i}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span className="font-display text-[18px] font-medium md:text-[20px]">{f.q}</span>
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink text-sm transition-transform ${open === i ? "rotate-45" : ""}`} aria-hidden>+</span>
                </button>
              </h3>
              <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-[14px] text-ink/70 md:text-[15px]">
                  {f.link ? (
                    <>
                      {f.a.replace("Encuéntranos.", "")}
                      <Link href={f.link} className="underline underline-offset-4">Encuéntranos</Link>.
                    </>
                  ) : (
                    f.a
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
