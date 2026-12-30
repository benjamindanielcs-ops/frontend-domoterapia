export interface ServiceSummary {
  id: string;
  name: string;
  description: string;
}

/** Presentación pública de los servicios, sin precios ni duraciones. */
export const SERVICE_SUMMARIES: ServiceSummary[] = [
  {
    id: "masaje-relajante",
    name: "Masaje relajante",
    description:
      "Presión suave y movimientos lentos, para bajar el ritmo y descansar.",
  },
  {
    id: "masaje-terapeutico",
    name: "Masaje terapéutico",
    description:
      "Un trabajo dirigido a las zonas donde sientes más tensión o molestia.",
  },
  {
    id: "masaje-tejido-profundo",
    name: "Masaje de tejido profundo",
    description:
      "Presión firme y sostenida sobre las capas más profundas del músculo.",
  },
  {
    id: "reiki",
    name: "Reiki",
    description:
      "Una práctica quieta, de imposición de manos, orientada a la relajación.",
  },
];
