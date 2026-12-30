import quartzBed from "@/public/images/cama_cuarzo.jpeg";
import restArea from "@/public/images/cama_cuarzo2.jpeg";
import domeInterior from "@/public/images/domo-dentro-hd1.png";
import domeTables from "@/public/images/domo-dentro-hd2.png";
import domeExterior from "@/public/images/domo_fuera.jpeg";
import { FacetedPhoto } from "./faceted-photo";

const PLACE_TITLE =
  "font-display text-3xl leading-tight font-medium lg:text-[2.75rem]";

export function Space() {
  return (
    <section
      id="espacio"
      aria-labelledby="espacio-titulo"
      className="overflow-x-clip py-24 lg:py-36"
    >
      <div className="container-page">
        <h2 id="espacio-titulo" className="section-title">
          Conoce nuestro espacio
        </h2>

        <div className="mt-14 grid gap-y-10 lg:mt-20 lg:grid-cols-12">
          <FacetedPhoto
            src={domeInterior}
            alt="Interior del domo con paneles triangulares de madera, una camilla de masajes, un gong y un mandala pintado en el muro"
            frame="wide"
            sizes="(min-width: 1024px) 66vw, 120vw"
            className="mr-4 aspect-4/3 lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:mr-0 lg:aspect-16/10"
          />
          <FacetedPhoto
            src={domeTables}
            alt="Dos camillas preparadas con mantas y toallas frente a mandalas de colores"
            frame="tilted"
            sizes="(min-width: 1024px) 60vw, 120vw"
            className="ml-14 aspect-4/3 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:-mb-28 lg:ml-0 lg:self-end"
          />
          <h3
            className={`${PLACE_TITLE} ml-14 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:mt-2 lg:ml-12`}
          >
            Domo interior
          </h3>
        </div>

        <div className="mt-24 grid gap-y-20 lg:mt-52 lg:grid-cols-12 lg:gap-x-20">
          <div className="mr-10 lg:col-span-5 lg:-mt-20 lg:mr-0">
            <FacetedPhoto
              src={domeExterior}
              alt="El domo entre pinos y arbustos, con rocas y flores rojas en primer plano"
              frame="tall"
              sizes="(min-width: 1024px) 85vw, 230vw"
              className="aspect-4/5"
              imageClassName="object-[47%_50%]"
            />
            <h3 className={`${PLACE_TITLE} mt-8 lg:mt-12`}>Domo por fuera</h3>
          </div>

          <div className="flex flex-col gap-20 lg:col-span-7">
            <div className="ml-4 lg:ml-0">
              <FacetedPhoto
                src={quartzBed}
                alt="Cama de cuarzo al aire libre: una tarima de madera cubierta de piedras blancas, con banderines de colores al fondo"
                frame="tilted"
                sizes="(min-width: 1024px) 55vw, 120vw"
                className="aspect-4/3 lg:aspect-16/10"
              />
              <h3 className={`${PLACE_TITLE} mt-8 text-right lg:mt-12`}>
                Cama de cuarzo
              </h3>
            </div>
            <div className="mr-8 lg:mt-16 lg:mr-72 lg:-ml-60">
              <FacetedPhoto
                src={restArea}
                alt="Dos sillas de descanso y una mesa con agua y té en el jardín, frente a la cama de cuarzo"
                frame="wide"
                sizes="(min-width: 1024px) 50vw, 120vw"
                className="aspect-4/3"
              />
              <h3 className={`${PLACE_TITLE} mt-8 lg:mt-12 lg:ml-16`}>
                Zona de descanso
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
