import Link from "next/link";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { SignOutButton } from "@/components/auth/sign-out-button";

export default function PanelLayout({ children }: LayoutProps<"/panel">) {
  return (
    <ProtectedRoute staffOnly><div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex flex-col border-b border-slate-200 bg-white p-4 md:min-h-screen md:w-60 md:border-b-0 md:border-r">
        <Link className="px-2 py-2 font-semibold text-slate-900" href="/panel">
          TryCatchers
        </Link>
        <p className="mb-2 mt-6 px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Gestión</p>
        <nav className="flex gap-2 md:flex-col" aria-label="Navegación del panel">
          <Link className="rounded-md bg-slate-100 px-3 py-2 text-sm font-medium text-slate-900" href="/panel" aria-current="page">Resumen</Link>
          <Link className="rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50" href="/">Ver portal público</Link>
        </nav>
        <p className="mt-auto hidden px-2 pt-8 text-xs text-slate-500 md:block">Área de administración</p>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 text-sm text-slate-600 md:px-8">
          <span>Panel de gestión</span>
          <SignOutButton />
        </header>
        <main className="mx-auto max-w-5xl p-6 md:p-10">{children}</main>
      </div>
    </div></ProtectedRoute>
  );
}
