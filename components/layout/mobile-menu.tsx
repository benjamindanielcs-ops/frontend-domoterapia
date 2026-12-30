"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { MAIN_NAVIGATION, PROMOTIONS_LINK, ROUTES } from "@/lib/site";

const PANEL_ID = "menu-movil";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = () => setIsOpen(false);

  // Next conserva el estado al ocultar la ruta; el menú debe volver cerrado.
  useLayoutEffect(() => () => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        onClick={() => setIsOpen((open) => !open)}
        className="-mr-3 min-h-11 rounded-brand px-3 font-medium"
      >
        {isOpen ? "Cerrar" : "Menú"}
      </button>

      <div
        id={PANEL_ID}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto bg-background"
      >
        <nav
          aria-label="Principal"
          className="container-page flex min-h-full flex-col justify-between gap-10 pt-6 pb-8"
        >
          <ul>
            {MAIN_NAVIGATION.map(({ label, href }) => (
              <li key={href} className="border-b border-secondary">
                <Link
                  href={href}
                  onClick={close}
                  className="block py-5 font-display text-3xl font-medium"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-6">
              <Link
                href={PROMOTIONS_LINK.href}
                onClick={close}
                className="block rounded-brand bg-secondary px-5 py-5 font-display text-3xl font-medium"
              >
                {PROMOTIONS_LINK.label}
              </Link>
            </li>
          </ul>
          <ButtonLink
            href={ROUTES.booking}
            size="large"
            onClick={close}
            className="w-full"
          >
            Agendar Servicio
          </ButtonLink>
        </nav>
      </div>
    </div>
  );
}
