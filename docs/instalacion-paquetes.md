# Instalación manual de paquetes en el Monorepo

Esta guía explica cómo instalar dependencias manualmente en los servicios de backend (Node.js y Python) y en el paquete compartido sin romper el monorepo.

---

## 1. Backend Node.js (`apps/api` — `@vitalogo/api`)

**Desde la raíz del monorepo (recomendado):**

```bash
# Dependencia normal (ej. hono, bcrypt, dotenv)
pnpm --filter @vitalogo/api add <paquete>

# Dependencia de desarrollo (ej. @types/...)
pnpm --filter @vitalogo/api add -D <paquete>
```

**O entrando a la carpeta del backend:**

```bash
cd apps/api
pnpm add <paquete>
```

### Reglas importantes
- **Usar siempre `pnpm`** (no `npm` ni `yarn`), para mantener sincronizado el único `pnpm-lock.yaml` en la raíz del proyecto.
- **Scripts de build bloqueados (`ERR_PNPM_IGNORED_BUILDS`)**: pnpm v12 bloquea por defecto scripts de `postinstall` nuevos por seguridad. Si ocurre, ejecuta `pnpm approve-builds` o agrega `<paquete>: true` en la sección `allowBuilds` de `pnpm-workspace.yaml`.
- **Dependencias compartidas con el frontend** (por ejemplo `zod`): instálalas en `packages/shared`:
  ```bash
  pnpm --filter @vitalogo/shared add <paquete>
  ```
- **Al hacer commit**: incluye siempre el `apps/api/package.json` (o `packages/shared/package.json`) junto con el `pnpm-lock.yaml` de la raíz.

---

## 2. Servicio Python (`apps/py-service`)

### Opción A — Con `uv` (recomendado)

```bash
cd apps/py-service
uv add <paquete>
```

Esto crea automáticamente el entorno virtual `.venv/` (ya ignorado en `.gitignore`), instala el paquete y actualiza `apps/py-service/pyproject.toml` y `uv.lock`.

> **Nota:** cuando el servicio Python utilice dependencias externas, actualiza los scripts `dev` y `start` en `apps/py-service/package.json` de `python3 src/main.py` a `uv run python src/main.py`.

### Opción B — Con `venv` + `pip` tradicional

```bash
cd apps/py-service
python3 -m venv .venv
source .venv/bin/activate
pip install <paquete>
```

Recuerda registrar la dependencia en `dependencies` dentro de `apps/py-service/pyproject.toml` (o en un `requirements.txt`) para que el resto del equipo pueda replicar el entorno.

---

## 3. Sincronización tras un `git pull`

Cuando otro miembro del equipo agregue nuevas dependencias:

- **Node.js / Frontend / Shared**: ejecutar `pnpm install` en la raíz del monorepo.
- **Python (con `uv`)**: ejecutar `uv sync` dentro de `apps/py-service`.
