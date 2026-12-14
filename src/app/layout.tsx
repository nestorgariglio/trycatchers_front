import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TryCatchers | Turnos y gestión",
  description: "Organizá tus turnos y gestioná los servicios de TryCatchers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
