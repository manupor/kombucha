import Link from "next/link";
import Ink from "@/components/Ink";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#F4C9D7] pt-16">
      <Ink name="sloth" className="float absolute right-[10%] top-[18%] h-24 w-24 md:h-36 md:w-36" style={{ color: "#A0184E" }} />
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-8">
        <p className="font-display text-[22vw] font-extrabold leading-none text-[#A0184E] md:text-[16vw]" aria-hidden>404</p>
        <h1 className="font-display text-[36px] font-bold leading-none md:text-[64px]">No encontramos esta página.</h1>
        <Link href="/coleccion" className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm text-paper transition-transform hover:scale-[1.03]">
          Volver a la colección <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}
