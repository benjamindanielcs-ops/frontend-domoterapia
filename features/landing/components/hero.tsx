import Image from "next/image";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { ROUTES } from "@/lib/site";
import domeInGarden from "@/public/images/domo_fuera_main.jpeg";

/**
 * Silueta geodésica en coordenadas 100 x 100. Los paneles lila comparten
 * vértices con el recorte de la fotografía, por eso se definen juntos.
 */
const PHOTO_CLIP_PATH =
  "polygon(20% 100%, 22% 62%, 34% 13%, 62% 1%, 100% 7%, 100% 100%)";

const FACETS = [
  { points: "22,62 34,13 14,37", className: "fill-secondary" },
  { points: "22,62 14,37 3,69", className: "fill-primary" },
  { points: "22,62 3,69 0,100", className: "fill-secondary" },
  { points: "22,62 0,100 20,100", className: "fill-background-soft" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page flex flex-col justify-center pt-8 pb-10 lg:min-h-[min(100svh-4.75rem,54rem)] lg:py-16">
        <div className="relative z-10 lg:w-[46%]">
          <h1 className="font-display text-[clamp(2.875rem,1.6rem+4.6vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.025em]">
            Masajes y reiki en un domo
          </h1>
          <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-accent lg:mt-8 lg:text-xl lg:leading-relaxed">
            Un refugio de madera rodeado de jardín, para soltar el cuerpo y
            volver a la calma.
          </p>
          <ButtonLink
            href={ROUTES.booking}
            size="large"
            className="mt-8 lg:mt-10"
          >
            Agendar Servicio
          </ButtonLink>
        </div>
      </div>

      <div className="relative h-[108vw] max-h-[44rem] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:w-[58%]">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
        >
          {FACETS.map(({ points, className }, index) => (
            <polygon
              key={points}
              points={points}
              className={`facet ${className}`}
              style={{ "--facet-index": index } as CSSProperties}
            />
          ))}
        </svg>
        <div
          className="absolute inset-0"
          style={{ clipPath: PHOTO_CLIP_PATH }}
        >
          <Image
            src={domeInGarden}
            alt="El domo de DomoTerapia, con su escalera de madera, visto entre lavandas en flor"
            fill
            preload
            fetchPriority="high"
            placeholder="blur"
            sizes="(min-width: 1024px) 110vw, 235vw"
            className="object-cover object-[24%_50%] lg:object-[28%_50%] xl:object-[16%_50%]"
          />
        </div>
      </div>
    </section>
  );
}
