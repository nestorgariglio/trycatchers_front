export default function PanelHome() {
  return (
    <>
      <div className="page-heading">
        <p className="eyebrow">Tu espacio de trabajo</p>
        <h1>Resumen</h1>
        <p>La gestión de turnos y servicios va a estar disponible desde este panel.</p>
      </div>
      <section className="panel-welcome" aria-label="Panel inicial">
        <div className="panel-welcome-icon" aria-hidden="true">✦</div>
        <div><h2>Todo listo para empezar</h2><p>Esta es la base del área de gestión. Los módulos del equipo se van a integrar acá.</p></div>
        <span className="coming-soon">Próximamente</span>
      </section>
    </>
  );
}
