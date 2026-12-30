import type { ReactNode } from "react";

/** Trazos en un lienzo de 48 x 48; heredan el color del texto. */
const ICON_PATHS = {
  // Piedras calientes apiladas, con vapor
  stones: (
    <>
      <ellipse cx="24" cy="38" rx="15" ry="5" />
      <ellipse cx="24" cy="29" rx="11" ry="4" />
      <ellipse cx="24" cy="21.5" rx="7" ry="3.5" />
      <path d="M19 14c-2-2 2-4 0-7M24 13c-2-2 2-5 0-8M29 14c-2-2 2-4 0-7" />
    </>
  ),
  // Lámpara infrarroja sobre la zona tratada
  lamp: (
    <>
      <path d="M13 20a11 11 0 0 1 22 0ZM24 9V4M20 4h8" />
      <path d="M17 25v5M24 25v7M31 25v5" />
      <path d="M5 41c6-6 12-6 19-3s13 3 19-1" />
    </>
  ),
  // Ramita de lavanda
  lavender: (
    <>
      <path d="M24 45V11" />
      <ellipse cx="24" cy="7" rx="2.25" ry="3.5" />
      <ellipse cx="19.5" cy="13" rx="2.25" ry="3.5" transform="rotate(-35 19.5 13)" />
      <ellipse cx="28.5" cy="13" rx="2.25" ry="3.5" transform="rotate(35 28.5 13)" />
      <ellipse cx="19" cy="20" rx="2.25" ry="3.5" transform="rotate(-35 19 20)" />
      <ellipse cx="29" cy="20" rx="2.25" ry="3.5" transform="rotate(35 29 20)" />
      <ellipse cx="19.5" cy="27" rx="2.25" ry="3.5" transform="rotate(-35 19.5 27)" />
      <ellipse cx="28.5" cy="27" rx="2.25" ry="3.5" transform="rotate(35 28.5 27)" />
      <path d="M24 44c-1-6-5-9-11-10 1 6 5 9 11 10ZM24 44c1-6 5-9 11-10-1 6-5 9-11 10Z" />
    </>
  ),
  // Punto de presión
  pressure: (
    <>
      <circle cx="24" cy="24" r="3" />
      <circle cx="24" cy="24" r="10" />
      <path d="M24 6a18 18 0 0 1 18 18M24 42A18 18 0 0 1 6 24" />
    </>
  ),
  // Presión que atraviesa las capas del músculo
  layers: (
    <>
      <path d="M24 5v18M18 17l6 6 6-6" />
      <path d="M5 21c5 0 7 9 19 9s14-9 19-9M5 29c5 0 7 8 19 8s14-8 19-8M5 37c5 0 7 7 19 7s14-7 19-7" />
    </>
  ),
  // Flor de loto
  lotus: (
    <>
      <path d="M24 38c-7-6-7-17 0-25 7 8 7 19 0 25Z" />
      <path d="M24 38c-9 0-14-7-14-17 4 0 7 2 9 5M24 38c9 0 14-7 14-17-4 0-7 2-9 5" />
      <path d="M24 38C15 41 7 37 4 30c3-1 5-1 7 0M24 38c9 3 17-1 20-8-3-1-5-1-7 0" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ServiceIconName = keyof typeof ICON_PATHS;

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = "" }: ServiceIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`fill-none stroke-current ${className}`}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}
