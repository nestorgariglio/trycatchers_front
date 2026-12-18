import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Iniciar sesión | TryCatchers",
  description: "Ingresá con tu cuenta para reservar o consultar tus turnos.",
};

function LoginFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4 py-12">
      <div className="h-96 w-full max-w-md animate-pulse rounded-xl border border-outline bg-surface-card" />
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  );
}
