import Link from "next/link";
import { ROUTES } from "@/lib/site";

export function Discover() {
  return (
    <section
      aria-labelledby="descubre-titulo"
      className="container-page grid gap-10 py-24 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-36"
    >
      <div className="lg:col-span-5">
        <h2 id="descubre-titulo" className="section-title">
          Descubre tu experiencia
        </h2>
        <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-accent">
          Si ya sabes lo que necesitas, agenda directamente. Si no, mira primero
          en qué consiste cada servicio.
        </p>
      </div>

      <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
        <ActionLink
          href={ROUTES.booking}
          label="Agendar Servicio"
          arrow="right"
          className="bg-primary py-9 text-3xl hover:bg-accent hover:text-white lg:py-12 lg:text-4xl"
        />
        <ActionLink
          href={ROUTES.services}
          label="Conoce nuestros servicios"
          arrow="down"
          className="border border-primary py-6 text-2xl hover:border-accent hover:bg-background-soft lg:py-7"
        />
      </div>
    </section>
  );
}

interface ActionLinkProps {
  href: string;
  label: string;
  arrow: "right" | "down";
  className: string;
}

function ActionLink({ href, label, arrow, className }: ActionLinkProps) {
  const arrowMotion =
    arrow === "right"
      ? "group-hover:translate-x-1.5"
      : "rotate-90 group-hover:translate-y-1.5";

  return (
    <Link
      href={href}
      className={`group flex items-center justify-between gap-6 rounded-brand px-6 font-display leading-tight font-medium transition-colors duration-300 sm:px-9 ${className}`}
    >
      {label}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`size-7 shrink-0 fill-none stroke-current stroke-[1.5] transition-transform duration-500 ease-calm ${arrowMotion}`}
      >
        <path d="M3 12h18M14 5l7 7-7 7" />
      </svg>
    </Link>
  );
}
