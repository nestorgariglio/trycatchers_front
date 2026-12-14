import Link from "next/link";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="TryCatchers, inicio">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>TryCatchers</span>
        </Link>
        <nav className="site-nav" aria-label="Navegación principal">
          <Link href="/">Inicio</Link>
          <Link className="nav-action" href="/panel">Acceso al panel</Link>
        </nav>
      </header>
      {children}
      <footer className="site-footer">Turnos simples, atención cercana.</footer>
    </div>
  );
}
