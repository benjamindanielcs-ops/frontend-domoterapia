import { SERVICE_SUMMARIES } from "@/features/services/data/services";

export function ServicesOverview() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="bg-background-soft py-24 lg:py-32"
    >
      <div className="container-page">
        <h2 id="servicios-titulo" className="section-title">
          Nuestros servicios
        </h2>

        <ul className="mt-12 border-b border-primary/50 lg:mt-16">
          {SERVICE_SUMMARIES.map(({ id, name, description }) => (
            <li
              key={id}
              className="grid gap-2 border-t border-primary/50 py-7 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-9"
            >
              <h3 className="font-display text-[1.75rem] leading-tight font-medium lg:col-span-6 lg:text-4xl">
                {name}
              </h3>
              <p className="max-w-[46ch] text-lg leading-relaxed text-balance text-accent lg:col-span-6">
                {description}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-[60ch] text-lg leading-relaxed">
          También ofrecemos otras terapias complementarias, y puedes combinar
          más de un servicio en la misma cita.
        </p>
      </div>
    </section>
  );
}
