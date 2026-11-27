# Deploy a Vercel - El Emporio del Terciado

## 🚀 Pasos para Deploy

### 1. Crear Repositorio en GitHub

```bash
git remote add origin https://github.com/TU_USUARIO/emporio-astro.git
git branch -M main
git push -u origin main
```

### 2. Conectar a Vercel

**Opción A: CLI de Vercel**
```bash
npm i -g vercel
vercel --prod
```

**Opción B: Dashboard Vercel**
1. Ir a https://vercel.com
2. Conectar GitHub
3. Seleccionar repositorio `emporio-astro`
4. Importar proyecto

### 3. Configurar Variables de Entorno

En Vercel Dashboard → Settings → Environment Variables:

```
PUBLIC_SANITY_PROJECT_ID = [tu_project_id]
PUBLIC_SANITY_DATASET = production
```

**Dónde obtener Sanity Project ID:**
1. Ir a https://manage.sanity.io
2. Crear nuevo proyecto o usar existente
3. Copiar Project ID
4. Copiarlo a Vercel

### 4. Build & Deploy

Vercel detecta automáticamente:
- **Framework**: Astro
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install --legacy-peer-deps`

Deploy automático en cada push a `main`

## 📊 URLs Post-Deploy

- **Sitio**: https://emporio-astro.vercel.app (o dominio personalizado)
- **Sanity Studio**: Tu instancia Sanity
- **API**: https://api.sanity.io/v2024-01-01/data/query/[PROJECT_ID]

## 🔧 Configuración de Dominio Personalizado

1. En Vercel → Domains → Add Domain
2. Apunta tu dominio a Vercel:
   - `emporiodelterciado.com.ar` → Vercel nameservers
   - O CNAME: `emporio-astro.vercel.app`

3. Update DNS en tu registrador (Latincloud/Donweb)

## 📋 Checklist Pre-Deploy

- ✅ `.env.local` tiene credenciales Sanity
- ✅ `npm run build` ejecuta sin errores
- ✅ `npm run dev` funciona en localhost:3000
- ✅ GitHub repositorio creado
- ✅ Vercel cuenta conectada
- ✅ Variables de entorno agregadas

## 🔍 Testing Post-Deploy

1. Verificar sitio carga en Vercel
2. Testear responsive (mobile/tablet/desktop)
3. Verificar SEO:
   - Visitar `https://[sitio]/sitemap.xml`
   - Visitar `https://[sitio]/llms.txt`
   - Visitar `https://[sitio]/ai-catalog.json`
   - Visitar `https://[sitio]/robots.txt`
4. Verificar imágenes cargan
5. Verificar formulario de contacto

## 🐛 Troubleshooting

**Build falla en Vercel:**
- Verificar `vercel.json` incluye `--legacy-peer-deps`
- Revisar logs: Vercel → Deployments → Logs

**Variables de entorno no funcionan:**
- Redeploy después de agregar vars
- Verificar nombres exactos (case-sensitive)

**Sitio muestra error 404:**
- Revisar `astro.config.mjs`
- Verificar páginas en `src/pages/`

---

**Documento creado**: 27/11/2026
**Próximo paso**: Seguir pasos 1-4 arriba
