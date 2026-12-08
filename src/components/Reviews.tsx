const reviews = [
  { q: "La primera kombucha que compro dos veces en una semana. La de jamaica sabe a jamaica de verdad.", n: "María F.", c: "Escazú", bg: "#F7E0A0", r: -4, pos: "md:left-[4%] md:top-[6%]" },
  { q: "Por fin algo para poner en la mesa que no es una bomba de azúcar ni un agua triste.", n: "Andrés V., Café Altura", c: "San Marcos de Tarrazú", bg: "#F2C2A8", r: 3, pos: "md:right-[8%] md:top-0" },
  { q: "La de mango con un gallo pinto es de lo mejor que me ha pasado. No acepto preguntas.", n: "Daniela R.", c: "Heredia", bg: "#EFC3CF", r: -2, pos: "md:left-[26%] md:bottom-[8%]" },
  { q: "Jamaica bien fría después de surfear es toda la razón por la que surfeo.", n: "Priscilla S.", c: "Nosara", bg: "#CFE3D3", r: 4, pos: "md:right-[22%] md:bottom-[2%]" },
];

export default function Reviews() {
  return (
    <section className="relative z-10 overflow-hidden bg-cream pb-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <p className="eyebrow">4,9 / 5 de más de 300 reseñas</p>
      </div>
      <div className="relative mt-8 md:h-[640px]">
        <div className="pointer-events-none absolute inset-0 hidden items-center overflow-hidden md:flex" aria-hidden>
          <div className="marquee flex w-max whitespace-nowrap font-display text-[180px] font-bold text-[#E7DCC5]">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className="pr-16">Gente con alma ✳ Gente con alma ✳</span>
            ))}
          </div>
        </div>
        <div className="grid gap-5 px-5 md:block md:px-0">
          {reviews.map((r) => (
            <figure
              key={r.n}
              className={`relative w-full max-w-[300px] rounded-xl p-5 shadow-[0_20px_40px_-20px_rgba(27,26,22,0.35)] transition-transform duration-300 hover:-translate-y-2 md:absolute ${r.pos}`}
              style={{ backgroundColor: r.bg, rotate: `${r.r}deg` }}
            >
              <div className="text-[12px] tracking-widest">★★★★★</div>
              <blockquote className="font-display mt-2 text-[19px] font-medium leading-snug">“{r.q}”</blockquote>
              <figcaption className="mt-3 text-[11px] text-ink/70">
                <b className="text-ink">{r.n}</b> · {r.c}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
