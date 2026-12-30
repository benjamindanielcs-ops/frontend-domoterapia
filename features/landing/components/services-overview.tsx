import { ServiceIcon } from "@/features/services/components/service-icon";
import {
  SERVICE_SUMMARIES,
  type ServiceSummary,
} from "@/features/services/data/services";

export function ServicesOverview() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="overflow-x-clip bg-background-soft py-24 lg:py-32"
    >
      <div className="container-page">
        <h2 id="servicios-titulo" className="section-title">
          Nuestros servicios
        </h2>

        <ul className="mt-14 flex flex-col gap-16 lg:mx-auto lg:mt-20 lg:max-w-5xl lg:gap-14">
          {SERVICE_SUMMARIES.map((service, index) => (
            <ServiceRow
              key={service.id}
              service={service}
              isReversed={index % 2 === 1}
            />
          ))}
        </ul>

        <p className="mt-20 max-w-[60ch] text-lg leading-relaxed">
          También ofrecemos otras terapias complementarias, y puedes combinar
          más de un servicio en la misma cita.
        </p>
      </div>
    </section>
  );
}

interface ServiceRowProps {
  service: ServiceSummary;
  isReversed: boolean;
}

/** Alterna ícono y texto. En móvil la descripción baja a todo el ancho. */
function ServiceRow({ service, isReversed }: ServiceRowProps) {
  const { name, icon, description } = service;
  const layout = isReversed
    ? {
        row: "grid-cols-[1fr_6.5rem] md:grid-cols-[1fr_12rem] lg:grid-cols-[1fr_16rem]",
        icon: "col-start-2 bg-primary [--facet-turn:14deg]",
        text: "col-start-1",
        description: "md:col-start-1",
        shape: "polygon(38% 0, 92% 12%, 100% 66%, 58% 100%, 4% 82%, 0 30%)",
      }
    : {
        row: "grid-cols-[6.5rem_1fr] md:grid-cols-[12rem_1fr] lg:grid-cols-[16rem_1fr]",
        icon: "col-start-1 bg-secondary [--facet-turn:-14deg]",
        text: "col-start-2",
        description: "md:col-start-2",
        shape: "polygon(62% 0, 100% 30%, 96% 82%, 42% 100%, 0 66%, 8% 12%)",
      };

  return (
    <li
      className={`grid items-center gap-x-6 gap-y-5 md:gap-x-12 lg:gap-x-24 md:gap-y-4 ${layout.row}`}
    >
      <div
        className={`facet-turn row-start-1 grid aspect-square place-items-center md:row-span-2 ${layout.icon}`}
        style={{ clipPath: layout.shape }}
      >
        <ServiceIcon name={icon} className="size-12 md:size-20 lg:size-28" />
      </div>
      <h3
        className={`row-start-1 font-display text-[1.875rem] leading-tight font-medium text-balance md:self-end md:text-4xl lg:text-[2.75rem] ${layout.text}`}
      >
        {name}
      </h3>
      <p
        className={`col-span-2 row-start-2 max-w-[52ch] text-lg leading-relaxed text-pretty text-accent md:col-span-1 md:self-start ${layout.description}`}
      >
        {description}
      </p>
    </li>
  );
}
