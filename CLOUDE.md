# CLOUDE

Este documento resume cómo trabajar y ejecutar este proyecto (Remix + TypeScript).

## Requisitos

- Node.js (LTS recomendado)
- npm (incluido con Node)

## Instalación

```bash
npm ci
```

## Desarrollo

```bash
npm run dev
```

Luego abre la URL que indique la consola (por defecto suele ser `http://localhost:3000`).

## Build / Producción

```bash
npm run build
npm run start
```

## Estructura del proyecto

- `app/`: código fuente de la app Remix
  - `routes/`: rutas/páginas (Remix file-based routing)
  - `components/`: componentes reutilizables (por ejemplo `Button/`)
  - `api/providers/`: capa de acceso a APIs/proveedores
  - `config/axios/`: configuración de Axios
  - `root.tsx`: layout raíz de Remix
  - `entry.client.tsx` / `entry.server.tsx`: puntos de entrada client/server
- `public/`: archivos estáticos
- `remix.config.js`: configuración de Remix
- `tsconfig.json`: configuración TypeScript

## Notas

- Si se agregan variables de entorno, documentarlas aquí (nombre y propósito) y mantener fuera de git cualquier archivo sensible (por ejemplo, `.env`).
