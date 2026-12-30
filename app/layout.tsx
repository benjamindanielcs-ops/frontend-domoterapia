import type { Metadata } from "next";
import { Geist, Ysabeau } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const ysabeau = Ysabeau({
  variable: "--font-ysabeau",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DomoTerapia | Masajes y reiki en un domo",
    template: "%s | DomoTerapia",
  },
  description:
    "Masajes, reiki y terapias complementarias en un domo de madera rodeado de jardín. Conoce el espacio y agenda tu servicio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-CL"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${ysabeau.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
