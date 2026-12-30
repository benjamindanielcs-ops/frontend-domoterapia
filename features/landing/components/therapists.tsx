import { THERAPISTS, type Therapist } from "../data/therapists";
import { FacetedPhoto } from "./faceted-photo";

export function Therapists() {
  return (
    <section
      id="terapeutas"
      aria-labelledby="terapeutas-titulo"
      className="overflow-x-clip bg-background-soft py-24 lg:py-32"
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
  const { name, role, photo, photoAlt, description, specialties } = therapist;

  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:items-center">
      <FacetedPhoto
        src={photo}
        alt={photoAlt}
        frame="portrait"
        sizes="(min-width: 1024px) 500px, 90vw"
        className="mx-5 mt-6 mb-8 aspect-square sm:max-w-lg lg:col-span-5 lg:mx-0 lg:mt-14"
        imageClassName="object-[50%_82%]"
      />

      <div className="lg:col-span-6 lg:col-start-7">
        <h3 className="font-display text-4xl leading-tight font-medium lg:text-[3.25rem]">
          {name}
        </h3>
        <p className="mt-2 text-xl font-medium text-accent">{role}</p>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-pretty">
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
