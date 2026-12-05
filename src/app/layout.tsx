import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TryCatchers — Reserva y Gestión de Turnos",
  description: "Sistema de reserva y gestión de turnos y servicios",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
