export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  service?: string;
  /** Valoración de 1 a 5, solo si el cliente la entregó. */
  rating?: 1 | 2 | 3 | 4 | 5;
}

/**
 * Agregar solo testimonios reales y con autorización de quien los escribe.
 * Mientras la lista esté vacía, la sección muestra su estado inicial.
 */
export const TESTIMONIALS: Testimonial[] = [];
