import { ButtonLink } from "@/components/ui/button-link";
import { ROUTES } from "@/lib/site";

export function BookingCta() {
  return (
    <section
      aria-labelledby="reserva-titulo"
      className="container-page pb-24 lg:pb-36"
    >
      <div className="relative mx-auto max-w-3xl px-6 py-14 text-center sm:px-12 lg:py-16">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
        >
          <polygon points="0,10 46,0 100,7 97,92 58,100 3,94" className="fill-primary" />
          <polygon points="0,10 14,7 3,94" className="fill-secondary" />
          <polygon points="100,7 97,92 84,94.7" className="fill-accent" />
        </svg>
        <div className="relative">
          <h2 id="reserva-titulo" className="section-title">
            Reserva un momento para ti
          </h2>
          <ButtonLink
            href={ROUTES.booking}
            variant="light"
            size="large"
            className="mt-8"
          >
            Agendar Servicio
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
