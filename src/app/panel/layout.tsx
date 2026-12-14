import Link from "next/link";

export default function PanelLayout({ children }: LayoutProps<"/panel">) {
  return (
    <div className="panel-shell">
      <aside className="panel-sidebar">
        <Link className="brand panel-brand" href="/panel">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>TryCatchers</span>
        </Link>
        <p className="sidebar-label">Gestión</p>
        <nav className="panel-nav" aria-label="Navegación del panel">
          <Link href="/panel" aria-current="page">Resumen</Link>
          <Link href="/">Ver portal público</Link>
        </nav>
        <p className="sidebar-note">Área de administración</p>
      </aside>
      <div className="panel-content">
        <header className="panel-header">
          <span>Panel de gestión</span>
          <span className="panel-status"><span aria-hidden="true" /> Espacio de trabajo</span>
        </header>
        <main className="panel-main">{children}</main>
      </div>
    </div>
  );
}
