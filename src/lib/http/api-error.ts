export type ApiErrorPayload = {
  code?: string;
  message?: string;
  details?: unknown;
};

const statusMessages: Record<number, string> = {
  400: "Revisá los datos ingresados e intentá nuevamente.",
  401: "Tu sesión venció o no es válida. Iniciá sesión nuevamente.",
  403: "No tenés permiso para realizar esta acción.",
  404: "No encontramos la información solicitada.",
  409: "No se pudo completar la operación porque existe un conflicto.",
};

const codeMessages: Record<string, string> = {
  INVALID_CREDENTIALS: "El correo electrónico o la contraseña no son correctos.",
  ACCOUNT_DISABLED: "Tu cuenta está deshabilitada. Contactá al administrador.",
  EMAIL_ALREADY_EXISTS: "Ya existe una cuenta registrada con ese correo electrónico.",
  VALIDATION_ERROR: "Revisá los datos ingresados e intentá nuevamente.",
  UNAUTHORIZED: "Necesitás iniciar sesión para continuar.",
  FORBIDDEN: "No tenés permiso para acceder a esta sección.",
  NOT_FOUND: "No encontramos el recurso solicitado.",
  PROFESSIONAL_NOT_FOUND: "No encontramos el profesional indicado.",
  DATABASE_UNAVAILABLE: "El servicio no está disponible temporalmente. Intentá más tarde.",
  APPOINTMENT_OVERLAP:
    "Ese horario ya no está disponible. Elegí otro horario e intentá nuevamente.",
};

export function extractValidationErrors(details: unknown): Record<string, string[]> {
  if (!details || typeof details !== "object" || !("errors" in details)) {
    return {};
  }

  const rawErrors = (details as { errors?: unknown }).errors;
  if (!rawErrors || typeof rawErrors !== "object") {
    return {};
  }

  const parsed: Record<string, string[]> = {};
  for (const [key, value] of Object.entries(rawErrors)) {
    if (Array.isArray(value)) {
      const messages = value.filter((item): item is string => typeof item === "string");
      if (messages.length > 0) {
        parsed[key] = messages;
      }
    }
  }

  return parsed;
}

export class ApiError extends Error {
  readonly code: string;
  readonly status: number;
  readonly details: unknown;
  readonly userMessage: string;

  constructor({
    code = "API_ERROR",
    message,
    details,
    status,
  }: ApiErrorPayload & { status: number }) {
    super(message || statusMessages[status] || "Ocurrió un error al comunicarse con el servidor.");
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.details = details;
    this.userMessage =
      codeMessages[code] ?? message ?? statusMessages[status] ?? this.message;
  }
}
