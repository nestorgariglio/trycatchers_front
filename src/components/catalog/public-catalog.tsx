"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { apiClient, ApiError } from "@/lib/http/api-client";

type Category = { id: string; name: string };
type Service = {
  id: string;
  categoryId: string;
  categoryName: string;
  name: string;
  description?: string;
  durationMinutes: number;
  price: number;
  isActive: boolean;
};
type Professional = { id: string; name: string; specialty: string; isActive: boolean };

function money(price: number) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(price);
}

export function PublicCatalog() {
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");

  async function loadCatalog() {
    setError("");
    try {
      const [serviceData, categoryData, professionalData] = await Promise.all([
        apiClient.get<Service[]>("/services"),
        apiClient.get<Category[]>("/categories"),
        apiClient.get<Professional[]>("/professionals"),
      ]);
      setServices(serviceData.filter((service) => service.isActive));
      setCategories(categoryData);
      setProfessionals(professionalData.filter((professional) => professional.isActive));
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.userMessage : "No pudimos cargar el catálogo. Revisá tu conexión e intentá nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void Promise.resolve().then(loadCatalog); }, []);

  const visibleServices = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("es-AR");
    return services.filter((service) =>
      (!query || service.name.toLocaleLowerCase("es-AR").includes(query)) &&
      (!categoryId || service.categoryId === categoryId),
    );
  }, [services, search, categoryId]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <section className="overflow-hidden rounded-2xl bg-primary px-6 py-10 text-white sm:px-10 sm:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Portal de turnos</p>
        <h1 className="mt-3 max-w-2xl font-headline text-3xl font-bold tracking-tight sm:text-5xl">Encontrá tu próximo servicio</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">Explorá lo que ofrecemos, conocé a nuestro equipo y reservá en pocos pasos.</p>
        <a href="#servicios" className="mt-7 inline-flex h-11 items-center rounded-lg bg-white px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary-container">Explorar servicios</a>
      </section>

      <section id="servicios" className="scroll-mt-24 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-semibold uppercase tracking-wider text-primary">Catálogo</p><h2 className="mt-1 font-headline text-2xl font-bold text-on-surface">Servicios disponibles</h2></div>
          <p className="text-sm text-on-surface-muted">{services.length} servicios activos</p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_240px]">
          <label className="sr-only" htmlFor="service-search">Buscar servicio</label>
          <input id="service-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por nombre..." className="h-11 rounded-lg border border-outline bg-surface-card px-4 text-sm text-on-surface outline-none placeholder:text-on-surface-muted focus:border-primary" />
          <label className="sr-only" htmlFor="service-category">Filtrar por categoría</label>
          <select id="service-category" value={categoryId} onChange={(event) => setCategoryId(event.target.value)} className="h-11 rounded-lg border border-outline bg-surface-card px-3 text-sm text-on-surface outline-none focus:border-primary">
            <option value="">Todas las categorías</option>
            {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
        </div>
        {loading ? <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Cargando servicios">{[1, 2, 3].map((item) => <div key={item} className="h-48 animate-pulse rounded-xl border border-outline bg-surface-card" />)}</div> : error ? (
          <div role="alert" className="mt-6 rounded-xl border border-error/20 bg-error-container p-5 text-sm text-on-error-container"><p>{error}</p><button type="button" onClick={() => void loadCatalog()} className="mt-3 font-semibold underline">Reintentar</button></div>
        ) : visibleServices.length ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => <article key={service.id} className="flex flex-col rounded-xl border border-outline bg-surface-card p-5"><p className="text-xs font-semibold uppercase tracking-wide text-primary">{service.categoryName}</p><h3 className="mt-2 font-headline text-lg font-bold text-on-surface">{service.name}</h3>{service.description ? <p className="mt-2 flex-1 text-sm leading-relaxed text-on-surface-muted">{service.description}</p> : <div className="flex-1" />}<div className="mt-5 flex items-center justify-between border-t border-outline pt-4"><div><p className="font-semibold text-on-surface">{money(service.price)}</p><p className="text-xs text-on-surface-muted">{service.durationMinutes} min</p></div><Link href="/register" className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover">Reservar</Link></div></article>)}
          </div>
        ) : <div className="mt-6 rounded-xl border border-dashed border-outline-strong bg-surface-card px-6 py-10 text-center"><h3 className="font-semibold text-on-surface">No encontramos servicios</h3><p className="mt-1 text-sm text-on-surface-muted">Probá con otro nombre o elegí una categoría distinta.</p></div>}
      </section>

      <section className="pt-14">
        <div><p className="text-xs font-semibold uppercase tracking-wider text-primary">El equipo</p><h2 className="mt-1 font-headline text-2xl font-bold text-on-surface">Nuestros profesionales</h2></div>
        {loading ? <p className="mt-5 text-sm text-on-surface-muted">Cargando profesionales...</p> : error ? null : professionals.length ? <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{professionals.map((professional) => <article key={professional.id} className="flex items-center justify-between gap-4 rounded-xl border border-outline bg-surface-card p-5"><div><h3 className="font-semibold text-on-surface">{professional.name}</h3><p className="mt-1 text-sm text-on-surface-muted">{professional.specialty}</p></div><Link href="/register" className="shrink-0 text-sm font-semibold text-primary hover:text-primary-hover">Reservar</Link></article>)}</div> : <p className="mt-5 rounded-xl border border-dashed border-outline-strong bg-surface-card px-6 py-8 text-center text-sm text-on-surface-muted">Todavía no hay profesionales disponibles.</p>}
      </section>
    </main>
  );
}
