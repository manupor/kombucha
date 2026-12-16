import type { Metadata } from "next";
import Link from "next/link";
import { expressions } from "@/lib/content";
import Gallery from "@/components/Gallery";
import Ink from "@/components/Ink";
import { Rise, Words } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Nuestra esencia",
  description: "Creemos que toda la vida está conectada. Alma Pura nace para expresar esa conexión.",
};

export default function Esencia() {
  return (
    <main>
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#CFE3D3] pb-16 pt-28">
        <Ink name="passionflower" className="float absolute right-[8%] top-[16%] h-20 w-20 md:h-32 md:w-32" style={{ color: "#2F5D46" }} />
        <Ink name="mushroom" className="float absolute bottom-[10%] left-[6%] h-16 w-16 md:h-24 md:w-24" style={{ color: "#2F5D46", animationDelay: "-3s" }} />
        <Ink name="hummingbird" className="float absolute bottom-[18%] right-[18%] hidden h-24 w-24 md:block" style={{ color: "#2F5D46", animationDelay: "-5s" }} />
        <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-8">
          <Rise>
            <h1 className="font-display max-w-5xl text-[54px] font-bold leading-[0.9] md:text-[120px]">Reconectar con lo esencial.</h1>
          </Rise>
          <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-[1fr_1fr] md:gap-16">
            <p className="font-display max-w-xl text-[22px] font-medium leading-[1.15] md:text-[30px]">
              <Words text="Creemos que toda la vida está conectada. Que la misma inteligencia que hace germinar una semilla, florecer un bosque y transformar la naturaleza también habita en nosotros." />
            </p>
            <Rise className="self-end">
              <p className="text-[16px] font-medium md:text-[19px]">Alma Pura nace para expresar esa conexión.</p>
            </Rise>
          </div>
        </div>
      </section>

      <Gallery
        heading="Cinco expresiones. Una esencia."
        className="bg-paper"
        items={expressions.map((e) => ({ img: e.img || undefined, alt: e.alt, title: e.t, sub: e.k, text: e.d, fill: e.img ? undefined : "#E9B94A" }))}
      />

      <section className="relative z-10 overflow-hidden bg-cream py-28 text-center md:py-40">
        <Ink name="flower2" className="float absolute left-[8%] top-[18%] h-16 w-16 md:h-24 md:w-24" style={{ color: "var(--color-gold)" }} />
        <Ink name="turtle" className="float absolute bottom-[14%] right-[8%] h-16 w-16 md:h-24 md:w-24" style={{ color: "var(--color-gold)", animationDelay: "-3s" }} />
        <div className="mx-auto max-w-4xl px-6">
          <Rise>
            <h2 className="font-display text-[42px] font-bold leading-[0.95] md:text-[76px]">Crear con amor. Vivir con gratitud.</h2>
            <p className="mx-auto mt-6 max-w-xl text-[16px] text-ink/75 md:text-[19px]">
              Inspirar una conexión más profunda con nuestra esencia, con la naturaleza y con la vida.
            </p>
          </Rise>
          <p className="font-display mt-16 text-[28px] font-medium leading-[1.05] md:text-[44px]">
            <Words text="Somos naturaleza. Somos vida. Somos creación." />
          </p>
          <Link href="/coleccion" className="mt-12 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm text-paper transition-transform hover:scale-[1.03]">
            Descubre la colección <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
