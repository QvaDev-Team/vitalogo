# Estructura del Monorepo — Vitalogo

Vitalogo está organizado como un **monorepo** gestionado con **pnpm workspaces** y orquestado con **Turborepo**. Esto permite mantener el frontend, los servicios de backend y el código compartido en un solo repositorio con builds cacheados y comandos unificados desde la raíz.

## Árbol de carpetas

```text
vitalogo/
├── apps/
│   ├── web/                      # Frontend principal (@vitalogo/web) — Next.js 16 + React 19
│   │   ├── app/                  # App Router (layouts, páginas y estilos globales)
│   │   │   ├── globals.css       # Estilos globales y variables de Tailwind CSS v4 + shadcn/ui
│   │   │   ├── layout.tsx        # Layout raíz (fuentes Geist y TooltipProvider)
│   │   │   └── page.tsx          # Página principal
│   │   ├── components/
│   │   │   └── ui/               # Componentes de shadcn/ui (63 componentes listos para usar)
│   │   ├── hooks/                # Custom hooks de React (use-mobile, use-highlighted-code)
│   │   ├── lib/                  # Utilidades del frontend (utils.ts, highlighter.tsx)
│   │   ├── public/               # Recursos estáticos (imágenes, íconos, SVGs)
│   │   ├── store/                # Estado global con Zustand (use-app-store.ts)
│   │   ├── components.json       # Configuración de shadcn/ui
│   │   ├── eslint.config.mjs     # Configuración de ESLint
│   │   ├── next.config.ts        # Configuración de Next.js (Turbopack + transpilePackages)
│   │   ├── package.json          # Dependencias y scripts del frontend
│   │   └── tsconfig.json         # Configuración de TypeScript del frontend
│   │
│   ├── api/                      # Backend Node.js (@vitalogo/api) — TypeScript + PostgreSQL
│   │   ├── src/
│   │   │   └── index.ts          # Punto de entrada del servidor HTTP (puerto 4000, /health)
│   │   ├── package.json          # Dependencias (pg, drizzle-orm, @vitalogo/shared) y scripts
│   │   └── tsconfig.json         # Configuración de TypeScript del backend Node.js
│   │
│   └── py-service/               # Servicio Python (@vitalogo/py-service) — Python estándar
│       ├── src/
│       │   ├── __init__.py       # Inicializador del paquete Python
│       │   └── main.py           # Servidor HTTP nativo en Python (puerto 8000, /health)
│       ├── package.json          # Scripts mínimos para orquestación con Turborepo
│       └── pyproject.toml        # Metadatos del proyecto Python (>=3.11)
│
├── packages/
│   └── shared/                   # Código compartido (@vitalogo/shared)
│       ├── src/
│       │   └── index.ts          # Tipos, interfaces y constantes compartidas entre web y api
│       ├── package.json          # Configuración del paquete workspace
│       └── tsconfig.json         # Compilación a dist/ con declaraciones (.d.ts)
│
├── docs/
│   └── estructura.md             # Esta guía de arquitectura y carpetas
│
├── docker-compose.yml            # Servicio PostgreSQL 17 para desarrollo local
├── .env.example                  # Plantilla de variables de entorno (DATABASE_URL)
├── .gitignore                    # Reglas de archivos ignorados (Next, Turbo, Node, Python)
├── package.json                  # Punto de entrada del monorepo (scripts globales y turbo)
├── pnpm-lock.yaml                # Lockfile unificado de todos los workspaces
├── pnpm-workspace.yaml           # Definición de workspaces (apps/*, packages/*) y allowBuilds
└── turbo.json                    # Definición de tareas, dependencias (^build) y caché
```

## Descripción de los workspaces

| Workspace | Paquete | Rol | Stack principal |
| :--- | :--- | :--- | :--- |
| `apps/web` | `@vitalogo/web` | Interfaz web de gestión y generación de catálogos | Next.js 16, React 19, Tailwind CSS v4, shadcn/ui, Lucide, Zustand, TanStack Query & Table, React Hook Form, Zod, dnd-kit |
| `apps/api` | `@vitalogo/api` | API principal y acceso a base de datos | Node.js, TypeScript, `tsx`, PostgreSQL (`pg` + `drizzle-orm` + `drizzle-kit`) |
| `apps/py-service` | `@vitalogo/py-service` | Servicio auxiliar en Python | Python 3 (librería estándar `http.server`) |
| `packages/shared` | `@vitalogo/shared` | Contratos de datos y utilidades compartidas | TypeScript (importado como `workspace:*` por `web` y `api`) |

## Comandos principales (desde la raíz)

```bash
# Base de datos (PostgreSQL 17 en Docker)
pnpm db:up          # Levanta PostgreSQL en localhost:5432
pnpm db:down        # Detiene el contenedor de PostgreSQL

# Desarrollo
pnpm dev            # Ejecuta todos los workspaces en paralelo con Turborepo
pnpm dev:web        # Solo el frontend (Next.js)
pnpm dev:api        # Solo el backend Node.js (puerto 4000)
pnpm dev:py         # Solo el servicio Python (puerto 8000)

# Calidad y compilación
pnpm build          # Compila todos los paquetes respetando el grafo de dependencias
pnpm typecheck      # Verifica tipos TypeScript en todos los workspaces
pnpm lint           # Ejecuta el linter en los workspaces configurados
```

## Convenciones clave

- **Un solo lockfile**: todas las dependencias Node.js se gestionan desde la raíz con `pnpm install` (o `pnpm --filter <paquete> add <dep>`).
- **Código compartido**: cualquier tipo o constante que necesiten tanto `apps/web` como `apps/api` debe vivir en `packages/shared/src/` e importarse desde `@vitalogo/shared`.
- **Variables de entorno**: copia `.env.example` a `.env` antes de levantar la base de datos o los servicios locales.
