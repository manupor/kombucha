const posts = [
  { tag: "Origen", date: "12 nov 2026", t: "Los productores de la Zona de los Santos", img: "/img/scene-hummingbird.jpg" },
  { tag: "Ciencia", date: "28 oct 2026", t: "¿Qué significa que una bebida esté viva?", img: "/img/scene-fruits.jpg" },
  { tag: "Botánica", date: "07 oct 2026", t: "Cola de pavo y melena de león, explicados", img: "/img/scene-jaguar.jpg" },
];

export default function Journal() {
  return (
    <section id="journal" className="relative z-10 bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <p className="eyebrow">Journal</p>
        <div className="mt-3 flex items-end justify-between">
          <h2 className="font-display text-[40px] font-medium leading-none md:text-[56px]">Notas desde la finca.</h2>
          <a href="#journal" className="text-[13px]">Ver todo →</a>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <a key={p.t} href="#journal" className="group">
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.t} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-widest text-ink/60">
                {p.tag} · {p.date}
              </p>
              <h3 className="font-display mt-1 text-[22px] font-medium">{p.t}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
