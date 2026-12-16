import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import { contact } from "@/lib/content";
import Ink from "@/components/Ink";

export const metadata: Metadata = { title: "Contacto", description: "Conectemos." };

export default function Contacto() {
  return (
    <main className="relative overflow-hidden bg-cream pb-24 pt-32 md:pb-32 md:pt-40">
      <Ink name="hummingbird" className="float absolute bottom-[6%] left-[38%] hidden h-24 w-24 md:block md:h-28 md:w-28" style={{ color: "#A0184E" }} />
      <div className="relative mx-auto grid max-w-[1440px] gap-14 px-5 md:grid-cols-[1fr_1.3fr] md:px-8">
        <div>
          <h1 className="font-display text-[64px] font-bold leading-[0.9] md:text-[120px]">Conectemos.</h1>
          <ul className="mt-10 space-y-3 text-[15px]">
            <li>
              <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">{contact.email}</a>
            </li>
            {contact.whatsapp && (
              <li>
                <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">WhatsApp</a>
              </li>
            )}
            {contact.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <Suspense>
          <ContactForm />
        </Suspense>
      </div>
    </main>
  );
}
