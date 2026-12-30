import type { ServiceIconName } from "../components/service-icon";

export interface ServiceSummary {
  id: string;
  name: string;
  icon: ServiceIconName;
  description: string;
}

/** Presentación pública de los servicios, sin precios ni duraciones. */
export const SERVICE_SUMMARIES: ServiceSummary[] = [
  {
    id: "masaje-integral",
    name: "Masaje integral",
    icon: "stones",
    description:
      "Masaje de relajación con piedras calientes y aromaterapia, para favorecer el bienestar físico y mental. Si lo necesitas, la sesión incorpora técnicas de masaje descontracturante para darte mayor alivio y confort.",
  },
  {
    id: "fisioterapia",
    name: "Fisioterapia",
    icon: "lamp",
    description:
      "Un tratamiento que combina técnicas según lo que necesites: calor terapéutico, lámpara infrarroja, ultrasonido, TENS y masaje manual, entre otras. Está orientado a aliviar el dolor, también en casos de artrosis, disminuir la tensión muscular y mejorar la movilidad.",
  },
  {
    id: "masaje-relajante",
    name: "Masaje relajante",
    icon: "lavender",
    description:
      "Presión suave y movimientos lentos, para bajar el ritmo y descansar.",
  },
  {
    id: "masaje-terapeutico",
    name: "Masaje terapéutico",
    icon: "pressure",
    description:
      "Un trabajo dirigido a las zonas donde sientes más tensión o molestia.",
  },
  {
    id: "masaje-tejido-profundo",
    name: "Masaje de tejido profundo",
    icon: "layers",
    description:
      "Presión firme y sostenida sobre las capas más profundas del músculo.",
  },
  {
    id: "reiki",
    name: "Reiki",
    icon: "lotus",
    description:
      "Una práctica quieta, de imposición de manos, orientada a la relajación.",
  },
];
