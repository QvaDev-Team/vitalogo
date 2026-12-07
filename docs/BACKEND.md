# VITALOGO — Backend Architecture & Development Requirements

**Proyecto:** Vitalogo  
**Tipo:** Plataforma SaaS de generación y gestión de catálogos digitales  
**Documento:** Especificación técnica del backend  
**Destinatario:** Desarrollador Backend  
**Tecnologías admitidas:** Node.js / Python  
**Arquitectura recomendada:** NestJS + TypeScript  
**Base de datos:** PostgreSQL  
**Almacenamiento:** MinIO / S3  
**Modelo comercial:** Suscripciones mensuales y anuales  
**Arquitectura:** Multi-tenant

---

# 1. Definición funcional de Vitalogo

Vitalogo es una plataforma SaaS que permite a diferentes negocios crear, personalizar, publicar y administrar catálogos digitales.

La plataforma estará dividida en dos grandes áreas:

1. Backoffice administrativo: administración global de Vitalogo.
2. Área de clientes: contratación de planes, creación y gestión de catálogos.

## 1.1. Decisiones funcionales definitivas

| Característica | Decisión |
|---|---|
| Modelo de clientes | Multi-tenant |
| Catálogos por cliente | Varios, según el plan |
| Modelo de monetización | Suscripción |
| Periodicidad | Mensual y/o anual |
| Gestión de proveedores API | Centralizada por administradores |
| Incorporación de elementos | APIs externas o manual |
| Almacenamiento | PostgreSQL + MinIO/S3 |
| Publicación | Catálogos públicos independientes |
| Autorización | Roles, permisos y derechos comerciales |

## 1.2. Concepto comercial principal

El cliente contrata una suscripción que determina las funcionalidades y capacidades disponibles en su espacio de trabajo.

La suscripción define:

- Cantidad máxima de catálogos.
- Cantidad máxima de elementos por catálogo.
- Tipos de catálogos permitidos.
- Plantillas disponibles.
- Integraciones externas disponibles.
- Capacidad de almacenamiento.
- Número de usuarios colaboradores.
- Funcionalidades de personalización.
- Estadísticas disponibles.
- Otras funcionalidades premium.

Los límites y características deben configurarse desde el backoffice.

**No se deben establecer límites comerciales directamente en el código.**

---

# 2. Arquitectura general

Se recomienda una arquitectura modular con separación entre las funcionalidades administrativas, comerciales y operativas.

```text
VITALOGO
│
├── BACKOFFICE ADMINISTRATIVO
│   ├── Dashboard global
│   ├── Usuarios
│   ├── Clientes
│   ├── Workspaces
│   ├── Planes
│   ├── Suscripciones
│   ├── Pagos
│   ├── Catálogos
│   ├── Plantillas
│   ├── Proveedores API
│   ├── Integraciones
│   ├── Estadísticas
│   └── Configuración
│
├── ÁREA DE CLIENTES
│   ├── Dashboard
│   ├── Mi suscripción
│   ├── Mis catálogos
│   ├── Crear catálogo
│   ├── Categorías
│   ├── Elementos
│   ├── Editor visual
│   ├── Redes sociales
│   └── Estadísticas
│
├── MOTOR DE CATÁLOGOS
│   ├── Tipos de catálogo
│   ├── Plantillas
│   ├── Categorías
│   ├── Elementos
│   └── Publicación
│
├── MOTOR DE METADATOS
│   ├── Proveedores
│   ├── Adaptadores
│   ├── Búsquedas
│   ├── Normalización
│   └── Importación
│
└── SERVICIOS COMERCIALES
    ├── Planes
    ├── Suscripciones
    ├── Pagos
    ├── Webhooks
    └── Entitlements
```

## 2.1. Arquitectura multi-tenant

Cada cliente tendrá un espacio de trabajo independiente.

La entidad principal para separar los datos será `Workspace`.

Un usuario podrá pertenecer a uno o varios espacios de trabajo, según sus permisos.

Ejemplo:

```text
Vitalogo
│
├── Workspace: Extreme Copy
│   ├── Subscription: Profesional
│   ├── Catalog: Impresión
│   ├── Catalog: Papelería
│   └── Catalog: Servicios
│
├── Workspace: Negocio A
│   ├── Subscription: Básico
│   └── Catalog: Productos
│
└── Workspace: Negocio B
    ├── Subscription: Empresarial
    ├── Catalog: Libros
    ├── Catalog: Películas
    └── Catalog: Colecciones
```

Los espacios de trabajo estarán aislados mediante validaciones de autorización en el backend.

---

# 3. Stack tecnológico y dependencias

## 3.1. Backend recomendado: Node.js + NestJS

Se recomienda NestJS con TypeScript.

### Dependencias principales

```bash
npm install @nestjs/common @nestjs/core @nestjs/platform-express
npm install @nestjs/config
npm install @nestjs/swagger
npm install @nestjs/terminus
npm install class-validator class-transformer
npm install reflect-metadata rxjs
```

### Base de datos

```bash
npm install @prisma/client
npm install -D prisma
```

### Autenticación y seguridad

```bash
npm install @nestjs/jwt @nestjs/passport
npm install passport passport-jwt
npm install bcrypt
npm install helmet
npm install @nestjs/throttler
```

Se recomienda utilizar Argon2id para el almacenamiento de contraseñas cuando se configure el sistema de hashing.

### Integraciones externas

```bash
npm install @nestjs/axios axios
```

### Archivos

```bash
npm install @aws-sdk/client-s3
npm install @aws-sdk/s3-request-presigner
npm install multer
```

### Procesamiento de tareas

```bash
npm install @nestjs/bullmq bullmq ioredis
```

### Pagos

```bash
npm install stripe
```

El proveedor de pagos definitivo debe seleccionarse según el país de registro de Vitalogo y su disponibilidad comercial.

### Logs

```bash
npm install nestjs-pino pino-http
```

### Testing

```bash
npm install -D jest @nestjs/testing
npm install -D supertest
```

## 3.2. Alternativa Python

Si el equipo decide trabajar con Python, se recomienda FastAPI.

```bash
pip install fastapi "uvicorn[standard]"
pip install pydantic pydantic-settings
pip install sqlalchemy asyncpg alembic
pip install pyjwt "pwdlib[argon2]"
pip install httpx
pip install minio
pip install celery redis
pip install stripe
pip install pytest pytest-asyncio
```

La arquitectura funcional y los contratos de la API deben mantenerse independientemente del framework seleccionado.

## 3.3. Infraestructura

| Servicio | Tecnología |
|---|---|
| API | NestJS / FastAPI |
| Base de datos | PostgreSQL |
| ORM | Prisma / SQLAlchemy |
| Caché | Redis |
| Colas | BullMQ / Celery |
| Archivos | MinIO / S3 |
| Contenedores | Docker |
| Documentación | Swagger / OpenAPI |
| Logs | Pino / Structlog |

No se recomienda desarrollar microservicios independientes desde el inicio. Un backend modular permite desarrollar el MVP con menor complejidad operativa y separar servicios posteriormente cuando exista una necesidad real.

---

# 4. Módulos del backend

La aplicación debe dividirse en los siguientes módulos:

```text
src/
├── auth/
├── users/
├── roles/
├── permissions/
├── workspaces/
├── workspace-members/
│
├── plans/
├── subscriptions/
├── payments/
├── entitlements/
│
├── catalog-types/
├── catalogs/
├── catalog-templates/
├── categories/
├── items/
│
├── metadata/
│   ├── providers/
│   ├── adapters/
│   ├── normalizers/
│   └── imports/
│
├── media/
├── social-links/
├── analytics/
├── notifications/
├── audit/
│
├── jobs/
├── database/
├── config/
└── common/
```

Cada módulo debe contener sus controladores, servicios, DTO, entidades o modelos y validaciones correspondientes.

---

# 5. Gestión de usuarios y roles

## 5.1. Roles iniciales

### Superadministrador

Acceso global a Vitalogo.

- Gestionar usuarios.
- Gestionar clientes.
- Gestionar workspaces.
- Crear y modificar planes.
- Gestionar suscripciones.
- Consultar pagos.
- Configurar proveedores API.
- Gestionar catálogos.
- Gestionar plantillas.
- Consultar estadísticas globales.
- Administrar configuraciones.

### Administrador de plataforma

Acceso administrativo limitado según permisos asignados.

### Propietario del workspace

- Gestionar su espacio de trabajo.
- Consultar su suscripción.
- Crear catálogos dentro de los límites.
- Administrar elementos.
- Administrar colaboradores.
- Gestionar sus redes sociales.

### Editor

- Administrar catálogos autorizados.
- Crear y editar elementos.
- Gestionar categorías.
- Personalizar contenido.

### Visualizador

- Consultar catálogos y estadísticas autorizadas.
- Sin permisos de modificación.

Los permisos deben ser configurables y verificarse en el backend.

---

# 6. Sistema de planes y funcionalidades

Este módulo constituye la base comercial de Vitalogo.

El administrador podrá crear planes que definan las capacidades disponibles para cada cliente.

## 6.1. Gestión de planes

### Ejemplo de planes

| Característica | Básico | Profesional | Empresarial |
|---|---:|---:|---:|
| Catálogos | 1 | 5 | 20 |
| Elementos por catálogo | 100 | 1.000 | 10.000 |
| Plantillas | Básicas | Todas | Todas |
| APIs externas | Seleccionadas | Ampliadas | Todas las autorizadas |
| Personalización | Básica | Avanzada | Completa |
| Estadísticas | Básicas | Avanzadas | Avanzadas |
| Colaboradores | 1 | 5 | 20 |

Los valores son ejemplos iniciales. Todos los límites deben ser editables desde el backoffice.

### Información del plan

```text
Plan
----
id
name
description
code
monthly_price
annual_price
currency
features
limits
status
created_at
updated_at
```

### Funcionalidades del administrador

- Crear planes.
- Editar planes.
- Duplicar planes.
- Activar y desactivar planes.
- Definir precios mensuales.
- Definir precios anuales.
- Configurar límites.
- Configurar funcionalidades.
- Asociar integraciones disponibles.
- Consultar clientes asociados.

Los planes desactivados no estarán disponibles para nuevas contrataciones, pero no deben eliminar automáticamente las suscripciones existentes.

## 6.2. Características y límites dinámicos

Las funcionalidades deben almacenarse como configuraciones estructuradas.

Ejemplo:

```json
{
  "features": {
    "custom_themes": true,
    "advanced_analytics": false,
    "external_metadata": true,
    "custom_domains": false,
    "team_members": true
  },
  "limits": {
    "max_catalogs": 5,
    "max_items_per_catalog": 1000,
    "max_storage_mb": 2048,
    "max_team_members": 5
  }
}
```

No se deben comprobar los permisos comerciales mediante nombres de planes como `basic`, `pro` o `enterprise`.

El sistema debe consultar las características y límites efectivos del cliente.

---

# 7. Sistema de suscripciones

## 7.1. Funcionamiento

La suscripción pertenece al workspace y no directamente a un catálogo.

Un workspace tendrá una suscripción que determina cuántos catálogos puede crear.

### Flujo

1. El usuario se registra.
2. Se crea su workspace.
3. El usuario consulta los planes disponibles.
4. Selecciona un plan.
5. Selecciona periodicidad mensual o anual.
6. El backend genera la contratación.
7. El proveedor de pagos procesa el pago.
8. El proveedor notifica el resultado mediante webhook.
9. El backend verifica el evento.
10. Se activa la suscripción.
11. Se habilitan las funcionalidades contratadas.
12. El usuario puede crear los catálogos permitidos.

## 7.2. Estados de suscripción

```text
incomplete
trialing
active
past_due
paused
canceled
expired
```

El backend debe controlar las transiciones entre estados.

### Comportamiento

**active**
- El cliente puede utilizar las funcionalidades contratadas.

**past_due**
- Existe un problema con el cobro.
- Se debe aplicar una política de gracia configurable.
- Se deben generar notificaciones.

**paused**
- El acceso a funcionalidades sujetas a la suscripción queda restringido según la política comercial.

**canceled**
- Se ha solicitado cancelar la renovación.
- Si se cancela al final del período, el cliente conserva acceso hasta esa fecha.

**expired**
- El período contratado ha terminado sin renovación.

No se deben eliminar catálogos ni elementos por la expiración de una suscripción.

## 7.3. Modelo de suscripción

```text
Subscription
------------
id
workspace_id
plan_id
status
billing_period
provider
provider_customer_id
provider_subscription_id
current_period_start
current_period_end
trial_start
trial_end
cancel_at_period_end
canceled_at
created_at
updated_at
```

Debe contemplarse una relación con las versiones o configuraciones históricas del plan.

## 7.4. Historial de contratación

Se recomienda implementar `SubscriptionHistory` para registrar:

- Plan anterior.
- Plan nuevo.
- Fecha del cambio.
- Tipo de operación.
- Usuario responsable.
- Motivo.

También debe guardarse una copia de las condiciones comerciales aplicables a cada contratación, evitando que la modificación posterior de un plan altere retroactivamente los derechos ya contratados.

## 7.5. Cambios de plan

El sistema debe permitir:

- Upgrade.
- Downgrade.
- Renovación.
- Cancelación.
- Reactivación cuando sea admitida.
- Cambio de periodicidad.

Las reglas de prorrateo y aplicación del cambio deben ser configurables y respetar las condiciones del proveedor de pagos.

### Importante: downgrade

Si el cliente tiene 8 catálogos y cambia de un plan que permite 10 a uno que permite 3, no se deben eliminar automáticamente los 5 catálogos excedentes.

Se debe:

1. Registrar el cambio.
2. Mantener los datos existentes.
3. Marcar el workspace como excedido de capacidad.
4. Impedir nuevas creaciones hasta volver a cumplir los límites.
5. Aplicar una política definida para publicación y edición de los catálogos excedentes.

---

# 8. Motor de derechos comerciales (Entitlements)

Se debe desarrollar un módulo independiente encargado de determinar qué puede hacer cada workspace según su suscripción.

Este módulo será responsable de evaluar los límites y funcionalidades.

## 8.1. Responsabilidades

- Consultar la suscripción.
- Consultar el plan vigente.
- Resolver características habilitadas.
- Resolver límites.
- Consultar consumo actual.
- Validar operaciones.
- Informar capacidades restantes.

## 8.2. Ejemplo de validación

Un cliente tiene:

- Plan Profesional.
- Máximo de 5 catálogos.
- 3 catálogos activos.

Cuando intenta crear un cuarto catálogo:

```text
Límite contratado: 5
Catálogos utilizados: 3
Disponibles: 2

Resultado: PERMITIDO
```

Si intenta crear el sexto:

```text
Límite contratado: 5
Catálogos utilizados: 5
Disponibles: 0

Resultado: RECHAZADO
```

El backend debe realizar esta validación antes de crear el catálogo y protegerla frente a peticiones simultáneas.

## 8.3. Servicio recomendado

```typescript
interface EntitlementService {
  hasFeature(
    workspaceId: string,
    feature: string
  ): Promise<boolean>;

  getLimit(
    workspaceId: string,
    limit: string
  ): Promise<number>;

  getUsage(
    workspaceId: string,
    resource: string
  ): Promise<number>;

  canCreateCatalog(
    workspaceId: string
  ): Promise<boolean>;

  canAddItem(
    workspaceId: string,
    catalogId: string
  ): Promise<boolean>;
}
```

La lógica debe implementarse en servicios backend y no depender del estado visual del frontend.

---

# 9. Gestión de catálogos

## 9.1. Relación con suscripciones

Cada catálogo debe pertenecer a un workspace.

El plan contratado determina cuántos catálogos puede crear ese workspace.

```text
Workspace
   │
   ├── Subscription
   │      └── Plan
   │
   └── Catalogs
          ├── Catalog A
          ├── Catalog B
          └── Catalog C
```

No se debe asociar directamente el plan a cada catálogo como mecanismo principal de autorización.

## 9.2. Modelo Catalog

```text
Catalog
-------
id
workspace_id
catalog_type_id
template_id
name
slug
description
logo
cover_image
theme
configuration
status
created_at
updated_at
published_at
```

### Estados

```text
draft
published
suspended
archived
```

El estado comercial de la suscripción debe gestionarse independientemente del estado de publicación.

## 9.3. Validaciones

Antes de crear un catálogo:

- Comprobar usuario autenticado.
- Comprobar acceso al workspace.
- Comprobar suscripción válida.
- Consultar límite de catálogos.
- Consultar cantidad utilizada.
- Validar tipo de catálogo permitido.
- Validar disponibilidad de plantilla.
- Validar unicidad del slug.

La operación debe ser transaccional para evitar superar los límites cuando se reciben varias solicitudes simultáneas.

---

# 10. Tipos de catálogos

Vitalogo no debe limitarse a catálogos de productos comerciales.

Debe existir un módulo que permita definir diferentes tipos de catálogo.

Ejemplos:

- Libros.
- Películas.
- Videojuegos.
- Música.
- Productos.
- Servicios.
- Tecnología.
- Colecciones.
- Otros tipos personalizados.

## 10.1. Modelo CatalogType

```text
CatalogType
-----------
id
name
code
description
icon
item_schema
available_providers
default_configuration
status
created_at
updated_at
```

### Responsabilidades

- Definir el tipo de catálogo.
- Definir los campos disponibles.
- Definir campos obligatorios.
- Definir tipos de datos.
- Asociar proveedores compatibles.
- Definir categorías iniciales.
- Definir configuraciones por defecto.

### Formularios dinámicos

El backend debe proporcionar un esquema que permita al frontend construir formularios dinámicos.

Ejemplo conceptual:

```json
{
  "code": "books",
  "fields": [
    {
      "name": "title",
      "label": "Título",
      "type": "text",
      "required": true
    },
    {
      "name": "author",
      "label": "Autor",
      "type": "text",
      "required": true
    },
    {
      "name": "isbn",
      "label": "ISBN",
      "type": "text",
      "required": false
    },
    {
      "name": "cover",
      "label": "Portada",
      "type": "image",
      "required": false
    }
  ]
}
```

El backend debe validar los valores de acuerdo con el esquema correspondiente.

La configuración de campos debe ser controlada por administradores autorizados.

---

# 11. Sistema de proveedores de metadatos

Este módulo debe centralizar las integraciones con APIs externas.

Los administradores de Vitalogo serán los responsables de registrar, configurar y habilitar los proveedores.

Los clientes no tendrán acceso a las credenciales de las APIs.

## 11.1. Administración de proveedores

El backoffice debe permitir:

- Registrar proveedor.
- Configurar nombre.
- Configurar descripción.
- Configurar URL base.
- Configurar método de autenticación.
- Registrar credenciales.
- Definir endpoints.
- Configurar límites de uso.
- Activar o desactivar proveedor.
- Probar conexión.
- Consultar errores.
- Consultar estadísticas de consumo.

## 11.2. Modelo MetadataProvider

```text
MetadataProvider
----------------
id
name
code
description
base_url
auth_type
credentials_encrypted
configuration
rate_limit
status
created_at
updated_at
```

Las credenciales deben almacenarse cifradas o mediante un gestor de secretos. No deben aparecer en las respuestas de la API administrativa.

## 11.3. Relación entre proveedores y tipos de catálogo

No todos los proveedores son compatibles con todos los tipos de catálogo.

Se necesita una relación:

```text
CatalogTypeProvider
-------------------
id
catalog_type_id
provider_id
configuration
status
```

Ejemplo:

| Tipo de catálogo | Proveedor |
|---|---|
| Libros | API de libros A |
| Libros | API de libros B |
| Películas | API de películas |
| Videojuegos | API de videojuegos |
| Productos | API de productos |

## 11.4. Disponibilidad por plan

Se debe definir qué proveedores puede utilizar cada plan.

Relación:

```text
PlanProvider
------------
id
plan_id
provider_id
usage_limit
status
```

El administrador podrá decidir que una integración:

- Esté disponible para todos los planes.
- Esté disponible únicamente para planes superiores.
- Tenga límites de uso por período.
- Esté disponible solamente para determinados tipos de catálogo.

La disponibilidad se determinará combinando:

1. Estado global del proveedor.
2. Compatibilidad con el tipo de catálogo.
3. Derechos del plan.
4. Límites de uso.
5. Estado de la suscripción.

## 11.5. Flujo de búsqueda

```text
Cliente
   │
   ▼
Selecciona tipo de catálogo
   │
   ▼
Consulta proveedores disponibles
   │
   ▼
Selecciona proveedor
   │
   ▼
Introduce término de búsqueda
   │
   ▼
Backend valida suscripción y permisos
   │
   ▼
Backend consulta proveedor externo
   │
   ▼
Normalizador transforma respuesta
   │
   ▼
Frontend recibe resultados
   │
   ▼
Cliente selecciona elemento
   │
   ▼
Backend valida nuevamente los permisos
   │
   ▼
Guarda elemento en el catálogo
```

La segunda validación es importante porque los permisos o límites pueden cambiar entre la búsqueda y la importación.

## 11.6. Límites de consumo

Los administradores podrán definir límites para evitar consumos excesivos de las APIs.

Se recomienda registrar:

- Workspace.
- Proveedor.
- Tipo de operación.
- Cantidad de solicitudes.
- Fecha.
- Estado.
- Coste estimado, cuando sea conocido.

Modelo:

```text
MetadataUsage
-------------
id
workspace_id
provider_id
operation
request_count
period_start
created_at
```

Los límites deben poder ser globales, por workspace y por plan.

Se recomienda utilizar Redis para controlar rate limits y PostgreSQL para conservar el historial de consumo.

## 11.7. Arquitectura de adapters

Cada proveedor debe implementar una interfaz común.

```typescript
interface MetadataProviderAdapter {
  search(
    query: string,
    options?: SearchOptions
  ): Promise<MetadataResult[]>;

  getById(
    externalId: string
  ): Promise<MetadataResult | null>;

  getProviderInfo(): ProviderInfo;
}
```

Todos los adapters deben transformar sus respuestas al modelo común de Vitalogo.

No se debe implementar la lógica de una API externa directamente dentro del módulo de elementos.

---

# 12. Sistema unificado de elementos

Los elementos podrán proceder de dos fuentes:

- Introducción manual.
- Importación desde proveedores externos.

Ambas modalidades deben utilizar la misma entidad principal.

## 12.1. Modelo CatalogItem

```text
CatalogItem
-----------
id
catalog_id
category_id

title
description
image_url
gallery

source_type
provider_id
external_id

metadata
attributes

price
currency

status
featured
sort_order

created_at
updated_at
```

### Origen del elemento

```text
source_type:
  manual
  external_api
```

### Metadatos

Se recomienda separar:

- `metadata`: datos originales recibidos del proveedor.
- `attributes`: características normalizadas y específicas del tipo de catálogo.
- Campos principales: datos que se muestran en el catálogo y pueden personalizarse.

La información original no debe sobrescribirse cuando el cliente modifique los datos visibles.

## 12.2. Incorporación manual

El cliente podrá agregar elementos mediante formularios dinámicos.

Características:

- Imagen opcional.
- Descripción opcional según el esquema.
- Precio opcional.
- Campos personalizados.
- Categoría.
- Estado.
- Orden.

## 12.3. Incorporación mediante API

El cliente podrá:

- Buscar.
- Consultar metadatos.
- Previsualizar resultados.
- Seleccionar.
- Importar.
- Editar datos visibles.
- Actualizar metadatos cuando el proveedor lo permita.

Debe conservarse la referencia externa para evitar importaciones duplicadas accidentales.

---

# 13. Sistema de pagos

## 13.1. Arquitectura

La lógica comercial debe ser independiente del proveedor de pagos.

Se recomienda una interfaz:

```typescript
interface PaymentProvider {
  createCustomer(data: CustomerData): Promise<CustomerResult>;

  createSubscription(
    data: SubscriptionRequest
  ): Promise<SubscriptionResult>;

  cancelSubscription(
    providerSubscriptionId: string
  ): Promise<void>;

  verifyWebhook(
    payload: unknown,
    signature: string
  ): Promise<boolean>;
}
```

## 13.2. Entidades

### Payment

```text
Payment
-------
id
workspace_id
subscription_id
provider
provider_payment_id
amount
currency
status
paid_at
created_at
```

### PaymentEvent

```text
PaymentEvent
------------
id
provider
provider_event_id
event_type
payload
processed_at
status
created_at
```

Los eventos deben procesarse de forma idempotente para evitar activar dos veces una suscripción por notificaciones repetidas.

## 13.3. Requisitos

- Confirmación mediante webhook.
- Validación de firma.
- Protección contra eventos duplicados.
- Registro de pagos fallidos.
- Historial de transacciones.
- Renovaciones automáticas.
- Cancelaciones.
- Cambios de plan.
- Gestión de períodos de gracia.
- Reintentos de cobro según el proveedor.

No almacenar información sensible de tarjetas bancarias en Vitalogo.

---

# 14. Categorías y archivos

Cada catálogo debe tener sus propias categorías y elementos.

Las imágenes se almacenarán en MinIO/S3.

El backend debe gestionar:

- Subida.
- Validación.
- Eliminación.
- Miniaturas.
- Galerías.
- Asociación con catálogos.
- Asociación con categorías.
- Asociación con elementos.

La biblioteca multimedia debe estar aislada por workspace.

---

# 15. Redes sociales y contacto

Cada workspace podrá configurar:

- WhatsApp.
- Instagram.
- Facebook.
- TikTok.
- X.
- YouTube.
- Página web.
- Teléfono.
- Correo electrónico.

Modelo:

```text
SocialLink
----------
id
workspace_id
platform
url
display_name
is_active
sort_order
```

Los catálogos públicos mostrarán los canales configurados.

Los visitantes podrán contactar directamente con el negocio.

No es necesario desarrollar inicialmente un sistema de mensajería propio.

---

# 16. Catálogos públicos

Cada catálogo publicado tendrá una URL independiente.

Ejemplos:

```text
vitalogo.com/catalogo/extreme-copy
vitalogo.com/catalogo/negocio-a
vitalogo.com/catalogo/negocio-b
```

Se debe permitir evolucionar hacia dominios personalizados.

La API pública debe permitir:

- Consultar catálogo.
- Consultar categorías.
- Consultar elementos.
- Consultar detalles.
- Consultar información de contacto.

No se deben exponer datos internos del workspace, información de suscripción ni datos privados.

---

# 17. Modelo de datos consolidado

## 17.1. Entidades principales

| Entidad | Responsabilidad |
|---|---|
| User | Usuarios |
| Role | Roles |
| Permission | Permisos |
| UserRole | Asignación de roles |
| Workspace | Espacios de trabajo |
| WorkspaceMember | Miembros |
| Plan | Planes comerciales |
| PlanVersion | Historial de condiciones comerciales |
| Subscription | Suscripciones |
| SubscriptionHistory | Cambios de suscripción |
| Payment | Pagos |
| PaymentEvent | Eventos de pago |
| Catalog | Catálogos |
| CatalogType | Tipos de catálogo |
| CatalogTemplate | Plantillas |
| Category | Categorías |
| CatalogItem | Elementos |
| MetadataProvider | Proveedores API |
| CatalogTypeProvider | Compatibilidad |
| PlanProvider | Disponibilidad por plan |
| MetadataUsage | Consumo de APIs |
| MetadataImport | Historial de importaciones |
| Media | Archivos |
| SocialLink | Redes sociales |
| AnalyticsEvent | Estadísticas |
| AuditLog | Auditoría |

## 17.2. Relaciones principales

```text
User
 └── WorkspaceMember
       └── Workspace
             │
             ├── Subscription
             │      ├── Plan
             │      ├── PlanVersion
             │      └── Payment
             │
             ├── Catalog
             │      ├── CatalogType
             │      ├── CatalogTemplate
             │      ├── Category
             │      ├── CatalogItem
             │      └── AnalyticsEvent
             │
             ├── MetadataUsage
             ├── SocialLink
             └── Media

Plan
 └── PlanProvider
       └── MetadataProvider

CatalogType
 └── CatalogTypeProvider
       └── MetadataProvider
```

Todas las entidades que contienen información de clientes deben tener relaciones y restricciones que garanticen el aislamiento correspondiente.

---

# 18. Endpoints REST necesarios

Prefijo general:

`/api/v1`

## Autenticación

```http
POST /auth/register
POST /auth/login
POST /auth/logout
POST /auth/refresh
POST /auth/forgot-password
POST /auth/reset-password
GET  /auth/me
```

## Workspaces

```http
GET    /workspaces
GET    /workspaces/:id
POST   /workspaces
PATCH  /workspaces/:id
GET    /workspaces/:id/members
POST   /workspaces/:id/members
DELETE /workspaces/:id/members/:memberId
```

## Planes

```http
GET    /plans
GET    /plans/:id

POST   /admin/plans
PATCH  /admin/plans/:id
POST   /admin/plans/:id/activate
POST   /admin/plans/:id/deactivate
```

## Suscripciones

```http
GET  /subscriptions/current
GET  /subscriptions/history
POST /subscriptions/checkout
POST /subscriptions/change-plan
POST /subscriptions/cancel
POST /subscriptions/reactivate
GET  /subscriptions/usage
GET  /subscriptions/entitlements
```

## Pagos

```http
GET  /payments
GET  /payments/:id
POST /payments/webhooks/:provider
```

## Catálogos

```http
GET    /catalogs
GET    /catalogs/:id
POST   /catalogs
PATCH  /catalogs/:id
DELETE /catalogs/:id

POST /catalogs/:id/publish
POST /catalogs/:id/unpublish
POST /catalogs/:id/duplicate
```

## Tipos de catálogo

```http
GET    /catalog-types
GET    /catalog-types/:id
POST   /admin/catalog-types
PATCH  /admin/catalog-types/:id
```

## Elementos

```http
GET    /catalogs/:catalogId/items
POST   /catalogs/:catalogId/items
GET    /items/:id
PATCH  /items/:id
DELETE /items/:id
```

## Proveedores de metadatos

```http
GET    /metadata/providers
GET    /metadata/providers/:id
GET    /metadata/providers/:id/search

POST   /metadata/import
POST   /metadata/refresh/:itemId

POST   /admin/metadata/providers
PATCH  /admin/metadata/providers/:id
POST   /admin/metadata/providers/:id/test
```

## Administración de compatibilidad

```http
GET  /admin/metadata/catalog-types
POST /admin/metadata/catalog-types
GET  /admin/metadata/plans
POST /admin/metadata/plans
```

## Categorías

```http
GET    /catalogs/:catalogId/categories
POST   /catalogs/:catalogId/categories
PATCH  /categories/:id
DELETE /categories/:id
```

## Archivos

```http
POST   /media/upload
GET    /media
DELETE /media/:id
```

## Redes sociales

```http
GET    /workspaces/:workspaceId/social-links
POST   /workspaces/:workspaceId/social-links
PATCH  /social-links/:id
DELETE /social-links/:id
```

## Catálogos públicos

```http
GET /public/catalogs/:slug
GET /public/catalogs/:slug/categories
GET /public/catalogs/:slug/items
GET /public/catalogs/:slug/items/:itemSlug
GET /public/catalogs/:slug/contact
```

---

# 19. Seguridad y aislamiento

Requisitos obligatorios:

- Autenticación mediante tokens seguros.
- Autorización por roles y permisos.
- Validación de workspace.
- Protección contra IDOR.
- Protección de endpoints administrativos.
- Rate limiting.
- Validación de archivos.
- CORS.
- Cifrado de credenciales de APIs.
- Protección de webhooks.
- Registro de operaciones.
- Validación de datos.
- Separación de información pública y privada.

Se recomienda evaluar Row Level Security de PostgreSQL como segunda capa de protección.

Los límites comerciales deben comprobarse en el backend.

El frontend nunca debe poder incrementar por sí mismo el límite de catálogos, almacenamiento o elementos.

---

# 20. Procesamiento asíncrono

Utilizar BullMQ + Redis en NestJS o Celery + Redis en FastAPI.

Operaciones recomendadas:

- Consultas externas de larga duración.
- Importaciones de elementos.
- Descarga de imágenes.
- Actualización de metadatos.
- Generación de miniaturas.
- Envío de correos.
- Actualización de estadísticas.
- Procesamiento de eventos comerciales.

Se debe implementar reintento controlado y registro de errores.

---

# 21. Variables de entorno

```env
NODE_ENV=development
PORT=4000

DATABASE_URL=

JWT_SECRET=
JWT_REFRESH_SECRET=

REDIS_HOST=localhost
REDIS_PORT=6379

S3_ENDPOINT=
S3_ACCESS_KEY=
S3_SECRET_KEY=
S3_BUCKET=

PAYMENT_PROVIDER=
PAYMENT_SECRET_KEY=
PAYMENT_WEBHOOK_SECRET=

FRONTEND_URL=
PUBLIC_CATALOG_URL=

ENCRYPTION_KEY=
```

Las credenciales de proveedores externos deben gestionarse mediante un sistema seguro de secretos y no mediante datos proporcionados por los clientes.

---

# 22. Pruebas obligatorias

## Pruebas de autenticación

- Registro.
- Inicio de sesión.
- Recuperación de contraseña.
- Validación de roles.

## Pruebas multi-tenant

- Cliente A no puede consultar datos de B.
- Cliente A no puede modificar catálogos de B.
- Un editor no puede realizar operaciones administrativas.
- El administrador global puede consultar todos los workspaces.

## Pruebas comerciales

- Crear suscripción.
- Activar mediante webhook.
- Renovar.
- Cancelar.
- Cambiar de plan.
- Procesar un pago fallido.
- Controlar expiración.
- Controlar downgrade.

## Pruebas de límites

- No superar cantidad de catálogos.
- No superar cantidad de elementos.
- No superar almacenamiento.
- No utilizar proveedores no habilitados.
- No superar límites de consumo de APIs.
- Evitar superar límites mediante solicitudes simultáneas.

## Pruebas de metadatos

- Consultar proveedor.
- Buscar elementos.
- Normalizar respuestas.
- Gestionar errores externos.
- Importar.
- Evitar duplicados.
- Conservar metadatos originales.

---

# 23. Fases de desarrollo

## Fase 1 — Infraestructura y autenticación

- Configuración backend.
- PostgreSQL.
- ORM.
- Docker.
- Usuarios.
- Roles.
- Workspaces.
- Autorización multi-tenant.

## Fase 2 — Sistema comercial

- Gestión de planes.
- Configuración de límites.
- Suscripciones.
- Integración de pagos.
- Webhooks.
- Entitlements.
- Historial de contratación.

## Fase 3 — Motor de catálogos

- Tipos de catálogo.
- Catálogos.
- Categorías.
- Elementos.
- Formularios dinámicos.
- Plantillas.

## Fase 4 — Integraciones de metadatos

- Administración de proveedores.
- Adapters.
- Normalización.
- Compatibilidad por tipo de catálogo.
- Disponibilidad por plan.
- Límites de consumo.
- Importación.

## Fase 5 — Archivos y publicación

- MinIO.
- Biblioteca multimedia.
- Redes sociales.
- Catálogos públicos.
- URLs.
- Publicación.

## Fase 6 — Backoffice

- Dashboard.
- Gestión global de usuarios.
- Gestión de clientes.
- Gestión de planes.
- Gestión de suscripciones.
- Gestión de proveedores.
- Estadísticas.

## Fase 7 — Optimización y producción

- Logs.
- Auditoría.
- Caché.
- Colas.
- Seguridad.
- Pruebas.
- Despliegue.

---

# 24. Entregables del desarrollador

El programador debe entregar:

1. Código fuente del backend.
2. Arquitectura modular.
3. Base de datos y migraciones.
4. Documentación del modelo de datos.
5. Autenticación y autorización.
6. Sistema multi-tenant.
7. CRUD de planes.
8. Sistema de suscripciones.
9. Integración de pagos.
10. Motor de entitlements.
11. Gestión de catálogos.
12. Gestión de tipos de catálogo.
13. Gestión de categorías.
14. Sistema de elementos manuales.
15. Sistema de elementos mediante APIs.
16. Administrador de proveedores.
17. Sistema de compatibilidad de proveedores por tipo y plan.
18. Sistema de archivos.
19. Catálogos públicos.
20. Gestión de redes sociales.
21. Documentación Swagger.
22. Pruebas.
23. Docker Compose.
24. `.env.example`.
25. README de instalación y despliegue.

---

# 25. Criterios de aceptación funcional

El backend debe demostrar el siguiente escenario completo:

1. Un administrador crea tres planes diferentes.
2. Configura los límites de cada plan.
3. Registra proveedores de metadatos.
4. Configura qué tipos de catálogo admiten esos proveedores.
5. Configura qué planes pueden utilizar cada proveedor.
6. Un cliente se registra.
7. El sistema crea su workspace.
8. El cliente contrata un plan.
9. El backend recibe y valida el pago.
10. Se activa la suscripción.
11. El cliente consulta sus derechos y límites.
12. Crea un catálogo.
13. Crea categorías.
14. Agrega elementos manualmente.
15. Busca elementos mediante proveedores disponibles.
16. Importa los resultados seleccionados.
17. Personaliza sus elementos.
18. Publica el catálogo.
19. Los visitantes consultan el catálogo.
20. Los visitantes contactan con el negocio.
21. El cliente alcanza el límite de catálogos.
22. El backend impide crear nuevos catálogos.
23. El cliente cambia a un plan superior.
24. El backend actualiza sus derechos.
25. El cliente puede crear catálogos adicionales.

También debe demostrarse que ningún cliente puede acceder a la información privada de otro workspace.

---

# 26. Consideraciones finales

El backend debe construirse alrededor de cuatro motores independientes:

**1. Motor comercial:** controla planes, suscripciones, pagos y derechos de uso.

**2. Motor de catálogos:** gestiona tipos, plantillas, categorías, elementos y publicación.

**3. Motor de metadatos:** administra proveedores, integraciones, normalización e importaciones.

**4. Motor multi-tenant:** garantiza aislamiento, pertenencia y permisos.

La relación entre estos motores debe estar bien definida para permitir incorporar nuevas funcionalidades sin modificar toda la aplicación.

El proyecto debe comenzar con un backend modular, no con microservicios innecesarios.

El objetivo es que Vitalogo pueda evolucionar desde un MVP con pocos clientes hasta una plataforma con cientos o miles de negocios, múltiples tipos de catálogos y diferentes proveedores externos.

**Prioridad principal: flexibilidad, seguridad, control comercial y escalabilidad.**