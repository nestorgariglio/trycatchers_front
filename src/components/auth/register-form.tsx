"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AuthCardShell } from "@/components/auth/auth-card-shell";
import { useAuth } from "@/components/auth/auth-provider";
import { FormField } from "@/components/auth/form-field";
import { PasswordField } from "@/components/auth/password-field";
import { registerRequest } from "@/lib/auth/auth-api";
import { EMAIL_PATTERN, resolveSubmissionError } from "@/lib/auth/form-errors";
import { resolvePostLoginPath, sanitizeNextPath } from "@/lib/auth/navigation";

interface RegisterErrors {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
}

export function RegisterForm() {
  const { status, user, setSession, clearNotice } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const safeNext = sanitizeNextPath(searchParams.get("next"));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<RegisterErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (status === "authenticated" && user) {
      router.replace(resolvePostLoginPath(user.role, safeNext));
    }
  }, [status, user, safeNext, router]);

  function validate(): RegisterErrors {
    const errors: RegisterErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      errors.name = "Ingresá tu nombre completo.";
    } else if (trimmedName.length < 2 || trimmedName.length > 100) {
      errors.name = "El nombre debe tener entre 2 y 100 caracteres.";
    }

    if (!trimmedEmail) {
      errors.email = "Ingresá tu correo electrónico.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Ingresá un correo electrónico válido.";
    }

    if (!trimmedPhone) {
      errors.phone = "Ingresá tu número de teléfono.";
    } else if (trimmedPhone.length < 6 || trimmedPhone.length > 30) {
      errors.phone = "El teléfono debe tener entre 6 y 30 caracteres.";
    }

    if (!password) {
      errors.password = "Ingresá una contraseña.";
    } else if (password.length < 8) {
      errors.password = "La contraseña debe tener al menos 8 caracteres.";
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
      const response = await registerRequest({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      });

      setSession(response);
      router.replace(resolvePostLoginPath(response.user.role, safeNext));
    } catch (error) {
      const parsed = resolveSubmissionError(
        error,
        "No pudimos completar tu registro. Verificá tu conexión e intentá nuevamente.",
      );
      setFieldErrors({
        name: parsed.fieldErrors.name,
        email:
          parsed.fieldErrors.email ??
          (parsed.code === "EMAIL_ALREADY_EXISTS" ? parsed.message : undefined),
        phone: parsed.fieldErrors.phone,
        password: parsed.fieldErrors.password,
      });
      setSubmitError(parsed.message);
      setIsSubmitting(false);
    }
  }

  const loginHref = safeNext ? `/login?next=${encodeURIComponent(safeNext)}` : "/login";

  return (
    <AuthCardShell
      title="Crear cuenta"
      subtitle="Registrate para reservar turnos online y gestionar tus horarios."
      error={submitError}
      footerPrompt="¿Ya tenés cuenta?"
      footerLinkLabel="Iniciá sesión"
      footerLinkHref={loginHref}
    >
      <form onSubmit={(event) => void handleSubmit(event)} noValidate className="space-y-4">
        <FormField
          id="register-name"
          name="name"
          label="Nombre completo"
          value={name}
          onChange={(value) => {
            setName(value);
            if (fieldErrors.name) {
              setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }
          }}
          autoComplete="name"
          placeholder="María Gómez"
          error={fieldErrors.name}
          disabled={isSubmitting}
        />

        <FormField
          id="register-email"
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

        <FormField
          id="register-phone"
          name="phone"
          label="Teléfono"
          type="tel"
          value={phone}
          onChange={(value) => {
            setPhone(value);
            if (fieldErrors.phone) {
              setFieldErrors((prev) => ({ ...prev, phone: undefined }));
            }
          }}
          autoComplete="tel"
          placeholder="+54 9 379 400-0000"
          error={fieldErrors.phone}
          disabled={isSubmitting}
          inputClassName="tabular-nums"
        />

        <PasswordField
          id="register-password"
          name="password"
          label="Contraseña"
          value={password}
          onChange={(value) => {
            setPassword(value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
          autoComplete="new-password"
          placeholder="Creá una contraseña segura"
          hint="Mínimo 8 caracteres"
          error={fieldErrors.password}
          disabled={isSubmitting}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creando cuenta..." : "Registrarse"}
        </button>
      </form>
    </AuthCardShell>
  );
}
