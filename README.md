# TryCatchers Front (Next.js + React)

Frontend del portal público de reservas y plataforma business de gestión de turnos y servicios.

## Documentación y contratos compartidos

La especificación funcional y los acuerdos compartidos entre repositorios viven en `trycatchers_api`:

- [Especificación de Requisitos (ERS)](https://github.com/nestorgariglio/trycatchers_api/blob/main/docs/ERS.md)
- [Acuerdos Técnicos y Contratos de API](https://github.com/nestorgariglio/trycatchers_api/blob/main/docs/ACUERDOS_Y_CONTRATOS.md)

*(Si ambos repositorios están clonados en la misma carpeta padre, también pueden consultarse en `../trycatchers_api/docs/`.)*

## Requisitos locales

- Node.js 20+ (probado con Node 24)
- npm 10+

## Arranque rápido

1. Copiar `.env.example` a `.env.local` y configurar `NEXT_PUBLIC_API_URL` apuntando a la API `.NET`.
2. Instalar dependencias:

```bash
npm install
```

3. Levantar entorno de desarrollo:

```bash
npm run dev
```

4. Verificar lint y build antes de abrir un PR:

```bash
npm run lint
npm run build
```

## Cliente HTTP compartido

Usá `apiClient` desde `@/lib/http/api-client` para llamar a la API. Las rutas se indican sin repetir el prefijo `/api`, porque ya forma parte de `NEXT_PUBLIC_API_URL`:

```ts
import { ApiError, apiClient } from "@/lib/http/api-client";

try {
  const categories = await apiClient.get<Category[]>("/categories");
} catch (error) {
  const message = error instanceof ApiError
    ? error.userMessage
    : "No pudimos conectar con el servidor. Intentá nuevamente.";
}
```

El cliente adjunta el JWT guardado con `setAuthToken(token)` como `Authorization: Bearer ...`; `clearAuthToken()` lo elimina al cerrar sesión. También se puede pasar `token` en las opciones de una llamada. Los errores HTTP se exponen como `ApiError`, con `code`, `status`, `details` y `userMessage`.
