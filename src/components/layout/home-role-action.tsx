"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { isStaffRole } from "@/lib/auth/navigation";

export function HomeRoleAction() {
  const { isAuthenticated, user } = useAuth();
  const isStaff = isAuthenticated && user !== null && isStaffRole(user.role);

  return (
    <Link
      href={isStaff ? "/panel" : "/my-appointments"}
      className="inline-flex h-11 items-center justify-center rounded-lg border border-outline-strong bg-surface-card px-5 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-subtle"
    >
      {isStaff ? "Ir al panel" : "Mis turnos"}
    </Link>
  );
}
