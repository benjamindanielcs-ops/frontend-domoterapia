import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import {
  MAIN_NAVIGATION,
  PROMOTIONS_LINK,
  ROUTES,
  SITE_NAME,
} from "@/lib/site";
import logo from "@/public/images/logo.svg";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="container-page flex h-19 items-center justify-between gap-6">
        <Link
          href={ROUTES.home}
          className="flex items-center gap-3 font-display text-[1.75rem] leading-none font-semibold tracking-tight"
        >
          <Image src={logo} alt="" width={44} height={44} loading="eager" />
          {SITE_NAME}
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {MAIN_NAVIGATION.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="py-2 underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-300 hover:decoration-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={PROMOTIONS_LINK.href}
                className="block rounded-brand bg-secondary px-4 py-2.5 font-medium transition-colors duration-300 hover:bg-primary"
              >
                {PROMOTIONS_LINK.label}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-6">
          <div className="hidden sm:block">
            <ButtonLink href={ROUTES.booking}>Agendar Servicio</ButtonLink>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
