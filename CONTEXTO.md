# agmas.com.ar — Contexto de trabajo

Estado al 10/12/2026. Rama **`fix/seo-a11y-ga4`** (5 commits sobre `main`).
Escrito para retomar el trabajo en otro agente o IDE sin volver a diagnosticar.

---

## 1. El proyecto

| | |
|---|---|
| Repo | `github.com/cbarreracba/agingenieros` · local `C:\laragon\www\agingenieros` |
| Stack | Vite 5 + React 18 + TypeScript, **sin react-router** |
| Ruteo | Manual, a mano, en `App.tsx`: `window.history.pushState` + estado `currentView` |
| Estilos | **Tailwind por CDN** (`cdn.tailwindcss.com`), config inline en `index.html` |
| Datos | Firebase (Firestore + Storage, proyecto `deductive-case-261720`) |
| Backend | PHP en `public/`: `send_mail.php`, `api.php`, `upload.php`, `admin.php` |
| Deploy | Hosting con PHP. `.htaccess` sirve todo desde `dist/` |
| Build | `npm run build` → `dist/`. `public/` se copia a `dist/` |
| Analytics | GA4 `G-NZF9EQG3LH` · propiedad 569058254 · cuenta 419988756 |

Rutas reales (las define el `switch` de `syncStateFromUrl` en `App.tsx`):
`/` · `/nosotros` · `/capacidades` · `/metodo` · `/socios` · `/proyectos` ·
`/proyectos/:slug` · `/gerenciamiento` · `/desarrollos` · `/construccion` ·
`/brochure` · `/admin` · `/cv/ariel` · `/cv/gabriel`

> **Ojo:** no hay react-router. `useLocation`, `<Link>` y `useNavigate` **no
> funcionan**. Para la ruta actual se usa `window.location.pathname`.

---

## 2. Qué ya está hecho en esta rama

### SEO (commit `d9adf13`)
- `components/SEO.tsx` reescrito: **canonical por ruta**. Antes todas las rutas
  canonicalizaban a la home y por eso ninguna landing se indexaba.
- `App.tsx`: un mapa único `SEO_BY_VIEW` con title, description, canonical y
  noindex por vista. Se eliminó el `useEffect` que pisaba `document.title`.
- Se quitaron los `<SEO>` duplicados de **11 componentes y páginas**.
- `index.html`: fuera el canonical fijo, las meta `og:*` que apuntaban a
  **agplus.com.ar** y **agingenieros.com.ar**, y la meta keywords.
- **404 real**: las URLs desconocidas ya no renderizan la home.
- `public/robots.txt` y `public/sitemap.xml` propios del stack.
- `components/JsonLd.tsx`: `ProfessionalService` + `Service` por área.

### Accesibilidad (commits `d9adf13`, `75e01ee`, `63cc933`)
- `aria-hidden` en **59 íconos** Material que se leían e indexaban como texto.
- `prefers-reduced-motion`: bloque en el CSS de `index.html` + Lenis no se
  inicializa si está activo.
- `text-gray-500` → `text-gray-400` (3,71:1 → 7,07:1), 14 lugares.
- Texto chico: 65 ocurrencias de 8/9/10px y 0.6rem → **12px**. Cero textos
  por debajo de 12px.
- Targets táctiles: nav 32→40px, footer 28→40px, CTA del header 54px con 14px.
- Formulario: `required`, `autoComplete`, `aria-invalid`, `aria-describedby`,
  `role="alert"`, toast con `role="status" aria-live`, aviso Ley 25.326.
- Un solo `h1` en la home (`Capabilities` usa h2 cuando es sección).

### Sistema de botones (commits `3e6e686`, `91e2f70`)
Definido **una sola vez** en el `<style>` de `index.html`:

| Clase | Alto | Caja |
|---|---|---|
| `.btn-primary` | 56px | Fondo acento #C5B358, texto #071828 |
| `.btn-secondary` | 56px | Borde 1px blanco 32% |
| `.btn-tertiary` | 48px | Fondo blanco 5% + borde 12% |
| `.btn-text` | 40px | Solo texto, color acento |
| `.btn-nav` | 48px | Borde acento, para el CTA de la nav |
| `.btn-sm` `.btn-block` | — | Modificadores de escala y ancho |

Un radio (4px), un borde (1px), una tipografía (14/700/mayúsculas/0.18em;
12px en las chicas). **Regla: ningún botón nuevo lleva clases de Tailwind de
caja o tipografía propias. Se usa el sistema o se agrega una variante.**

### Medición
- GA4 en el `<head>` de `index.html`.
- `utils/analytics.ts` con `track()`. El evento `generate_lead` dispara al
  enviar el formulario con éxito.
- Las vistas de página las cubre la **medición mejorada** del flujo (detecta
  los cambios de historial del router manual). No hace falta hook de pageview.

---

## 3. Pendiente, en orden

### 3.1 Bloqueantes antes de publicar
1. **Falta `public/assets/og/agmas-og.jpg`** (1200×630). El `og:image` lo
   apunta y no existe: sin eso los previews al compartir quedan vacíos.
2. Si en el hosting hay un **robots.txt viejo en la raíz**, borrarlo. El nuevo
   sale de `dist/`.
3. Dar de alta el sitio en **Google Search Console**, enviar el sitemap y
   vincularlo a la propiedad de GA4.
4. Cuando llegue el primer `generate_lead` (24-48h después de publicar),
   marcarlo como evento clave en GA4. Hoy GA4 creó `qualify_lead` y
   `close_convert_lead` por el objetivo elegido.

### 3.2 Encabezados — diagnóstico hecho, sin corregir
Medido en el build local.

**Home:**
- **Salto h2 → h4**: después de `h2 "Quiénes Somos"` vienen cuatro `h4`
  (Obras, Ingeniería, Auditoría, Gestión económica). Falta el h3.
- **Salto h2 → h5**: en Contacto, después de `h2 "Hablemos de su Proyecto"`
  vienen tres `h5` (los dos ingenieros y Canal Directo).
- `h4 "¡Mensaje Enviado!"` — el toast de éxito está en el outline del
  documento. No debería ser un encabezado.
- **`h3` se usa con cinco tamaños**: 30, 24, 20, 18 y 12px. El mismo nivel
  semántico con cinco escalas distintas.
- `h3 "Formulario de Relevamiento Técnico"` a 12px: más chico que el body.

**`/desarrollos` (y mismo patrón en las otras dos landings):**
- **Jerarquía invertida**: `h3` de 12px (el kicker "Equipo disponible")
  encima de `h4` de 30px (el título real "Posventa y Garantía"). El eyebrow
  tiene nivel MAYOR que el título que introduce.
- Dos `h2` por sección: `h2 "// El Método"` a 14px y `h2 "Proceso de
  desarrollo"` a 60px. El primero es un eyebrow, no un encabezado.

**Criterio para corregir:** los eyebrows y kickers no son encabezados. Van en
`<p>` o `<span>`. El encabezado es el título grande, y el nivel sigue el
anidamiento real: sección = h2, ítem dentro de la sección = h3.

### 3.3 Números decorativos de fondo — diagnóstico hecho, sin corregir
`pages/Desarrollos.tsx:200`, y el mismo patrón en `components/BusinessAreas.tsx`
(3 veces) y `components/Method.tsx:183`.

- Color `text-white/[0.02]` = blanco al **2%** → contraste ~**1,03:1**. No se
  lee: parece un error de render, no un elemento de diseño.
- 96px de ancho real (~120px) dentro de un contenedor de 80px: **se sale por
  los dos lados** y el ícono le tapa el primer dígito. Por eso solo se ve un
  pedazo del "7" de "07".
- La clase `-z-0` no existe en Tailwind (sería `-z-10`): el z-index computado
  es 0, así que no queda detrás por z-index sino por orden del DOM.

**Dos salidas:** subirlo a 6-8% y correrlo para que no lo tape el ícono (que
sea un elemento deliberado), o sacarlo. Hoy está en la peor posición: demasiado
tenue para ser diseño, demasiado presente para ser nada.

### 3.4 Performance
- **Sacar Tailwind del CDN.** `cdn.tailwindcss.com` compila el CSS en el
  navegador en runtime: bloquea el render, genera FOUC y castiga LCP y CLS.
  Es la corrección de mayor retorno. `npm i -D tailwindcss postcss
  autoprefixer`, mover la config y el `<style>` inline de `index.html` a
  `tailwind.config.js` + `src/index.css`, importarlo en `index.tsx`.
- Imágenes: fondos a `w1920` sin `srcset`; "Palacio de la Libertad" va
  embebida en base64; falta `fetchpriority="high"` en el hero.
- `index.html` tiene un **importmap de AI Studio** que apunta a React 19 y
  Vite por `esm.sh`, mientras el proyecto usa React 18 bundleado. Es peso
  muerto, conviene borrarlo.
- El bundle pesa 1,5 MB (414 KB gzip) en un solo chunk.

### 3.5 Diseño — propuesto, no aplicado
Hay un lienzo con la propuesta visual (hero con foto real, franja de prueba
y el sistema de botones): https://claude.ai/artifact/LrjztBbH9u5T4q83XHZd5C

1. **El hero no muestra ninguna obra.** Abre con un degradado vacío; la
   primera foto aparece en el tercer scroll. Es el cambio de mayor impacto.
2. **La home mide 9.323px** con el mismo CTA cinco veces.
3. Las 4 tarjetas de Quiénes Somos no son clickeables ni describen nada:
   reemplazarlas por prueba numérica (+30 años, 110.000 m² CCK, 28 contratos
   simultáneos). **Esas cifras salen de los textos del propio sitio: hay que
   validarlas con AG+ antes de ponerlas en la home.**
4. **Sacar el preloader** ("CARGANDO BASE DE DATOS DE INGENIERÍA…").
5. Copy vacío en la grilla de servicios ("Solución eficiente de necesidades"),
   y "Trayectoria en proyectos de gran escala" es una credencial metida entre
   servicios.
6. Navegación con `<button>` en vez de `<a href>`: la home expone 3 links en
   total. Google no sigue botones. Requiere rehacer el router manual.

---

## 4. Cómo verificar

```bash
npm run build          # en Windows; en Linux falta el binario de rollup
npx tsc --noEmit       # ignorar _backup_scroll_20261021/ y fslightbox
```

Laragon sirve el build en **http://agingenieros.test/**.

Comprobaciones en consola del navegador:

```js
// canonical por ruta: debe coincidir con la URL, no con la home
[...document.querySelectorAll('link[rel=canonical]')].map(l => l.href)

// una sola meta description
document.querySelectorAll('meta[name=description]').length   // 1

// ningún ícono sin aria-hidden
[...document.querySelectorAll('.material-symbols-outlined')]
  .filter(e => !e.hasAttribute('aria-hidden')).length        // 0

// ningún texto por debajo de 12px
[...document.querySelectorAll('p,span,li,div')]
  .filter(e => e.children.length === 0 && e.innerText.trim().length > 5)
  .filter(e => parseFloat(getComputedStyle(e).fontSize) < 12).length   // 0

// todos los botones en el sistema
[...document.querySelectorAll('.btn')].map(b => ({
  t: b.innerText.trim().slice(0,24),
  v: (b.className.match(/btn-\w+/g) || []).join(' '),
  alto: Math.round(b.getBoundingClientRect().height)
}))   // alturas solo 40, 48 o 56
```

---

## 5. Convenciones

- No tocar `components/Admin*.tsx`, `CVPrint.tsx` ni `Brochure.tsx`: son
  panel interno y piezas de impresión, quedaron fuera de todas las pasadas.
- `_backup_scroll_20261021/` es una copia vieja. `tsc` la lee y tira errores
  que no son del proyecto. No corregirlos.
- `node_modules` está instalado con binarios de Windows. En Linux hay que
  agregar `@rollup/rollup-linux-x64-gnu` con `--no-save`.
- Mensajes de commit en español, sin acentos en el cuerpo.
- Toda recomendación se mide en el navegador antes de afirmarla: contraste,
  tamaños, alturas. No estimar.
