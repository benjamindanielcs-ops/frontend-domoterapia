import Image, { type StaticImageData } from "next/image";
import domeInterior from "@/public/images/domo_dentro_camas2.jpeg";
import domeTables from "@/public/images/domo_dentro_camas.jpeg";
import domeExterior from "@/public/images/domo_fuera.jpeg";

export function Space() {
  return (
    <section
      id="espacio"
      aria-labelledby="espacio-titulo"
      className="container-page py-24 lg:py-36"
    >
      <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h2 id="espacio-titulo" className="section-title lg:col-span-6">
          Conoce nuestro espacio
        </h2>
        <p className="max-w-[48ch] text-lg leading-relaxed text-accent lg:col-span-5 lg:col-start-8">
          Por dentro, la estructura del domo queda a la vista: triángulos de
          madera que se cierran sobre las camillas y ventanas que dejan entrar
          el jardín.
        </p>
      </div>

      <div className="mt-12 grid gap-x-8 gap-y-10 lg:mt-16 lg:grid-cols-12 lg:gap-y-14">
        <Photo
          src={domeInterior}
          alt="Interior del domo con paneles triangulares de madera, una camilla de masajes, un gong y un mandala pintado en el muro"
          caption="La sala, con el gong y la ventana triangular al fondo."
          sizes="(min-width: 1300px) 1248px, 95vw"
          className="lg:col-span-12"
          frameClassName="aspect-4/3 sm:aspect-video"
        />
        <Photo
          src={domeTables}
          alt="Dos camillas preparadas con mantas y toallas frente a mandalas de colores"
          caption="Las camillas, listas junto a los mandalas pintados en el muro."
          sizes="(min-width: 1024px) 60vw, 135vw"
          className="lg:col-span-7"
          frameClassName="aspect-4/3 lg:aspect-auto lg:h-[26rem]"
        />
        <Photo
          src={domeExterior}
          alt="El domo entre pinos y arbustos, con rocas y flores rojas en primer plano"
          caption="El domo desde el jardín."
          sizes="(min-width: 1024px) 72vw, 135vw"
          className="lg:col-span-5"
          frameClassName="aspect-4/3 lg:aspect-auto lg:h-[26rem]"
          imageClassName="object-[45%_50%]"
        />
      </div>
    </section>
  );
}

interface PhotoProps {
  src: StaticImageData;
  alt: string;
  caption: string;
  sizes: string;
  className: string;
  frameClassName: string;
  imageClassName?: string;
}

function Photo({
  src,
  alt,
  caption,
  sizes,
  className,
  frameClassName,
  imageClassName = "",
}: PhotoProps) {
  return (
    <figure className={className}>
      <div
        className={`relative overflow-hidden rounded-brand ${frameClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          placeholder="blur"
          sizes={sizes}
          className={`photo-drift object-cover ${imageClassName}`}
        />
      </div>
      <figcaption className="mt-3 text-accent">{caption}</figcaption>
    </figure>
  );
}
