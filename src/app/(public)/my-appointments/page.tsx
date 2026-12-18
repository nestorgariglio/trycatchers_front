import type { Metadata } from "next";
import Link from "next/link";
import { RequireAuth } from "@/components/auth/require-auth";
import { CalendarIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Mis turnos | TryCatchers",
  description: "Consultá tus turnos confirmados, reprogramalos o cancelalos online.",
};

export default function MyAppointmentsPage() {
  return (
    <RequireAuth
      allowedRoles={["Client"]}
      forbiddenTitle="Esta sección es exclusiva para clientes"
      forbiddenDescription="Como personal del local podés consultar y agendar turnos desde el panel de gestión."
    >
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header>
          <h1 className="font-headline text-2xl font-bold tracking-tight text-on-surface sm:text-3xl">
            Mis turnos
          </h1>
          <p className="mt-1.5 text-sm text-on-surface-muted">
            Consultá el estado de tus reservas activas y gestioná tus horarios.
          </p>
        </header>

        <section className="mt-8 rounded-xl border border-outline bg-surface-card p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-primary">
            <CalendarIcon className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-headline text-lg font-semibold text-on-surface">
            Historial de reservas en preparación
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-on-surface-muted">
            Tu sesión está protegida correctamente. Próximamente vas a ver acá el listado de tus
            próximos turnos y su historial.
          </p>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Volver al catálogo
            </Link>
          </div>
        </section>
      </main>
    </RequireAuth>
  );
}
