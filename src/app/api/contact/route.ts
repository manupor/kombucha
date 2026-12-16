import { NextResponse } from "next/server";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  const data = (await req.json().catch(() => null)) as Record<string, string> | null;
  if (!data) return NextResponse.json({ ok: false }, { status: 400 });
  if (data.website) return NextResponse.json({ ok: true });
  if (!data.nombre || !data.correo || !data.mensaje || !/^\S+@\S+\.\S+$/.test(data.correo))
    return NextResponse.json({ ok: false }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return NextResponse.json({ ok: false, reason: "not-configured" }, { status: 501 });

  const rows = Object.entries(data)
    .filter(([k, v]) => v && k !== "website")
    .map(([k, v]) => `<p><b>${esc(k)}</b>: ${esc(String(v).slice(0, 4000))}</p>`)
    .join("");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Alma Pura <onboarding@resend.dev>",
      to: [to],
      reply_to: data.correo,
      subject: `Alma Pura — ${data.kind === "espacio" ? "Espacio" : "Contacto"}: ${data.nombre}`,
      html: rows,
    }),
  });
  return NextResponse.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
}
