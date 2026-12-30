import Link from "next/link";
import { PROMOTIONS_LINK } from "@/lib/site";

const REPEATS = 12;

/** Cinta en movimiento. Se detiene con el mouse o el foco del teclado. */
export function PromoMarquee() {
  return (
    <Link
      href={PROMOTIONS_LINK.href}
      aria-label={PROMOTIONS_LINK.label}
      className="marquee block overflow-hidden bg-primary focus-visible:-outline-offset-4"
    >
      <span aria-hidden="true" className="marquee-track flex w-max">
        {/* Dos mitades iguales: al avanzar una, el ciclo empalma sin saltos. */}
        {Array.from({ length: REPEATS * 2 }, (_, index) => (
          <span
            key={index}
            className="flex h-11 items-center gap-8 pr-8 font-medium whitespace-nowrap"
          >
            {PROMOTIONS_LINK.label}
            <svg viewBox="0 0 10 10" className="size-3 fill-background">
              <polygon points="5,0 10,9 0,7" />
            </svg>
          </span>
        ))}
      </span>
    </Link>
  );
}
