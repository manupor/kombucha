"use client";
import { useState } from "react";
import { flavors } from "@/lib/content";
import Ink from "./Ink";

export default function Ingredients() {
  const [i, setI] = useState(0);
  const f = flavors[i];
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:grid-cols-2 md:px-8">
        <div>
          <p className="eyebrow">Ingredientes</p>
          <h2 className="font-display mt-4 text-[44px] font-medium leading-[0.95] md:text-[64px]">
            Cinco botánicos. Eso es toda la lata.
          </h2>
          <p className="mt-6 max-w-sm text-[15px] text-ink/70">
            Cada planta está ahí por una razón. La escribimos en la etiqueta porque nosotros también querríamos saberlo.
          </p>
          <div className="mt-8 inline-flex rounded-full border border-ink/20 p-1">
            {flavors.map((fl, k) => (
              <button
                key={fl.id}
                onClick={() => setI(k)}
                className={`rounded-full px-4 py-2 text-[13px] transition-colors ${k === i ? "text-paper" : ""}`}
                style={{ backgroundColor: k === i ? fl.accent : "transparent" }}
              >
                {fl.name}
              </button>
            ))}
          </div>
          <p className="mt-8 max-w-md text-[12px] leading-relaxed text-ink/60">
            <span className="font-semibold text-ink">Ingredientes: </span>
            {f.ingredients}
          </p>
        </div>
        <ul className="border-b border-ink/25">
          {f.botanicals.map((b) => (
            <li key={f.id + b.name} className="group grid grid-cols-[56px_1fr_auto] items-center gap-4 border-t border-ink/25 py-5 animate-[rise_.6s_ease_both]">
              <Ink name={b.ink} className="h-12 w-12 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" style={{ color: f.accent }} />
              <div>
                <h3 className="font-display text-[22px] font-medium md:text-[26px]">{b.name}</h3>
                {b.latin && <p className="text-[12px] italic text-ink/60">{b.latin}</p>}
              </div>
              <span className="text-right text-[12px] font-semibold">{b.benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
