import Link from "next/link";
import { contact, nav } from "@/lib/content";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden bg-ink text-cream">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-8 px-5 pt-20 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <span className="hidden md:block" />
        <ul className="space-y-2.5 text-[14px]">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="hover:opacity-60">{n.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/encuentranos#alianzas" className="hover:opacity-60">Alianzas</Link>
          </li>
        </ul>
        <ul className="space-y-2.5 break-all text-[14px]">
          <li>
            <a href={`mailto:${contact.email}`} className="hover:opacity-60">{contact.email}</a>
          </li>
          {contact.whatsapp && (
            <li>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:opacity-60">WhatsApp</a>
            </li>
          )}
          {contact.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:opacity-60">{s.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Link href="/" aria-label="Alma Pura — Inicio" className="mt-16 block w-full max-w-[760px]">
          <Logo className="w-full" color="var(--color-gold)" />
        </Link>
        <div className="flex flex-col justify-between gap-2 py-8 text-[11px] text-cream/50 md:flex-row">
          <span>© {new Date().getFullYear()} Alma Pura Kombucha. {contact.producer}.</span>
          <span>{contact.address}</span>
        </div>
      </div>
    </footer>
  );
}
