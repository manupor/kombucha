"use client";
import { useMemo, useState } from "react";
import type { Stockist } from "@/lib/content";

export default function Directory({ items }: { items: Stockist[] }) {
  const zones = useMemo(() => [...new Set(items.map((s) => s.zone))], [items]);
  const cats = useMemo(() => [...new Set(items.map((s) => s.category))], [items]);
  const [zone, setZone] = useState("");
  const [cat, setCat] = useState("");
  const list = items.filter((s) => (!zone || s.zone === zone) && (!cat || s.category === cat));
  const chip = (on: boolean) => `rounded-full border px-4 py-1.5 text-[13px] transition-colors ${on ? "border-ink bg-ink text-paper" : "border-ink/30 hover:border-ink"}`;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {zones.map((z) => (
          <button key={z} aria-pressed={zone === z} className={chip(zone === z)} onClick={() => setZone(zone === z ? "" : z)}>{z}</button>
        ))}
        <span className="mx-1 w-px self-stretch bg-ink/20" />
        {cats.map((c) => (
          <button key={c} aria-pressed={cat === c} className={chip(cat === c)} onClick={() => setCat(cat === c ? "" : c)}>{c}</button>
        ))}
      </div>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {list.map((s) => (
          <li key={s.name + s.location} className="rounded-2xl bg-paper/70 p-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink/60">{s.category} · {s.zone}</p>
            <h3 className="font-display mt-2 text-[24px] font-medium">{s.name}</h3>
            <p className="text-[14px] text-ink/70">{s.location}</p>
            {s.formats && <p className="mt-2 text-[13px]">{s.formats}</p>}
            <div className="mt-4 flex gap-4 text-[13px] font-medium underline underline-offset-4">
              {s.maps && <a href={s.maps} target="_blank" rel="noopener noreferrer">Google Maps</a>}
              {s.waze && <a href={s.waze} target="_blank" rel="noopener noreferrer">Waze</a>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
