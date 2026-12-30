import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agendar Servicio",
  robots: { index: false },
};

// Provisional: reemplazar por el flujo de agendamiento cuando exista.
export default function BookingPage() {
  return (
    <section className="container-page flex min-h-[60svh] flex-col items-start justify-center py-24">
      <h1 className="section-title">Agendar Servicio</h1>
      <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-accent">
        Estamos preparando el agendamiento en línea. Muy pronto podrás elegir
        aquí tus servicios, el día y la hora.
      </p>
      <ButtonLink href={ROUTES.services} variant="outline" className="mt-10">
        Conoce nuestros servicios
      </ButtonLink>
    </section>
  );
}
