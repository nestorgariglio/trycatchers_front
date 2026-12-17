import { PanelShell } from "@/components/layout/panel-shell";

export default function PanelHomePage() {
  return (
    <PanelShell>
      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Resumen</p>
          <h1 className="mt-1 font-headline text-2xl font-bold tracking-tight text-on-surface sm:text-3xl">
            Panel operativo
          </h1>
          <p className="mt-1 text-sm text-on-surface-muted">
            Desde acá vas a gestionar la agenda diaria, el catálogo de servicios y los reportes del
            negocio.
          </p>
        </div>

        <div className="rounded-xl border border-outline bg-surface-card p-6 sm:p-8">
          <h2 className="font-headline text-lg font-semibold text-on-surface">
            Sesión operativa habilitada
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-surface-muted">
            Tu acceso como personal de TryCatchers está activo. A medida que se incorporen las vistas
            de agenda, catálogo y reportes, van a aparecer en la barra lateral según tu rol.
          </p>
        </div>
      </section>
    </PanelShell>
  );
}
