export default function PanelHome() {
  return (
    <>
      <div>
        <p className="text-sm font-medium text-slate-500">Tu espacio de trabajo</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Resumen</h1>
        <p className="mt-2 text-sm text-slate-600">
          La gestión de turnos y servicios va a estar disponible desde este panel.
        </p>
      </div>
      <section className="mt-8 flex flex-wrap items-center gap-4 rounded-lg border border-slate-200 bg-white p-6" aria-label="Panel inicial">
        <div className="grid size-10 place-items-center rounded-md bg-slate-100 text-slate-700" aria-hidden="true">✦</div>
        <div className="min-w-48 flex-1">
          <h2 className="text-sm font-semibold text-slate-900">Todo listo para empezar</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Esta es la base del área de gestión. Los módulos del equipo se van a integrar acá.
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">Próximamente</span>
      </section>
    </>
  );
}
