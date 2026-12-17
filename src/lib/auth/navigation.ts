import type { Role } from "./types";

const AUTH_ROUTES = new Set(["/login", "/register"]);
const ROLE_LABELS: Record<Role, string> = {
  Admin: "Administrador",
  Operator: "Operador",
  Client: "Cliente",
};

export function isStaffRole(role: Role): boolean {
  return role === "Admin" || role === "Operator";
}

export function getRoleLabel(role: Role): string {
  return ROLE_LABELS[role];
}

export function getUserInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);

  if (parts.length === 0) {
    return "TC";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function hasControlOrBackslash(value: string): boolean {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code < 32 || code === 127 || code === 92) {
      return true;
    }
  }
  return false;
}

export function sanitizeNextPath(next: string | null | undefined): string | null {
  if (!next) {
    return null;
  }

  const trimmed = next.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || hasControlOrBackslash(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed, "http://localhost");
    const cleanPathname = parsed.pathname.replace(/\/+$/, "") || "/";
    if (
      parsed.origin !== "http://localhost" ||
      !parsed.pathname.startsWith("/") ||
      parsed.pathname.startsWith("//") ||
      /%(?:2f|5c)/i.test(parsed.pathname) ||
      AUTH_ROUTES.has(cleanPathname)
    ) {
      return null;
    }

    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return null;
  }
}

function matchesRoutePrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function isPathAllowedForRole(path: string, role: Role): boolean {
  try {
    const cleanPathname = new URL(path, "http://localhost").pathname.replace(/\/+$/, "") || "/";
    if (matchesRoutePrefix(cleanPathname, "/panel")) {
      return isStaffRole(role);
    }

    if (matchesRoutePrefix(cleanPathname, "/my-appointments")) {
      return role === "Client";
    }

    return true;
  } catch {
    return false;
  }
}

export function resolvePostLoginPath(role: Role, next: string | null | undefined): string {
  const safeNext = sanitizeNextPath(next);
  if (safeNext && isPathAllowedForRole(safeNext, role)) {
    return safeNext;
  }

  return isStaffRole(role) ? "/panel" : "/";
}

export function buildLoginRedirectUrl(currentPath: string, reason?: string): string {
  const params = new URLSearchParams();
  const safeNext = sanitizeNextPath(currentPath);

  if (safeNext && safeNext !== "/") {
    params.set("next", safeNext);
  }

  if (reason) {
    params.set("reason", reason);
  }

  const query = params.toString();
  return query ? `/login?${query}` : "/login";
}
