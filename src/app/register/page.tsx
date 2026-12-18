import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Crear cuenta | TryCatchers",
  description: "Registrate para reservar turnos online y gestionar tus horarios.",
};

function RegisterFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4 py-12">
      <div className="h-[34rem] w-full max-w-md animate-pulse rounded-xl border border-outline bg-surface-card" />
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<RegisterFallback />}>
      <RegisterForm />
    </Suspense>
  );
}
