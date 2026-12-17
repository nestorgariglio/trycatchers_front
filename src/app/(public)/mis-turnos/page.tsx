import { ProtectedRoute } from "@/components/auth/protected-route";

export default function MyAppointmentsPage() {
  return <ProtectedRoute><main className="mx-auto max-w-5xl px-6 py-12 md:px-12"><p className="text-sm font-medium text-slate-500">Portal de clientes</p><h1 className="mt-3 text-3xl font-semibold text-slate-900">Mis turnos</h1><p className="mt-3 text-slate-600">Tu sesión está activa. La gestión de turnos estará disponible próximamente.</p></main></ProtectedRoute>;
}
