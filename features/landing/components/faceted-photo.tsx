import Image, { type StaticImageData } from "next/image";

/**
 * Marcos irregulares, como paneles del domo. `outline` es el contorno lila
 * (0-100) y `clip` el recorte de la fotografía que va encima.
 */
const FRAMES = {
  wide: {
    outline: ["0,9", "38,0", "100,5", "97,58", "100,93", "57,100", "3,95"],
    clip: "polygon(0 5%, 44% 0, 100% 3%, 97% 96%, 52% 100%, 2% 97%)",
  },
  tilted: {
    outline: ["6,0", "64,5", "100,0", "100,62", "94,100", "36,96", "0,100"],
    clip: "polygon(3% 0, 58% 3%, 98% 0, 100% 95%, 48% 100%, 0 96%)",
  },
  tall: {
    outline: ["0,14", "46,0", "96,7", "100,54", "93,97", "40,100", "4,90"],
    clip: "polygon(0 8%, 52% 0, 100% 6%, 97% 95%, 42% 100%, 3% 94%)",
  },
  // Puntas que sobresalen, para que un retrato cuadrado no se vea rígido
  portrait: {
    outline: [
      "-7,24",
      "18,-6",
      "60,1",
      "105,-5",
      "101,42",
      "108,86",
      "72,105",
      "32,99",
      "-5,107",
    ],
    clip: "polygon(0 7%, 46% 0, 100% 5%, 96% 52%, 99% 95%, 54% 100%, 3% 95%)",
  },
} as const;

const FACET_COLORS = [
  "fill-primary",
  "fill-secondary",
  "fill-accent",
  "fill-secondary",
  "fill-primary",
  "fill-secondary",
  "fill-[color-mix(in_srgb,var(--primary)_60%,white)]",
];

interface FacetedPhotoProps {
  src: StaticImageData;
  alt: string;
  sizes: string;
  frame: keyof typeof FRAMES;
  /** Proporción de la foto y, si hace falta, su posición en la grilla. */
  className: string;
  imageClassName?: string;
}

export function FacetedPhoto({
  src,
  alt,
  sizes,
  frame,
  className,
  imageClassName = "",
}: FacetedPhotoProps) {
  const { outline, clip } = FRAMES[frame];

  return (
    <div
      className={`relative transition-transform duration-700 ease-calm motion-safe:hover:scale-[1.035] ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute -inset-3 overflow-visible h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] lg:-inset-6 lg:h-[calc(100%+3rem)] lg:w-[calc(100%+3rem)]"
      >
        {outline.map((point, index) => (
          <polygon
            key={point}
            points={`50,50 ${point} ${outline[(index + 1) % outline.length]}`}
            className={FACET_COLORS[index % FACET_COLORS.length]}
          />
        ))}
      </svg>
      <div className="absolute inset-0" style={{ clipPath: clip }}>
        <Image
          src={src}
          alt={alt}
          fill
          placeholder="blur"
          sizes={sizes}
          className={`photo-drift object-cover ${imageClassName}`}
        />
      </div>
    </div>
  );
}
