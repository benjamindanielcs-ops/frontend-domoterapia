import { cacheLife } from "next/cache";
import Link from "next/link";
import {
  CONTACT_LINKS,
  MAIN_NAVIGATION,
  PROMOTIONS_LINK,
  ROUTES,
  SITE_NAME,
  SOCIAL_LINKS,
  type SiteLink,
} from "@/lib/site";

const FOOTER_NAVIGATION: SiteLink[] = [
  ...MAIN_NAVIGATION,
  PROMOTIONS_LINK,
  { label: "Agendar Servicio", href: ROUTES.booking },
];

export function SiteFooter() {
  return (
    <footer className="bg-accent text-white">
      <div className="container-page pt-16 pb-28 sm:pb-10 lg:pt-20">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <p className="font-display text-3xl font-semibold">{SITE_NAME}</p>
            <p className="mt-3 leading-relaxed">
              Masajes, reiki y terapias complementarias en un domo rodeado de
              jardín.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-20 gap-y-12">
            <FooterLinks title="Navegación" links={FOOTER_NAVIGATION} />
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
              {...(href.startsWith("https") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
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
