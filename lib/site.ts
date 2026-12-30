export interface SiteLink {
  label: string;
  href: string;
}

export const SITE_NAME = "DomoTerapia";

export const ROUTES = {
  home: "/",
  booking: "/reservar",
  services: "/#servicios",
  promotions: "/promociones",
} as const;

export const MAIN_NAVIGATION: SiteLink[] = [
  { label: "Servicios", href: ROUTES.services },
  { label: "Nuestro espacio", href: "/#espacio" },
  { label: "Terapeutas", href: "/#terapeutas" },
  { label: "Testimonios", href: "/#testimonios" },
];

export const PROMOTIONS_LINK: SiteLink = {
  label: "Promociones de verano",
  href: ROUTES.promotions,
};
//
/**
 * Datos de contacto públicos: completar aquí. Lo que quede vacío no se muestra.
 * El botón flotante de WhatsApp aparece al agregar `whatsapp`.
 */
const CONTACT = {
  /** Con código de país, por ejemplo "+56 9 0000 0000". */
  whatsapp: "+56993011581",
  phone: "+56993011581",
  email: "jsimonetv@gmail.com",
  address: "Algarrobo, Rehuelemu Parcela 2a",
  /** Nombre de usuario, sin @. */
  instagram: "kelly_masajes_aromas",
  /** Dirección completa, por ejemplo "https://www.facebook.com/...". */
  facebook: "",
};

const WHATSAPP_GREETING = "Hola, me gustaría saber más sobre DomoTerapia.";

export const WHATSAPP_URL = CONTACT.whatsapp
  ? `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(WHATSAPP_GREETING)}`
  : "";

const onlyConfigured = (links: SiteLink[]) =>
  links.filter(({ href }) => href !== "");

export const CONTACT_LINKS: SiteLink[] = onlyConfigured([
  { label: `WhatsApp ${CONTACT.whatsapp}`, href: WHATSAPP_URL },
  {
    label: CONTACT.phone,
    href: CONTACT.phone && `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`,
  },
  { label: CONTACT.email, href: CONTACT.email && `mailto:${CONTACT.email}` },
  {
    label: CONTACT.address,
    href:
      CONTACT.address &&
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`,
  },
]);

export const SOCIAL_LINKS: SiteLink[] = onlyConfigured([
  {
    label: "Instagram",
    href:
      CONTACT.instagram && `https://www.instagram.com/${CONTACT.instagram}/`,
  },
  { label: "Facebook", href: CONTACT.facebook },
]);
