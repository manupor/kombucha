"use client";
import { useState } from "react";
import { contact } from "@/lib/content";

const faqs = [
  { q: "¿Qué es la kombucha?", a: "Es té endulzado que se fermenta con un cultivo vivo de bacterias y levaduras. El resultado es una bebida ácida, burbujeante y llena de probióticos." },
  { q: "¿Por qué hay que mantenerla fría?", a: "Porque no está pasteurizada: el cultivo sigue vivo dentro de la lata. Mantenerla a 4 °C conserva su sabor y sus probióticos." },
  { q: "¿Qué son los adaptógenos?", a: "Plantas y hongos, como la cola de pavo y la melena de león, que tradicionalmente se usan para acompañar el equilibrio del cuerpo frente al estrés." },
  { q: "¿Cuánta azúcar tiene?", a: "Usamos azúcar orgánica, que alimenta la fermentación. Una lata tiene entre 78 y 88 kcal, según el sabor." },
  { q: "¿Hacen envíos?", a: "Sí, enviamos dentro de Costa Rica. Escribinos y coordinamos la entrega, siempre en frío." },
  { q: "¿Puedo vender Alma Pura en mi negocio?", a: "¡Claro! Contanos sobre tu café, tienda o restaurante y te respondemos en dos días hábiles." },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative z-10 bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 md:grid-cols-[1fr_1.4fr] md:px-8">
        <div>
          <p className="eyebrow">Preguntas</p>
          <h2 className="font-display mt-4 text-[44px] font-medium leading-none md:text-[56px]">Buenas preguntas.</h2>
          <p className="mt-4 text-[13px]">
            ¿Algo más? <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
        <ul className="border-b border-ink/25">
          {faqs.map((f, i) => (
            <li key={f.q} className="border-t border-ink/25">
              <button className="flex w-full items-center justify-between py-5 text-left" onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="font-display text-[18px] font-medium md:text-[20px]">{f.q}</span>
                <span className={`grid h-6 w-6 place-items-center rounded-full border border-ink text-sm transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-[14px] text-ink/70">{f.a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
