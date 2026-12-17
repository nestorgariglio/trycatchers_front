import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";

export default function RegisterPage() {
  return <Suspense fallback={<main className="p-12 text-center text-slate-600">Cargando…</main>}><AuthForm mode="register" /></Suspense>;
}
