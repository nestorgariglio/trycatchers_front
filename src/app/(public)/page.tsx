import { HomeRoleAction } from "@/components/layout/home-role-action";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <section className="rounded-xl border border-outline bg-surface-card p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Portal de turnos
        </p>
        <h1 className="mt-3 max-w-2xl font-headline text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">
          Reservá tu próximo turno en pocos pasos
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-on-surface-muted">
          Consultá nuestros servicios, elegí el horario que mejor te quede y gestioná tus reservas
          desde cualquier dispositivo.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#servicios"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Ver servicios disponibles
          </a>
          <HomeRoleAction />
        </div>
      </section>

      <section
        id="servicios"
        className="mt-10 rounded-xl border border-dashed border-outline-strong bg-surface-card/70 px-6 py-12 text-center"
      >
        <h2 className="font-headline text-xl font-bold text-on-surface">
          Catálogo de servicios
        </h2>
        <p className="mt-2 text-sm text-on-surface-muted">
          Acá vas a poder explorar los servicios y horarios disponibles para reservar online.
        </p>
      </section>
    </main>
  );
}
