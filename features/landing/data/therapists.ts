import type { StaticImageData } from "next/image";
import { SERVICE_SUMMARIES } from "@/features/services/data/services";
import therapistPhoto from "@/public/images/terapeuta-hd.png";

export interface Therapist {
  id: string;
  name: string;
  role: string;
  photo: StaticImageData;
  photoAlt: string;
  description: string;
  specialties: string[];
}

export const THERAPISTS: Therapist[] = [
  {
    id: "jacqueline-simonet",
    name: "Jacqueline Simonet",
    role: "Masajista profesional",
    photo: therapistPhoto,
    photoAlt:
      "Jacqueline Simonet sonriendo junto a una camilla de masajes, con un tapiz de un árbol al fondo",
    description:
      "Atención personal en masajes, reiki y terapias complementarias, dentro de un domo rodeado de jardín.",
    specialties: SERVICE_SUMMARIES.map(({ name }) => name),
  },
];
