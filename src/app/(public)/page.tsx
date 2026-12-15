export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 md:px-12">
      <section className="rounded-xl bg-slate-50 p-8 md:p-14" aria-labelledby="welcome-title">
        <p className="text-sm font-medium text-slate-500">Portal de turnos</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl" id="welcome-title">
          Bienvenidos a una mejor gestión de turnos
        </h1>
        <p className="mt-5 max-w-xl leading-7 text-slate-600">
          Encontrá el servicio que necesitás y organizá tu próxima visita en un solo lugar.
        </p>
        <a className="mt-7 inline-flex rounded-md bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-700" href="#servicios">
          Conocer los servicios <span className="ml-2" aria-hidden="true">→</span>
        </a>
      </section>
      <section className="mx-auto max-w-2xl px-4 py-16 text-center" id="servicios">
        <p className="text-sm font-medium text-slate-500">TryCatchers</p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-900">Una mejor forma de organizar tus turnos.</h2>
        <p className="mt-3 leading-7 text-slate-600">
          Pronto vas a poder explorar servicios, profesionales y horarios disponibles desde acá.
        </p>
      </section>
    </main>
  );
}
