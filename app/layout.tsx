import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Said Eslander Torpoco Calzado | AI & Software Developer",
  description:
    "Portfolio de Said Eslander Torpoco Calzado, estudiante de Computación Científica en la UNMSM y desarrollador de software e inteligencia artificial.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}