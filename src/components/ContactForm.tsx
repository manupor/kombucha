"use client";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { contact } from "@/lib/content";

type Kind = "general" | "espacio";

const field = "w-full border-b border-ink/30 bg-transparent py-3 text-[16px] outline-none transition-colors placeholder:text-ink/40 focus:border-ink";

function F({ name, label, type = "text", required = true, area = false }: { name: string; label: string; type?: string; required?: boolean; area?: boolean }) {
  return (
    <label className="block">
      <span className="text-[12px] font-medium text-ink/70">{label}</span>
      {area ? (
        <textarea name={name} required={required} rows={4} className={`${field} resize-none`} />
      ) : (
        <input name={name} type={type} required={required} autoComplete={type === "email" ? "email" : type === "tel" ? "tel" : undefined} className={field} />
      )}
    </label>
  );
}

export default function ContactForm() {
  const params = useSearchParams();
  const [kind, setKind] = useState<Kind>(params.get("tipo") === "espacio" ? "espacio" : "general");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, kind }) });
      if (r.status === 501) {
        const body = Object.entries(data).filter(([k, v]) => v && k !== "website").map(([k, v]) => `${k}: ${v}`).join("\n");
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Alma Pura — " + (kind === "espacio" ? "Espacio" : "Contacto"))}&body=${encodeURIComponent(body)}`;
      } else if (!r.ok) throw new Error();
      setState("done");
    } catch {
      setState("error");
    }
  };

  if (state === "done")
    return (
      <div role="status" className="flex min-h-[360px] items-center rounded-3xl bg-paper p-8 md:p-12">
        <p className="font-display text-[28px] font-medium leading-[1.1] md:text-[40px]">Gracias por conectar con Alma Pura. Pronto nos pondremos en contacto contigo.</p>
      </div>
    );

  return (
    <form onSubmit={submit} className="rounded-3xl bg-paper p-6 md:p-10">
      <div role="radiogroup" className="grid grid-cols-1 gap-2 rounded-2xl bg-cream p-1.5 text-[14px] sm:grid-cols-2">
        {([
          ["general", "Consulta general"],
          ["espacio", "Quiero compartir Alma Pura en mi espacio"],
        ] as [Kind, string][]).map(([k, l]) => (
          <button key={k} type="button" role="radio" aria-checked={kind === k} onClick={() => setKind(k)} className={`rounded-xl px-4 py-3 text-left transition-colors ${kind === k ? "bg-ink text-paper" : "hover:bg-paper"}`}>
            {l}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <F name="nombre" label="Nombre" />
        {kind === "espacio" && <F name="empresa" label="Empresa" />}
        {kind === "espacio" && <F name="tipo_espacio" label="Tipo de espacio" />}
        {kind === "espacio" && <F name="ubicacion" label="Ubicación" />}
        <F name="correo" label="Correo electrónico" type="email" />
        {kind === "espacio" && <F name="telefono" label="Teléfono (opcional)" type="tel" required={false} />}
        <div className="sm:col-span-2">
          <F name="mensaje" label="Mensaje" area />
        </div>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button disabled={state === "sending"} className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[15px] text-paper transition-transform hover:scale-[1.03] disabled:opacity-60">
        Enviar mensaje <span aria-hidden>→</span>
      </button>
      {state === "error" && (
        <p role="alert" className="mt-4 text-[13px] text-[#A0184E]">
          <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>
        </p>
      )}
    </form>
  );
}
