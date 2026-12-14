export default function Home() {
  return (
    <main className="public-main">
      <section className="welcome-card" aria-labelledby="welcome-title">
        <div className="eyebrow"><span /> Portal de turnos</div>
        <h1 id="welcome-title">Bienvenidos a una mejor gestión de turnos</h1>
        <p className="welcome-copy">Encontrá el servicio que necesitás y organizá tu próxima visita en un solo lugar.</p>
        <a className="primary-button" href="#servicios">Conocer los servicios <span aria-hidden="true">→</span></a>
        <div className="welcome-decoration" aria-hidden="true"><span>TC</span></div>
      </section>
      <section className="public-info" id="servicios">
        <p className="eyebrow">TryCatchers</p>
        <h2>Una mejor forma de organizar tus turnos.</h2>
        <p>Pronto vas a poder explorar servicios, profesionales y horarios disponibles desde acá.</p>
      </section>
    </main>
  );
}
