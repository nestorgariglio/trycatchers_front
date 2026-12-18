"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AuthCardShell } from "@/components/auth/auth-card-shell";
import { useAuth } from "@/components/auth/auth-provider";
import { FormField } from "@/components/auth/form-field";
import { PasswordField } from "@/components/auth/password-field";
import { loginRequest } from "@/lib/auth/auth-api";
import { EMAIL_PATTERN, resolveSubmissionError } from "@/lib/auth/form-errors";
import { resolvePostLoginPath, sanitizeNextPath } from "@/lib/auth/navigation";

interface LoginErrors {
  email?: string;
  password?: string;
}

export function LoginForm() {
  const { status, user, notice, setSession, clearNotice } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const safeNext = sanitizeNextPath(searchParams.get("next"));
  const disabledReason =
    searchParams.get("reason") === "account-disabled"
      ? "Tu cuenta está deshabilitada. Contactá al administrador."
      : null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<LoginErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (status === "authenticated" && user) {
      router.replace(resolvePostLoginPath(user.role, safeNext));
    }
  }, [status, user, safeNext, router]);

  function validate(): LoginErrors {
    const errors: LoginErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      errors.email = "Ingresá tu correo electrónico.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Ingresá un correo electrónico válido.";
    }

    if (!password) {
      errors.password = "Ingresá tu contraseña.";
    }

    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearNotice();
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await loginRequest({
        email: email.trim(),
        password,
      });

      setSession(response);
      router.replace(resolvePostLoginPath(response.user.role, safeNext));
    } catch (error) {
      const parsed = resolveSubmissionError(
        error,
        "No pudimos conectarnos con el servidor. Verificá tu conexión e intentá nuevamente.",
      );
      setFieldErrors({
        email: parsed.fieldErrors.email,
        password: parsed.fieldErrors.password,
      });
      setSubmitError(parsed.message);
      setIsSubmitting(false);
    }
  }

  const registerHref = safeNext ? `/register?next=${encodeURIComponent(safeNext)}` : "/register";

  return (
    <AuthCardShell
      title="Iniciar sesión"
      subtitle="Ingresá con tu cuenta para reservar o consultar tus turnos."
      error={submitError ?? notice ?? disabledReason}
      footerPrompt="¿No tenés cuenta?"
      footerLinkLabel="Registrate"
      footerLinkHref={registerHref}
    >
      <form onSubmit={(event) => void handleSubmit(event)} noValidate className="space-y-4">
        <FormField
          id="login-email"
          name="email"
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={(value) => {
            setEmail(value);
            if (fieldErrors.email) {
              setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }
          }}
          autoComplete="email"
          placeholder="ejemplo@correo.com"
          error={fieldErrors.email}
          disabled={isSubmitting}
        />

        <PasswordField
          id="login-password"
          name="password"
          label="Contraseña"
          value={password}
          onChange={(value) => {
            setPassword(value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
          autoComplete="current-password"
          error={fieldErrors.password}
          disabled={isSubmitting}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Ingresando..." : "Iniciar sesión"}
        </button>
      </form>
    </AuthCardShell>
  );
}
