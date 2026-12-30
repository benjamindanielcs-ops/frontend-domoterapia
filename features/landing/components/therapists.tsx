import Image from "next/image";
import { THERAPISTS, type Therapist } from "../data/therapists";

export function Therapists() {
  return (
    <section
      id="terapeutas"
      aria-labelledby="terapeutas-titulo"
      className="bg-background-soft py-24 lg:py-32"
    >
      <div className="container-page">
        <h2 id="terapeutas-titulo" className="section-title">
          Conoce a nuestros terapeutas
        </h2>
        <div className="mt-12 flex flex-col gap-20 lg:mt-16">
          {THERAPISTS.map((therapist) => (
            <TherapistProfile key={therapist.id} therapist={therapist} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TherapistProfile({ therapist }: { therapist: Therapist }) {
  const { name, photo, photoAlt, description, specialties } = therapist;

  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:items-center">
      <div className="relative aspect-4/5 overflow-hidden rounded-brand lg:col-span-5">
        <Image
          src={photo}
          alt={photoAlt}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 500px, 95vw"
          className="object-cover object-bottom"
        />
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        {name && (
          <h3 className="mb-5 font-display text-4xl font-medium">{name}</h3>
        )}
        <p className="max-w-[34ch] font-display text-[1.75rem] leading-snug font-medium text-pretty lg:text-4xl lg:leading-snug">
          {description}
        </p>
        <ul
          aria-label="Especialidades"
          className="mt-8 flex flex-wrap gap-2 lg:mt-10"
        >
          {specialties.map((specialty) => (
            <li
              key={specialty}
              className="rounded-brand bg-secondary px-4 py-2"
            >
              {specialty}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
