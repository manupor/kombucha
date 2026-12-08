import Image from "next/image";

export default function Home() {
  return (
    <main className="flex h-[100svh] min-h-[480px] flex-col overflow-hidden bg-[#F4ECE2]">
      <h1 className="sr-only">Alma Pura Kombucha — Página en construcción</h1>
      <div className="flex min-h-0 flex-1 items-center justify-center px-6 pt-8 md:pt-4">
        <Image
          src="/img/construccion-logo.webp"
          alt="Alma Pura Kombucha — Página en construcción"
          width={1216}
          height={539}
          priority
          className="h-auto max-h-full w-[88vw] object-contain md:w-[min(64vw,90vh)]"
        />
      </div>
      <div className="relative h-[46svh] w-full shrink-0 md:h-[48vh]">
        <Image
          src="/img/construccion-ilustracion.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>
    </main>
  );
}
