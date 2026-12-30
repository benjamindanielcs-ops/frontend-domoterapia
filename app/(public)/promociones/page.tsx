import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { FacetedPhoto } from "@/features/landing/components/faceted-photo";
import { PromotionCard } from "@/features/promotions/components/promotion-card";
import { SUMMER_PROMOTIONS } from "@/features/promotions/data/promotions";
import { ROUTES } from "@/lib/site";
import domeInGarden from "@/public/images/domo_fuera_main.jpeg";

export const metadata: Metadata = {
  title: "Promociones de verano",
  description: "Promociones de verano de DomoTerapia en masajes y terapias.",
};

export default function PromotionsPage() {
  const hasPromotions = SUMMER_PROMOTIONS.length > 0;

  return (
    <div className="overflow-x-clip bg-secondary">
      <div className="container-page py-20 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-5">
            <h1 className="font-display text-[clamp(2.875rem,1.6rem+4vw,5rem)] leading-none font-medium tracking-[-0.025em]">
              Promociones de verano
            </h1>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
              {hasPromotions
                ? "Elige la tuya y agenda tu visita al domo."
                : "Estamos preparando las promociones de esta temporada. Muy pronto las encontrarás aquí."}
            </p>
            <ButtonLink
              href={hasPromotions ? ROUTES.booking : ROUTES.services}
              variant="light"
              size="large"
              className="mt-10"
            >
              {hasPromotions ? "Agendar Servicio" : "Conoce nuestros servicios"}
            </ButtonLink>
          </div>
          <FacetedPhoto
            src={domeInGarden}
            alt="El domo de DomoTerapia entre lavandas en flor, en un día soleado"
            frame="wide"
            sizes="(min-width: 1024px) 60vw, 130vw"
            className="mx-2 aspect-4/3 lg:col-span-6 lg:col-start-7 lg:mx-0"
            imageClassName="object-[28%_50%]"
          />
        </div>

        {hasPromotions && (
          <ul className="mt-20 grid gap-6 md:grid-cols-2 lg:mt-28 lg:grid-cols-3">
            {SUMMER_PROMOTIONS.map((promotion) => (
              <li key={promotion.id}>
                <PromotionCard promotion={promotion} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
