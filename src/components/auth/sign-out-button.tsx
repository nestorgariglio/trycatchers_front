"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";

export function SignOutButton() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  if (!user) return null;
  return <button className="text-slate-600 hover:text-slate-900" onClick={() => { signOut(); router.replace("/"); }} type="button">Cerrar sesión</button>;
}
