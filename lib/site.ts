export interface SiteLink {
  label: string;
  href: string;
}

export const SITE_NAME = "DomoTerapia";

export const ROUTES = {
  home: "/",
  booking: "/reservar",
  services: "/#servicios",
} as const;

export const MAIN_NAVIGATION: SiteLink[] = [
  { label: "Servicios", href: ROUTES.services },
  { label: "Nuestro espacio", href: "/#espacio" },
  { label: "Terapeutas", href: "/#terapeutas" },
  { label: "Testimonios", href: "/#testimonios" },
];

/**
 * Datos de contacto y redes por completar. Mientras estén vacíos, el footer
 * omite la columna correspondiente. Ejemplos de formato:
 *   { label: "+56 9 ...", href: "tel:+569..." }
 *   { label: "Instagram", href: "https://www.instagram.com/..." }
 */
export const CONTACT_LINKS: SiteLink[] = [];
export const SOCIAL_LINKS: SiteLink[] = [];
