# El Emporio del Terciado - Sitio Astro + Sanity CMS

## 🚀 Inicio Rápido

```bash
npm install --legacy-peer-deps
npm run dev
```

Sitio: http://localhost:3000  
Sanity: http://localhost:3000/admin (después de configurar)

## 📋 Configuración

### 1. Variables de Entorno
```bash
cp .env.example .env.local
```

Agregar credenciales de Sanity en `.env.local`

### 2. Sanity CMS
```bash
npm run sanity
```

Ver [SANITY_SETUP.md](./SANITY_SETUP.md)

## 📁 Estructura

```
src/
├── pages/          # Rutas (home, productos, servicios, contacto)
├── components/     # Header, Footer
├── layouts/        # MainLayout con SEO
├── lib/           # Integración Sanity
└── utils/         # SEO helpers
schemas/           # Sanity schemas (Product, Category, Service, Branch)
public/            # Archivos estáticos + SEO (llms.txt, ai-catalog.json, sitemap.xml)
```

## 🎯 Características

✅ **Astro 5** - Static site generator  
✅ **TailwindCSS** - Styling  
✅ **Sanity CMS** - Content management  
✅ **SEO Completo** - Google + AI searchers (ChatGPT, Claude, Perplexity)  
✅ **Responsive** - Mobile-first design  
✅ **Accesibilidad** - WCAG AA compliant  
✅ **Schema.org** - JSON-LD structured data  

## 🔍 SEO para IA

- `public/llms.txt` - Info para LLM crawlers
- `public/ai-catalog.json` - Catálogo estructurado
- `public/sitemap.xml` - URLs para buscadores
- `public/robots.txt` - Indexación

## 📦 Build & Deploy

### Build
```bash
npm run build
```

Output: `dist/`

### Deploy a Vercel
```bash
vercel --prod
```

Environment variables en Vercel:
- `PUBLIC_SANITY_PROJECT_ID`
- `PUBLIC_SANITY_DATASET`

## 🛠️ Scripts

| Script | Función |
|--------|---------|
| `npm run dev` | Dev server + hot reload |
| `npm run build` | Build estático |
| `npm run preview` | Preview del build |
| `npm run sanity` | Sanity studio |
| `npm run sanity:build` | Build Sanity para producción |

## 📞 Contacto

**Email**: emporio@emporiodelterciado.com.ar  
**Teléfono**: (0221) 482-1100  
**Ubicación**: La Plata, Buenos Aires, Argentina

---

**Última actualización**: 27/11/2026
