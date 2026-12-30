import { cacheLife } from "next/cache";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import {
  CONTACT_LINKS,
  MAIN_NAVIGATION,
  ROUTES,
  SITE_NAME,
  SOCIAL_LINKS,
  type SiteLink,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-accent text-white">
      <div className="container-page pt-20 pb-10 lg:pt-28">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <p className="section-title max-w-[16ch]">
            Reserva un momento para ti
          </p>
          <ButtonLink href={ROUTES.booking} variant="light" size="large">
            Agendar Servicio
          </ButtonLink>
        </div>

        <div className="mt-16 flex flex-col gap-12 border-t border-white/25 pt-12 md:flex-row md:justify-between lg:mt-20">
          <div className="max-w-xs">
            <p className="font-display text-3xl font-semibold">{SITE_NAME}</p>
            <p className="mt-3 leading-relaxed">
              Masajes, reiki y terapias complementarias en un domo rodeado de
              jardín.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-20 gap-y-12">
            <FooterLinks title="Navegación" links={MAIN_NAVIGATION} />
            <FooterLinks title="Contacto" links={CONTACT_LINKS} />
            <FooterLinks title="Redes sociales" links={SOCIAL_LINKS} />
          </div>
        </div>

        <Copyright />
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: SiteLink[] }) {
  if (links.length === 0) return null;

  return (
    <nav aria-label={title}>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-block py-1.5 underline decoration-transparent underline-offset-4 transition-colors duration-300 hover:decoration-white focus-visible:outline-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

async function Copyright() {
  "use cache";
  cacheLife("days");

  return (
    <p className="mt-16 text-sm">
      © {new Date().getFullYear()} {SITE_NAME}. Todos los derechos reservados.
    </p>
  );
}
