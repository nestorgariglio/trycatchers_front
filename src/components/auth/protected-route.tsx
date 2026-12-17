"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";

export function ProtectedRoute({ children, staffOnly = false }: { children: React.ReactNode; staffOnly?: boolean }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [isLoading, user, router, pathname]);

  if (isLoading || !user) return <main className="grid min-h-[60vh] place-items-center text-sm text-slate-600">Cargando tu sesión…</main>;
  if (staffOnly && user.role === "Client") {
    return <main className="mx-auto max-w-xl px-6 py-20 text-center"><h1 className="text-2xl font-semibold text-slate-900">Acceso denegado</h1><p className="mt-3 text-slate-600">Esta sección es exclusiva para el equipo de TryCatchers.</p><Link className="mt-6 inline-flex rounded-md bg-slate-900 px-4 py-3 text-sm font-medium text-white" href="/">Volver al portal</Link></main>;
  }
  return <>{children}</>;
}
