import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";

export default function LoginPage() {
  return <Suspense fallback={<main className="p-12 text-center text-slate-600">Cargando…</main>}><AuthForm mode="login" /></Suspense>;
}
