import type { Metadata } from "next";
import { flavors } from "@/lib/content";
import FlavorPanels from "@/components/FlavorPanels";
import Faq from "@/components/Faq";
import Ink from "@/components/Ink";
import { Rise } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Nuestra colección",
  description: "Dos creaciones inspiradas en la naturaleza y en diferentes dimensiones del bienestar.",
};

export default function Coleccion() {
  return (
    <main>
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-cream pb-14 pt-28 md:min-h-[86svh] md:pb-20">
        <Ink name="hibiscus" className="float absolute left-[8%] top-[18%] h-16 w-16 md:h-24 md:w-24" style={{ color: flavors[0].accent }} />
        <Ink name="maracuya" className="float absolute right-[10%] top-[26%] h-16 w-16 md:h-24 md:w-24" style={{ color: flavors[1].accent, animationDelay: "-3s" }} />
        <div className="pointer-events-none absolute inset-x-0 top-[22%] flex justify-center gap-[2vw] md:top-[12%]" aria-hidden>
          {flavors.map((f, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={f.id} src={f.can} alt="" className={`float h-[34svh] drop-shadow-[0_30px_30px_rgba(27,26,22,0.25)] md:h-[46vh] ${i ? "rotate-6" : "-rotate-6"}`} style={{ ["--r" as string]: i ? "6deg" : "-6deg", animationDelay: `${-i * 3}s` }} />
          ))}
        </div>
        <Rise className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-8">
          <h1 className="font-display text-[56px] font-bold leading-[0.9] md:text-[120px]">Nuestra colección</h1>
          <p className="mt-4 max-w-lg text-[16px] leading-snug text-ink/75 md:text-[19px]">
            Dos creaciones inspiradas en la naturaleza y en diferentes dimensiones del bienestar.
          </p>
        </Rise>
      </section>
      <FlavorPanels />
      <Faq />
    </main>
  );
}
