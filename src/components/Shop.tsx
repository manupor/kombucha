"use client";
import { flavors } from "@/lib/content";
import { addToCart } from "./cart";

const products = [
  { name: flavors[0].name, meta: "₡14 000 · 6 latas", imgs: [flavors[0].can], bg: flavors[0].soft },
  { name: flavors[1].name, meta: "₡14 000 · 6 latas", imgs: [flavors[1].can], bg: flavors[1].soft },
  { name: "Pack mixto", meta: "₡27 000 · 12 latas", imgs: [flavors[0].can, flavors[1].can], bg: "#F4EFE4" },
];

export default function Shop() {
  return (
    <section id="tienda" className="relative z-10 bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-[40px] font-medium md:text-[56px]">Elegí tu alma.</h2>
          <a href="#tienda" className="text-[13px] underline-offset-4 hover:underline">Todos los packs →</a>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {products.map((p) => (
            <article key={p.name} className="group flex flex-col items-center rounded-2xl p-8 text-center" style={{ backgroundColor: p.bg }}>
              <div className="flex h-72 items-end justify-center">
                {p.imgs.map((src, k) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src}
                    src={src}
                    alt={p.name}
                    className={`h-64 drop-shadow-[0_20px_24px_rgba(27,26,22,0.25)] transition-transform duration-500 group-hover:-translate-y-3 ${p.imgs.length > 1 ? (k ? "-ml-6 rotate-6 group-hover:rotate-12" : "-rotate-6 group-hover:-rotate-12") : "group-hover:rotate-3"}`}
                  />
                ))}
              </div>
              <h3 className="font-display mt-6 text-[22px] font-medium">{p.name}</h3>
              <div className="mt-3 flex items-center gap-4">
                <span className="text-[13px] text-ink/70">{p.meta}</span>
                <button onClick={() => addToCart(1)} className="rounded-full bg-ink px-5 py-2 text-[13px] text-paper transition-transform active:scale-95">
                  Agregar
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
