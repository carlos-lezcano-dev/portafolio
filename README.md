# Portafolio de Carlos Lezcano

Landing page personal para presentar experiencia, proyectos y datos de contacto. Está construida con **Astro 7** y **Tailwind CSS 4**, con tema oscuro y salida estática.

## Estado actual

- Secciones: inicio, proyectos, experiencia y contacto.
- Navegación responsive con menú en móvil.
- Contenido editable centralizado en `src/data/portfolio.ts`.
- Componentes separados en `layout/`, `sections/` y `ui/`.
- Proyectos mostrados: **Musify**, **Box** y **Box Core**.
- Capturas reales de Musify y Box en sus tarjetas.
- LinkedIn, GitHub, email y WhatsApp configurados.
- Metadatos Open Graph / Twitter y canonical listos para Vercel.
- Build de producción verificado con `npm run build`.

## Estructura

```text
/
├── public/
│   ├── favicon.svg
│   ├── profile.jpg
│   ├── musify-preview.png
│   └── box-preview.png
├── src/
│   ├── components/
│   │   ├── layout/     Header y Footer
│   │   ├── sections/   Hero, Projects, Experience y Contact
│   │   └── ui/         ProjectCard, ProjectVisual, SocialLinks, etc.
│   ├── data/
│   │   └── portfolio.ts
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── vercel.json
└── package.json
```

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor local en http://localhost:4321
npm run build     # generar dist/
npm run preview   # previsualizar dist/
```

En este proyecto el servidor de desarrollo se gestiona en segundo plano:

```bash
npx astro dev --background
npx astro dev status
npx astro dev logs
npx astro dev stop
```

> En Windows PowerShell puede fallar `npm run ...` por la política de scripts. Usá `cmd /c "npm run build"` o `npm.cmd run build`.

## Editar el contenido

Todo el texto visible vive en `src/data/portfolio.ts`:

- `site`: marca, navegación y redes sociales.
- `profile`: nombre, título, ubicación, resumen, foto y disponibilidad.
- `projects`: tarjetas de proyectos, enlaces, tags y métricas.
- `experience`: historial laboral.
- `contact`: correo y textos de la sección final.

Los colores y tipografías se definen en `src/styles/global.css` mediante `@theme`.

## Proyectos

| Proyecto | Descripción | Enlace |
| --- | --- | --- |
| Musify | Reproductor de audio en React Native con Supabase DB y Storage. | `carlos-lezcano-dev/musify` · [Preview](https://musifypy.vercel.app) |
| Box | Frontend del panel administrativo de Crossfit en Next.js. | `code-loop-py/box` · [Preview](https://box.carlos-lezcano-dev.workers.dev) |
| Box Core | Backend del panel en NestJS / Node.js. | `code-loop-py/box-core` |

Las funcionalidades del panel son registro de usuarios, turnos, reservas, pagos de membresías y planes.

## Foto de perfil

La foto ya está en `public/profile.jpg` y el Hero la usa mediante `profile.photo`.

1. Para cambiarla, reemplazá el archivo `public/profile.jpg`.
2. Si preferís otro nombre o formato, ajustá `photo` en `src/data/portfolio.ts`.

Las iniciales `CL` quedan como fallback automático si la imagen no está disponible.

## Deploy en Vercel

El sitio es estático y `vercel.json` ya define:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

Pasos:

1. Importar el repositorio en Vercel.
2. Vercel detecta Astro automáticamente; no hace falta configurar nada más.
3. Si usás un dominio propio, agregá la variable de entorno `SITE_URL` con la URL final, por ejemplo `https://carloslezcano.dev`.
4. Si no definís `SITE_URL`, se usa automáticamente `VERCEL_URL` y el canonical apunta a la URL `*.vercel.app` de cada deploy.
5. Ejecutar `npm run build` antes de publicar si querés verificar localmente.

`astro.config.mjs` toma la URL en este orden: `SITE_URL` → `PUBLIC_SITE_URL` → `VERCEL_URL`. Esa URL alimenta el `link rel="canonical"` y `og:url`.

## Pendientes

- Confirmar el dominio final en Vercel si querés canonical con dominio propio.
- Confirmar que `code-loop-py/box-core` esté público: el enlace `Code` ya está agregado, pero la API de GitHub todavía devuelve 404.
- Decidir si se conserva la carpeta `references/` con las capturas usadas como fuente de contenido.
