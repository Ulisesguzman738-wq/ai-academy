# AI Academy

Plataforma EdTech para aprendizaje practico de Inteligencia Artificial con React, Vite, Tailwind CSS, Recharts y Lucide React.

## Ejecutar localmente

```bash
npm install
npm run dev
```

La app abre en `http://localhost:5173`.

## Crear version de produccion

```bash
npm run build
```

Esto genera la carpeta `dist/`, que es lo que se publica en la web.

## Despliegue gratis recomendado

### Opcion 1: Vercel

1. Sube este proyecto a GitHub.
2. Entra a [Vercel](https://vercel.com).
3. Importa el repositorio.
4. Framework: `Vite`.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Deploy.

### Opcion 2: Netlify

1. Sube este proyecto a GitHub.
2. Entra a [Netlify](https://www.netlify.com).
3. Importa el repositorio.
4. Build command: `npm run build`.
5. Publish directory: `dist`.
6. Deploy.

### Opcion 3: Cloudflare Pages

1. Sube este proyecto a GitHub.
2. Entra a [Cloudflare Pages](https://pages.cloudflare.com).
3. Importa el repositorio.
4. Framework preset: `Vite`.
5. Build command: `npm run build`.
6. Build output directory: `dist`.

## Roadmap gratis paso a paso

1. Publicar el frontend gratis con GitHub + Vercel, Netlify o Cloudflare Pages.
2. Agregar autenticacion gratis con Supabase Auth.
3. Guardar usuarios, cursos, lecciones y progreso en Supabase Postgres.
4. Usar YouTube no listado para videos al inicio.
5. Generar certificados en el navegador o con funciones gratuitas cuando haya backend.
6. Agregar analitica gratuita con PostHog Cloud o Google Analytics.
7. Convertir los laboratorios simulados en laboratorios reales usando funciones serverless o un backend Python cuando el producto lo justifique.

## Estructura principal

```text
src/
  components/
    layout/
    ui/
  data/
  features/
    dashboard/
    lab/
    landing/
  lib/
```
