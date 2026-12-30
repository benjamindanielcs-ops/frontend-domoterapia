export interface Promotion {
  id: string;
  title: string;
  description: string;
  /** Vigencia tal como se mostrará, por ejemplo "Hasta el 28 de febrero". */
  validity?: string;
}

/** Agregar solo promociones vigentes. Si está vacía, la página lo avisa. */
export const SUMMER_PROMOTIONS: Promotion[] = [];
