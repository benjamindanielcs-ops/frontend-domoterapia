import Link from "next/link";
import type { ComponentProps } from "react";

const VARIANTS = {
  primary: "bg-primary text-foreground hover:bg-accent hover:text-white",
  outline:
    "border border-primary text-foreground hover:border-accent hover:bg-background-soft",
  light:
    "bg-white text-foreground hover:bg-secondary focus-visible:outline-white",
} as const;

const SIZES = {
  default: "min-h-12 px-6 text-base",
  large: "min-h-14 px-8 text-lg",
} as const;

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
}

export function ButtonLink({
  variant = "primary",
  size = "default",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`inline-flex items-center justify-center rounded-brand font-medium whitespace-nowrap transition-colors duration-300 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  );
}
