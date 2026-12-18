"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { RequireAuth } from "@/components/auth/require-auth";
import { BrandMark } from "@/components/ui/brand-mark";
import {
  BarChartIcon,
  CalendarIcon,
  CloseIcon,
  ExternalLinkIcon,
  LogoutIcon,
  MenuIcon,
} from "@/components/ui/icons";
import { getRoleLabel, getUserInitials } from "@/lib/auth/navigation";

interface NavItem {
  label: string;
  href?: string;
  icon: "calendar" | "chart";
}

const OPERATION_ITEMS: NavItem[] = [
  { label: "Resumen", href: "/panel", icon: "calendar" },
  { label: "Agenda", icon: "calendar" },
  { label: "Nuevo turno presencial", icon: "calendar" },
];

const ADMIN_ITEMS: NavItem[] = [
  { label: "Dashboard y Reportes", icon: "chart" },
  { label: "Todos los turnos", icon: "calendar" },
  { label: "Configuración del negocio", icon: "chart" },
  { label: "Catálogo y Profesionales", icon: "chart" },
  { label: "Usuarios", icon: "chart" },
];

function NavIcon({ icon, active }: { icon: NavItem["icon"]; active: boolean }) {
  const colorClass = active ? "text-white" : "text-slate-400";
  if (icon === "chart") {
    return <BarChartIcon className={`h-5 w-5 shrink-0 ${colorClass}`} />;
  }
  return <CalendarIcon className={`h-5 w-5 shrink-0 ${colorClass}`} />;
}

function NavGroup({
  title,
  items,
  pathname,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </p>
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive = item.href ? pathname === item.href : false;
          if (!item.href) {
            return (
              <li key={item.label}>
                <span
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-400"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <NavIcon icon={item.icon} active={false} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="shrink-0 rounded bg-surface-subtle px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-on-surface-muted">
                    Pronto
                  </span>
                </span>
              </li>
            );
          }

          return (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-primary font-semibold text-white shadow-sm"
                    : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <NavIcon icon={item.icon} active={isActive} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PanelWorkspace({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!user) {
    return null;
  }

  const isAdmin = user.role === "Admin";

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-outline bg-surface-card px-4 lg:hidden">
        <BrandMark href="/panel" size="md" />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú del panel"
          aria-expanded={mobileOpen}
          className="rounded-lg p-2 text-on-surface-muted transition-colors hover:bg-surface-subtle hover:text-on-surface"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
      </header>

      {mobileOpen ? (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-outline bg-surface-card transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-outline/60 px-5">
          <BrandMark href="/panel" size="md" />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Cerrar menú del panel"
            className="rounded-lg p-1.5 text-on-surface-muted transition-colors hover:bg-surface-subtle hover:text-on-surface lg:hidden"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Navegación del panel">
          <NavGroup
            title="OPERACIÓN"
            items={OPERATION_ITEMS}
            pathname={pathname}
            onNavigate={() => setMobileOpen(false)}
          />

          {isAdmin ? (
            <NavGroup
              title="ADMINISTRACIÓN"
              items={ADMIN_ITEMS}
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
            />
          ) : null}
        </nav>

        <div className="mt-auto shrink-0 space-y-3 border-t border-outline px-4 pb-4 pt-3">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 text-xs font-medium text-on-surface-muted transition-colors hover:text-primary"
          >
            <ExternalLinkIcon className="h-4 w-4" />
            <span>Ir al portal público</span>
          </Link>

          <div className="flex items-center justify-between gap-2.5 pt-1">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {getUserInitials(user.name)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold leading-tight text-on-surface">
                  {user.name}
                </p>
                <p className="truncate text-xs leading-tight text-on-surface-muted">
                  {getRoleLabel(user.role)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              aria-label="Cerrar sesión"
              title="Cerrar sesión"
              className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              <LogoutIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="hidden h-16 items-center justify-between border-b border-outline bg-surface-card px-8 text-sm text-on-surface-muted lg:flex">
          <span className="font-medium text-on-surface">Panel de gestión</span>
          <span className="rounded-md bg-surface-subtle px-2.5 py-1 text-xs font-semibold text-on-surface">
            {getRoleLabel(user.role)}
          </span>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export function PanelShell({ children }: { children: ReactNode }) {
  return (
    <RequireAuth
      allowedRoles={["Admin", "Operator"]}
      forbiddenTitle="No podés acceder al panel de gestión"
      forbiddenDescription="El panel administrativo está habilitado únicamente para operadores y administradores del local."
    >
      <PanelWorkspace>{children}</PanelWorkspace>
    </RequireAuth>
  );
}
