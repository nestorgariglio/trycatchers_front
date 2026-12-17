"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ApiError } from "@/lib/http/api-client";
import { useAuth } from "@/lib/auth/auth-context";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const submitted = useRef(false);
  const { signIn, register, user, isLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const savedNotice = window.sessionStorage.getItem("trycatchers.authNotice");
    if (savedNotice) {
      setNotice(savedNotice);
      window.sessionStorage.removeItem("trycatchers.authNotice");
    }
  }, []);

  useEffect(() => {
    if (!isLoading && user && !submitted.current) router.replace(user.role === "Client" ? "/" : "/panel");
  }, [isLoading, user, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitted.current = true;
    setPending(true);
    setError("");
    setNotice("");
    const data = new FormData(event.currentTarget);
    try {
      const currentUser = isRegister
        ? await register({ name: String(data.get("name")), email: String(data.get("email")), phone: String(data.get("phone")), password: String(data.get("password")) })
        : await signIn(String(data.get("email")), String(data.get("password")));
      const next = searchParams.get("next");
      const safeNext = next?.startsWith("/") && !next.startsWith("//") ? next : null;
      router.replace(safeNext ?? (currentUser.role === "Client" ? "/" : "/panel"));
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.userMessage : "No pudimos conectar con el servidor. Intentá nuevamente.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-lg items-center px-6 py-12">
      <section className="w-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10" aria-labelledby="auth-title">
        <p className="text-sm font-medium text-slate-500">TryCatchers · Portal de turnos</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900" id="auth-title">{isRegister ? "Creá tu cuenta" : "Te damos la bienvenida"}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">{isRegister ? "Registrate para organizar y consultar tus turnos." : "Ingresá para continuar con tus turnos."}</p>
        {notice && <p className="mt-5 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900" role="alert">{notice}</p>}
        {error && <p className="mt-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>}
        <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
          {isRegister && <>
            <Field label="Nombre y apellido" name="name" autoComplete="name" required minLength={2} maxLength={100} />
            <Field label="Teléfono" name="phone" autoComplete="tel" type="tel" required minLength={6} maxLength={30} />
          </>}
          <Field label="Correo electrónico" name="email" autoComplete="email" type="email" required />
          <Field label="Contraseña" name="password" autoComplete={isRegister ? "new-password" : "current-password"} type="password" required minLength={isRegister ? 8 : undefined} maxLength={100} />
          <button className="flex w-full justify-center rounded-md bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60" disabled={pending || isLoading} type="submit">{pending ? "Procesando…" : isRegister ? "Crear cuenta" : "Ingresar"}</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">{isRegister ? "¿Ya tenés cuenta?" : "¿Todavía no tenés cuenta?"} <Link className="font-medium text-slate-900 underline underline-offset-4" href={isRegister ? "/login" : "/registro"}>{isRegister ? "Ingresá" : "Registrate"}</Link></p>
      </section>
    </main>
  );
}

function Field({ label, name, ...props }: { label: string; name: string; type?: string; autoComplete?: string; required?: boolean; minLength?: number; maxLength?: number }) {
  return <label className="block text-sm font-medium text-slate-700" htmlFor={name}>{label}<input className="mt-2 block w-full rounded-md border border-slate-300 px-3 py-2.5 text-base text-slate-900 outline-none transition focus:border-slate-600 focus:ring-2 focus:ring-slate-200" id={name} name={name} {...props} /></label>;
}
