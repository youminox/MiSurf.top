# MiSurf.top

Guía especializada en español sobre surf para principiantes y deportistas experimentados de España y Latinoamérica. Incluye una portada interactiva inspirada en **Ravel Scroll Film** adaptada al universo del surf (escenario fijado `700svh` a `60fps` con curva cúbica monótona de Hermite, paleta de cielo de 361 frames sin recorte en móvil, riel rotatorio de boya/parafina y cordón continuo rojo del *leash* SVG auto-dibujable), una **Calculadora Orientativa de Volumen (Litros) y Tamaño de Tabla de Surf** (`/calculadora-volumen-tabla/` y `#calculadora`) y **300 artículos SEO verificados** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa estricta `server-only`).
- **Calculadora de Volumen y Tabla (`/calculadora-volumen-tabla/` y Home `#calculadora`):** calcula el rango óptimo de litros (`L`) y *Guild Factor* a partir de peso (`kg`/`lb`), estatura (`cm`/`ft-in`), condición física/edad, 5 niveles reales de experiencia y 3 condiciones habituales de olas, devolviendo shape ideal (*Softboard*, *Mini Malibu*, *Mid-Length*, *Fish*, *Shortboard*), longitud, longitud de invento (*leash*), configuración de quillas y grosor de neopreno según temperatura del agua.
- **300 Artículos Únicos (`0%` Canibalización · 8 Silos):**
  - **160 artículos transaccionales** (`17 top-ranking`, `75 single-product`, `32 product-type`, `15 brand`, `21 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas técnicas reales, pros/contras y tarjetas Amazon (`rel="nofollow sponsored"`).
  - **140 artículos informativos** basados en tendencias de búsqueda en español (cálculo de litros, shapes, técnica de take-off, pato/turtle roll, lectura de Windguru, corrientes de resaca, mantenimiento/reparación EPS vs PU y destinos de surf de España y Latinoamérica) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** exactamente **20 fotografías editoriales realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0 USD`):** **60 artículos activos el Día 1 (20%)** + **240 artículos en bóveda (80%)** liberándose automáticamente a **2 artículos diarios (`60/mes = 20%` mensual)** durante 120 días consecutivos en orden Round-Robin entre los 8 clusters (`1 transaccional + 1 informativo` de clusters distintos cada día).
- **Chat IA en Español (`gpt-4o-mini`):** conectado a Supabase (`misurf-chat`) y gestionable desde `charlielingan.com/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página oficial del propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario ISR de `data/seo-plan.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon y 0 clichés en los 300 artículos
- `node scripts/audit-site.mjs` — Auditoría técnica completa (300 artículos, 20 WebP `< 100 KB`, Amazon, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope duro de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
