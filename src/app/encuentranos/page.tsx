import type { Metadata } from "next";
import Link from "next/link";
import { contact, stockists } from "@/lib/content";
import Directory from "@/components/Directory";
import Ink from "@/components/Ink";
import { Rise } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Encuéntranos",
  description: "Descubre los lugares donde puedes disfrutar de nuestras creaciones.",
};

export default function Encuentranos() {
  return (
    <main>
      <section id="directorio" className="relative overflow-hidden bg-[#F8D7B4] pb-20 pt-32 md:pb-28 md:pt-40">
        <Ink name="sloth" className="float absolute right-[6%] top-[14%] h-20 w-20 md:h-32 md:w-32" style={{ color: "#E07A3C" }} />
        <Ink name="hibiscus" className="float absolute left-[46%] top-[20%] hidden h-20 w-20 md:block" style={{ color: "#A0184E", animationDelay: "-3s" }} />
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
          <Rise>
            <h1 className="font-display max-w-4xl text-[54px] font-bold leading-[0.9] md:text-[110px]">Alma Pura, cerca de ti.</h1>
            <p className="mt-5 max-w-lg text-[16px] text-ink/75 md:text-[19px]">Descubre los lugares donde puedes disfrutar de nuestras creaciones.</p>
          </Rise>
          <div className="mt-12 md:mt-16">
            {stockists.length ? (
              <Directory items={stockists} />
            ) : (
              <Rise>
                <div className="flex flex-col items-start gap-6 rounded-3xl bg-paper/70 p-8 backdrop-blur md:flex-row md:items-center md:p-12">
                  <Ink name="volcano" className="h-16 w-16 shrink-0 md:h-20 md:w-20" style={{ color: "#E07A3C" }} />
                  <p className="font-display text-[26px] font-medium leading-[1.05] md:text-[40px]">Pronto en hoteles, restaurantes y tiendas de Costa Rica</p>
                </div>
              </Rise>
            )}
          </div>
        </div>
      </section>

      <section id="alianzas" className="relative z-10 overflow-hidden bg-ink py-24 text-cream md:py-36">
        <Ink name="jaguar" className="float absolute -right-6 bottom-10 h-40 w-40 opacity-90 md:right-[8%] md:h-56 md:w-56" style={{ color: "var(--color-gold)" }} ink="#1b1a16" />
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
          <Rise className="max-w-3xl">
            <h2 className="font-display text-[48px] font-bold leading-[0.92] md:text-[96px]">Compartamos la esencia.</h2>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-cream/75 md:text-[19px]">
              Nos inspira encontrar espacios que comparten nuestra sensibilidad por la naturaleza, la calidad y el arte. Si sientes que Alma Pura tiene un lugar en el tuyo, nos encantará conocerte.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link href="/contacto?tipo=espacio" className="inline-flex items-center gap-3 rounded-full bg-cream px-7 py-3.5 text-[15px] text-ink transition-transform hover:scale-[1.03]">
                Conectemos <span aria-hidden>→</span>
              </Link>
              {contact.whatsapp && (
                <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-[14px] text-cream/70 underline-offset-4 hover:text-cream hover:underline">
                  WhatsApp
                </a>
              )}
            </div>
          </Rise>
        </div>
      </section>
    </main>
  );
}
