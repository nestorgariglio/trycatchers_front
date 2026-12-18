"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { AlertCircleIcon, ShieldAlertIcon } from "@/components/ui/icons";
import { buildLoginRedirectUrl, getRoleLabel, isStaffRole } from "@/lib/auth/navigation";
import type { Role } from "@/lib/auth/types";

interface RequireAuthProps {
  children: ReactNode;
  allowedRoles?: Role[];
  forbiddenTitle?: string;
  forbiddenDescription?: string;
}

function AuthLoadingState() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-12">
      <div className="flex flex-col items-center gap-3 text-center">
        <span
          className="h-8 w-8 animate-spin rounded-full border-2 border-outline-strong border-t-primary"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-on-surface-muted">Verificando sesión...</p>
      </div>
    </div>
  );
}

function RequireAuthInner({
  children,
  allowedRoles,
  forbiddenTitle = "No tenés permisos para acceder a esta sección",
  forbiddenDescription = "Esta área está restringida al personal autorizado de TryCatchers.",
}: RequireAuthProps) {
  const { status, user, error, notice, logoutCount, refreshSession, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mountLogoutCount] = useState(logoutCount);

  const queryString = searchParams.toString();
  const currentPath = queryString ? `${pathname}?${queryString}` : pathname;
  const didSignOutHere = logoutCount > mountLogoutCount;

  useEffect(() => {
    if (status !== "unauthenticated") {
      return;
    }

    if (didSignOutHere) {
      router.replace("/");
      return;
    }

    const reason = notice ? "account-disabled" : undefined;
    router.replace(buildLoginRedirectUrl(currentPath, reason));
  }, [status, didSignOutHere, notice, currentPath, router]);

  if (status === "loading" || status === "unauthenticated") {
    return <AuthLoadingState />;
  }

  if (status === "error") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-12">
        <div
          role="alert"
          className="w-full max-w-md rounded-xl border border-outline bg-surface-card p-6 text-center shadow-sm sm:p-8"
        >
          <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-error-container text-on-error-container">
            <AlertCircleIcon className="h-5 w-5" />
          </div>
          <h1 className="font-headline text-xl font-bold text-on-surface">
            No pudimos validar tu sesión
          </h1>
          <p className="mt-2 text-sm text-on-surface-muted">
            {error ?? "Ocurrió un error al comunicarnos con el servidor."}
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => void refreshSession()}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Reintentar
            </button>
            <button
              type="button"
              onClick={() => {
                logout();
                router.replace("/");
              }}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-outline bg-surface-card px-4 text-sm font-medium text-on-surface transition-colors hover:bg-surface-subtle"
            >
              Volver al inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthLoadingState />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
        <div
          role="alert"
          className="w-full max-w-lg rounded-xl border border-outline bg-surface-card p-6 text-center shadow-sm sm:p-8"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-error-container text-on-error-container">
            <ShieldAlertIcon className="h-6 w-6" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-on-error-container">
            Acceso denegado (403)
          </p>
          <h1 className="mt-1 font-headline text-2xl font-bold tracking-tight text-on-surface">
            {forbiddenTitle}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-on-surface-muted">
            {forbiddenDescription} Tu cuenta actual tiene rol{" "}
            <span className="font-semibold text-on-surface">{getRoleLabel(user.role)}</span>.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Ir al inicio
            </Link>
            {user.role === "Client" ? (
              <Link
                href="/my-appointments"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-outline bg-surface-card px-4 text-sm font-medium text-on-surface transition-colors hover:bg-surface-subtle"
              >
                Ver mis turnos
              </Link>
            ) : null}
            {isStaffRole(user.role) ? (
              <Link
                href="/panel"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-outline bg-surface-card px-4 text-sm font-medium text-on-surface transition-colors hover:bg-surface-subtle"
              >
                Volver al panel
              </Link>
            ) : null}
            <button
              type="button"
              onClick={() => {
                logout();
                router.replace("/");
              }}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-outline px-4 text-sm font-medium text-on-surface-muted transition-colors hover:bg-surface-subtle hover:text-on-surface"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export function RequireAuth(props: RequireAuthProps) {
  return (
    <Suspense fallback={<AuthLoadingState />}>
      <RequireAuthInner {...props} />
    </Suspense>
  );
}
