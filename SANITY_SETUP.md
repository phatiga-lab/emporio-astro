# Configuración de Sanity CMS - El Emporio del Terciado

## Pasos para activar Sanity CMS

### 1. Crear proyecto en Sanity

```bash
npm install -D sanity @sanity/cli
npx sanity init
```

### 2. Actualizar sanity.config.ts

Reemplazar `YOUR_SANITY_PROJECT_ID` con tu Project ID de Sanity:

```typescript
projectId: 'TU_PROJECT_ID_AQUI',
dataset: 'production',
```

### 3. Instalar dependencias adicionales

```bash
npm install @sanity/vision
npm install sanity/desk
```

### 4. Generar tipos TypeScript

```bash
npm run sanity -- typegen generate
```

### 5. Levantar Sanity Studio

```bash
npm run dev
# Luego acceder a http://localhost:3000/admin
```

## Esquemas Disponibles

### Product (Producto)
- **title**: Nombre del producto
- **slug**: URL-friendly identifier
- **category**: Referencia a categoría
- **description**: Descripción corta
- **fullDescription**: Contenido enriquecido
- **image**: Imagen principal
- **specifications**: Array de especificaciones
- **price**: Precio de referencia
- **inStock**: Estado de disponibilidad
- **featured**: Marcar como destacado

### Category (Categoría)
- **title**: Nombre de categoría
- **slug**: URL-friendly identifier
- **description**: Descripción
- **icon**: Emoji o icono
- **image**: Imagen de categoría

### Service (Servicio)
- **title**: Nombre del servicio
- **slug**: URL-friendly identifier
- **description**: Descripción corta
- **fullDescription**: Contenido enriquecido
- **icon**: Emoji del servicio
- **image**: Imagen principal
- **features**: Array de características
- **availability**: Horario o disponibilidad

### Branch (Sucursal)
- **title**: Nombre de sucursal
- **address**: Dirección completa
- **city**: Ciudad
- **phone**: Teléfono
- **email**: Email
- **weekdayHours**: Horarios semana
- **saturdayHours**: Horarios sábado
- **coordinates**: GPS location
- **featured**: Marcar como destacada

## Integración con Astro

### Importar datos de Sanity en componentes Astro

```typescript
import sanityClient from '@sanity/client'

const client = sanityClient({
  projectId: 'TU_PROJECT_ID',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

export async function getProducts() {
  return await client.fetch(`*[_type == "product"] {
    _id,
    title,
    slug,
    description,
    image,
    price,
    inStock
  }`)
}
```

## URLs de Administración

Una vez configurado, acceder a:
- **Studio**: http://localhost:3000/admin
- **API**: https://api.sanity.io/v2024-01-01/data/query/YOUR_PROJECT_ID

## Notas

- Los esquemas incluyen validación básica
- Se puede extender con campos personalizados según necesidades
- Las imágenes se optimizan automáticamente con Sanity
- Se recomienda usar preview para ver cambios antes de publicar
