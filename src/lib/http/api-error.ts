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
  INVALID_CREDENTIALS: "El correo o la contraseña son incorrectos.",
  ACCOUNT_DISABLED: "Tu cuenta está desactivada. Contactá al administrador para recibir ayuda.",
  EMAIL_ALREADY_EXISTS: "Ya existe una cuenta registrada con ese correo.",
  VALIDATION_ERROR: "Revisá los datos ingresados e intentá nuevamente.",
  APPOINTMENT_OVERLAP:
    "Ese horario ya no está disponible. Elegí otro horario e intentá nuevamente.",
};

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
