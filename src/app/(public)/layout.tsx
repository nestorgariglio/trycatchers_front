import Link from "next/link";
import { SignOutButton } from "@/components/auth/sign-out-button";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-16 items-center justify-between border-b border-slate-200 px-6 md:px-12">
        <Link className="font-semibold text-slate-900" href="/" aria-label="TryCatchers, inicio">
          TryCatchers
        </Link>
        <nav className="flex items-center gap-5 text-sm" aria-label="Navegación principal">
          <Link className="text-slate-600 hover:text-slate-900" href="/">Inicio</Link>
          <Link className="text-slate-600 hover:text-slate-900" href="/mis-turnos">Mis turnos</Link>
          <Link className="rounded-md border border-slate-300 px-3 py-2 text-slate-700 hover:bg-slate-50" href="/login">Ingresar</Link>
          <Link className="rounded-md bg-slate-900 px-3 py-2 text-white hover:bg-slate-700" href="/registro">Crear cuenta</Link>
          <SignOutButton />
        </nav>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="border-t border-slate-200 px-6 py-5 text-center text-sm text-slate-500">Turnos simples, atención cercana.</footer>
    </div>
  );
}
