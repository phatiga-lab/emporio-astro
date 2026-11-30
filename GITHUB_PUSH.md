# Crear Repo GitHub y Hacer Push

## 🔧 Pasos

### 1. Crear Repositorio en GitHub (web)

1. Ir a https://github.com/new
2. **Repository name**: `emporio-astro`
3. **Description**: "El Emporio del Terciado - Astro 5 + Sanity CMS"
4. **Visibility**: Public (para que Vercel pueda acceder)
5. **NO** inicializar con README/gitignore (ya tenemos)
6. Click "Create repository"

### 2. Copiar URL del Repositorio

La URL será algo como:
```
https://github.com/TU_USUARIO/emporio-astro.git
```

### 3. Hacer Push Local

```bash
cd D:\Emporio\web\EmporioWEB\emporio-astro

git remote add origin https://github.com/TU_USUARIO/emporio-astro.git
git branch -M main
git push -u origin main
```

**Reemplazar `TU_USUARIO` con tu usuario de GitHub**

### 4. Verificar

Ir a https://github.com/TU_USUARIO/emporio-astro

Deberías ver los 3 commits y toda la estructura del proyecto.

## ✅ Listo

Una vez que el repo esté en GitHub:
1. Ir a https://vercel.com
2. Conectar con GitHub
3. Importar `emporio-astro`
4. Deploy automático 🚀
