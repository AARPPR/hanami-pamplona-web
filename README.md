# Hanami Pamplona — Web oficial

Web del restaurante japonés **Hanami Pamplona** (C. de Olite 5, 31002 Pamplona).

Stack: **Astro 5 · Tailwind CSS v4 · React 19 · GSAP 3 · Lenis · Framer Motion · Sanity CMS · Vercel**

---

## Desarrollo local

```bash
npm install
npm run dev        # dev server en localhost:4321
```

Visita `http://localhost:4321/es` (la raíz redirige a `/es`).

## Build y preview

```bash
npm run build      # genera /dist
npm run preview    # sirve el build localmente
```

## Type-check

```bash
npm run astro -- check
```

## Estructura de carpetas

```
src/
├── components/       # Header, Footer, islas React (SakuraCanvas, SignatureDishes…)
├── i18n/             # Traducciones es · en · eu · ja + utilidades
├── layouts/          # Base.astro (HTML shell, JSON-LD, hreflang)
├── pages/
│   ├── index.astro   # Redirect → /es
│   └── [lang]/       # Rutas para es / en / eu / ja
│       ├── index.astro
│       ├── carta.astro
│       ├── experiencia.astro
│       ├── chef.astro
│       ├── reservar.astro
│       ├── eventos.astro
│       ├── diario.astro
│       ├── contacto.astro
│       └── legal/
│           ├── privacidad.astro
│           ├── cookies.astro
│           ├── aviso-legal.astro
│           └── accesibilidad.astro
└── styles/
    └── global.css    # @theme con design tokens
```

## Idiomas

| Prefijo | Idioma  |
|---------|---------|
| `/es`   | Español |
| `/en`   | English |
| `/eu`   | Euskara |
| `/ja`   | 日本語   |

Las traducciones están en `src/i18n/{es,en,eu,ja}.json`.

## CMS (Sanity)

> Próximamente. Se integrará Sanity Studio con `@sanity/document-internationalization`.

## Deploy en Vercel

El proyecto usa `@astrojs/vercel` con output `static`. Para conectar:

1. Importa el repositorio en [vercel.com](https://vercel.com).
2. El framework se detecta automáticamente como Astro.
3. Build command: `npm run build` · Output dir: `dist`.

## CI / Lighthouse

GitHub Actions ejecuta lint, build y Lighthouse CI en cada push.  
Umbrales mínimos: **Performance / Accessibility / Best Practices / SEO ≥ 90** (objetivo final ≥ 95 en sprint 4).
