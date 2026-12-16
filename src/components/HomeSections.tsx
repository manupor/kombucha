import Link from "next/link";
import { origin } from "@/lib/content";
import Gallery from "./Gallery";
import Ink from "./Ink";
import Logo from "./Logo";
import { Rise, Words } from "./Reveal";

const marks = ["jaguar", "hibiscus", "hummingbird", "maracuya", "sloth", "mushroom", "volcano", "passionflower", "turtle", "cacao"];

export function Origin() {
  return (
    <Gallery
      heading="Inspirada en la biodiversidad de Costa Rica."
      intro="Una tierra donde la vida se expresa en infinitas formas, colores, aromas y sabores."
      items={origin}
    />
  );
}

export function FindUs() {
  return (
    <section className="relative z-10 overflow-hidden bg-ink py-24 text-cream md:py-32">
      <div className="mx-auto grid max-w-[1440px] items-end gap-10 px-5 md:grid-cols-[1.3fr_1fr] md:px-8">
        <Rise>
          <h2 className="font-display text-[48px] font-bold leading-[0.92] md:text-[88px]">Compartamos la esencia.</h2>
          <p className="mt-5 max-w-md text-[15px] text-cream/70 md:text-[17px]">Descubre los espacios donde Alma Pura está presente.</p>
        </Rise>
        <Rise className="flex flex-wrap gap-3 md:justify-end">
          <Link href="/encuentranos#directorio" className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-[14px] text-ink transition-transform hover:scale-[1.03]">
            Dónde encontrarnos <span aria-hidden>→</span>
          </Link>
          <Link href="/encuentranos#alianzas" className="inline-flex items-center gap-2 rounded-full border border-cream/50 px-6 py-3 text-[14px] transition-colors hover:bg-cream hover:text-ink">
            Alianzas <span aria-hidden>→</span>
          </Link>
        </Rise>
      </div>
      <div className="mt-20 overflow-hidden" aria-hidden>
        <div className="marquee flex w-max gap-8">
          {Array.from({ length: 3 }).flatMap((_, k) =>
            marks.map((m) => <Ink key={k + m} name={m} className="h-20 w-20 md:h-24 md:w-24" style={{ color: "var(--color-gold)" }} ink="#1b1a16" />),
          )}
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="relative z-10 overflow-hidden bg-cream py-28 text-center md:py-40">
      <Ink name="hibiscus" className="float absolute left-[6%] top-[4%] h-14 w-14 md:top-[14%] md:h-24 md:w-24" style={{ color: "#A0184E" }} />
      <Ink name="maracuya" className="float absolute bottom-[4%] right-[7%] h-14 w-14 md:bottom-[12%] md:h-24 md:w-24" style={{ color: "#E07A3C", animationDelay: "-3s" }} />
      <div className="mx-auto max-w-4xl px-6">
        <p className="font-display text-[34px] font-medium leading-[1.02] md:text-[60px]">
          <Words text="La misma vida que florece en la naturaleza florece en ti." />
        </p>
        <Rise className="mt-14 flex flex-col items-center">
          <Logo className="w-[min(70vw,360px)]" color="var(--color-gold)" />
          <p className="mt-6 text-[12px] uppercase tracking-[0.3em] text-ink/70 md:text-[13px]">Nutrir la vida. Honrar la tierra.</p>
        </Rise>
      </div>
    </section>
  );
}
