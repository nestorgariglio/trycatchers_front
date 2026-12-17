"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { BrandMark } from "@/components/ui/brand-mark";
import { AlertCircleIcon, LogoutIcon } from "@/components/ui/icons";
import { getUserInitials, isStaffRole } from "@/lib/auth/navigation";

const PUBLIC_NAV_ITEMS: Array<{ href: string; label: string; clientPortalOnly?: boolean }> = [
  { href: "/", label: "Catálogo" },
  { href: "/my-appointments", label: "Mis turnos", clientPortalOnly: true },
];

export function PublicHeader() {
  const pathname = usePathname();
  const { status, user, error, isAuthenticated, refreshSession, logout } = useAuth();

  const staffUser = Boolean(isAuthenticated && user && isStaffRole(user.role));
  const visibleNavItems = PUBLIC_NAV_ITEMS.filter((item) => !(staffUser && item.clientPortalOnly));

  return (
    <header className="sticky top-0 z-30 border-b border-outline bg-surface-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandMark href="/" size="md" />

        <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Navegación principal">
          {visibleNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`transition-colors ${
                  isActive
                    ? "font-semibold text-primary"
                    : "font-medium text-on-surface-muted hover:text-on-surface"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {status === "loading" ? (
            <div
              aria-hidden="true"
              className="h-9 w-36 animate-pulse rounded-lg bg-surface-subtle"
            />
          ) : isAuthenticated && user ? (
            <>
              {staffUser ? (
                <Link
                  href="/panel"
                  className="hidden rounded-lg border border-outline bg-surface px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary-container sm:inline-flex"
                >
                  Ir al panel
                </Link>
              ) : null}
              <div className="flex items-center gap-2 rounded-lg border border-outline bg-surface px-2.5 py-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                  {getUserInitials(user.name)}
                </span>
                <span className="hidden max-w-[140px] truncate text-sm font-medium text-on-surface sm:inline">
                  {user.name}
                </span>
              </div>
              <button
                type="button"
                onClick={logout}
                aria-label="Cerrar sesión"
                title="Cerrar sesión"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-outline px-3 text-sm font-medium text-on-surface-muted transition-colors hover:bg-surface-subtle hover:text-on-surface"
              >
                <LogoutIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Cerrar sesión</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex h-9 items-center justify-center rounded-lg px-3 text-sm font-medium text-on-surface-muted transition-colors hover:bg-surface-subtle hover:text-on-surface"
              >
                Iniciar sesión
              </Link>
              <Link
                href="/register"
                className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>

      <nav
        aria-label="Navegación móvil"
        className="flex items-center gap-5 border-t border-outline bg-surface px-4 py-2 text-xs font-medium md:hidden"
      >
        {visibleNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive ? "font-semibold text-primary" : "text-on-surface-muted hover:text-on-surface"
              }
            >
              {item.label}
            </Link>
          );
        })}
        {isAuthenticated && staffUser ? (
          <Link href="/panel" className="ml-auto font-semibold text-primary hover:text-primary-hover">
            Ir al panel
          </Link>
        ) : null}
      </nav>

      {status === "error" && error ? (
        <div
          role="alert"
          className="border-t border-error/20 bg-error-container px-4 py-2.5 text-xs text-on-error-container"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <AlertCircleIcon className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void refreshSession()}
                className="rounded-md bg-white/80 px-2.5 py-1 font-semibold text-on-error-container transition-colors hover:bg-white"
              >
                Reintentar
              </button>
              <button
                type="button"
                onClick={logout}
                className="rounded-md border border-error/25 px-2.5 py-1 font-medium text-on-error-container transition-colors hover:bg-white/60"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
