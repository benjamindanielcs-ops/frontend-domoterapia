import type { StaticImageData } from "next/image";
import { SERVICE_SUMMARIES } from "@/features/services/data/services";
import therapistPhoto from "@/public/images/terapeuta.jpeg";

export interface Therapist {
  id: string;
  /** Pendiente: aún no hay un nombre disponible en el proyecto. */
  name?: string;
  photo: StaticImageData;
  photoAlt: string;
  description: string;
  specialties: string[];
}

export const THERAPISTS: Therapist[] = [
  {
    id: "terapeuta-domoterapia",
    photo: therapistPhoto,
    photoAlt:
      "Terapeuta de DomoTerapia sonriendo junto a una camilla de masajes, con un tapiz de un árbol al fondo",
    description:
      "Atención personal en masajes, reiki y terapias complementarias, dentro de un domo rodeado de jardín.",
    specialties: SERVICE_SUMMARIES.map(({ name }) => name),
  },
];
