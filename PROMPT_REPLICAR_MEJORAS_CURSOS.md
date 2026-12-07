# Prompt: replicar mejoras de aula virtual en otros cursos FINSTRUVIAL

Documento de referencia basado en el curso **Actores Viales No Motorizados** (implementación de junio 2025).  
Úsalo copiando el bloque **Prompt para Cursor** al final, completando los datos del curso destino.

---

## Resumen de cambios implementados

| # | Mejora | Descripción breve |
|---|--------|-------------------|
| 1 | Estructura N módulos | Intro opcional fusionada en módulo 1; `clase1…claseN`; eliminar HTML huérfanos |
| 2 | Menú móvil | Hamburguesa + panel lateral (no scroll horizontal de pills) |
| 3 | Responsive móvil | Safe area, 1 columna, botones táctiles, sin overflow horizontal |
| 4 | Bloqueo 60% | No avanzar al siguiente módulo sin ≥ 60% en el anterior |
| 5 | Ruleta multicolor | Un color por categoría/módulo (paleta cíclica para N segmentos) |
| 6 | Imágenes | Placeholders + menos 404 en consola (HEAD fetch) |
| 7 | Cache bust | `?v=` en CSS/JS + `viewport-fit=cover` |

---

## Regla de escala (5, 8, 15 o N módulos)

**No hardcodear** cantidades fijas (5, 6, 8…) en la lógica. Todo debe derivar de:

```js
const MODULE_DEFS = [ /* N entradas id: 1…N */ ];
const CLASS_KEYS = MODULE_DEFS.map((m) => String(m.id));
const FINAL_CATEGORIES = MODULE_DEFS.map((m) => m.short);
```

| Concepto | Escalado |
|----------|----------|
| Archivos HTML | `clase1.html` … `claseN.html` |
| Menú | Inicio + Módulo 1…N + Evaluación |
| `ACTIVITIES` / `QUIZZES` | Claves `1…N` |
| `EXPANDED_MODULE_CARDS` | Claves = ids de módulos con contenido expandido |
| Ruleta | `wheelColorsForCategories(N)` |
| Bloqueo | Módulo `k` accesible si `k === 1` o módulo `k-1` ≥ 60% |
| Evaluación final | Desbloqueada si **todos** los N módulos ≥ 60% |
| `scaffold-image-frames` | `Array.from({ length: N }, (_, i) => \`clase${i+1}.html\`)` |
| `verify-course` | `meta.classKeys.length === N` |

---

## 1. Estructura del curso

### Opción A — Intro fusionada en módulo 1 (Actores Viales)

- `clase1` = presentación + fundamentos del módulo 1.
- Total páginas de contenido = **N módulos** (no N+1).
- Menú **sin** enlace “Introducción” aparte.
- Botón inicio: **“Comenzar módulo 1”**.

### Opción B — Intro separada

- `index.html` = presentación general.
- `clase1…claseN` = módulos temáticos puros.

### En el script `build-[curso].mjs`

```js
const MODULE_DEFS = [ /* N objetos: id, navLabel, short, title, duration, … */ ];
const CLASS_PASS_PERCENT = 60;
const CACHE_BUST = { css: "curso-css-v1", js: "curso-js-v1" };

// Al final del build: eliminar clases huérfanas
for (let i = MODULE_DEFS.length + 1; i <= 25; i++) {
  const orphan = path.join(ROOT, `clase${i}.html`);
  if (fs.existsSync(orphan)) fs.unlinkSync(orphan);
}
```

**patchCursoApp** debe escribir:

```js
const COURSE_PROGRESS_VERSION = "nombre-curso-vX"; // incrementar = reset progreso
const STORAGE_PREFIX = "curso-nombre-curso";
const CLASS_KEYS = ["1","2",…,"N"];
const CLASS_PASS_PERCENT = 60;
```

---

## 2. Menú móvil (hamburgersa + panel lateral)

### HTML — función `buildTopbar(active, moduleCount, navLabel)`

```html
<header class="topbar">
  <div class="topbar-row">
    <a class="brand" href="./index.html">…</a>
    <button type="button" class="mobile-nav-toggle" aria-expanded="false" aria-controls="course-mobile-nav">
      <span class="mobile-nav-toggle-label">Menu</span>
      <span class="mobile-nav-toggle-bars" aria-hidden="true"><span></span><span></span><span></span></span>
    </button>
  </div>
  <div class="mobile-nav-overlay" hidden></div>
  <nav class="module-nav" id="course-mobile-nav" aria-label="Navegacion del curso">
    <!-- buildNav(active, moduleCount) -->
  </nav>
</header>
```

### CSS (`curso-styles.css`)

- **Desktop (>720px):** `.topbar-row { display: contents }`, `.mobile-nav-toggle { display: none }`, menú pills normal.
- **Móvil (≤720px):**
  - Barra sticky: solo logo + botón Menú.
  - `.module-nav`: `position: fixed`, panel derecho, `width: min(88vw, 320px)`, oculto con `transform: translateX(105%)`, visible con `body.mobile-nav-open`.
  - Overlay oscuro `z-index: 900`, nav `z-index: 1000`.
  - **Sin** `backdrop-filter` en `.topbar` móvil (rompe `position: fixed`).
  - **Scroll vertical** en el panel si hay muchos módulos (15+):

```css
@media (max-width: 720px) {
  .module-nav {
    overflow-y: auto;
    max-height: 100dvh;
    -webkit-overflow-scrolling: touch;
  }
  .module-nav a {
    width: 100%;
    min-height: 48px;
    white-space: normal;
  }
}
```

### JS — `initMobileNav()` en `curso-app.js`

Llamar en `bootApp()` **antes** de `markActiveNav()`.

- En móvil (`max-width: 720px`): mover `overlay` + `nav` a `document.body` (evita bug de fixed dentro de sticky).
- Toggle abre/cierra; overlay, links y `Escape` cierran.
- `matchMedia` con fallback `addListener` para JSDOM/tests.

---

## 3. Responsividad móvil

Meta en todos los HTML:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
```

Breakpoints principales: **980px**, **720px**, **380px**.

- `html, body { overflow-x: clip }`
- `.app-shell`: padding + `env(safe-area-inset-*)`
- Hero, grid, actividades, HUD: 1 columna en móvil
- Tarjetas index: `grid-column: 1 / -1` desde 980px
- Títulos: `overflow-wrap: anywhere`, padding reducido
- Botones navegación y quiz: ancho 100%, `min-height: 44–48px`
- Modal resultados: `max-height: 100dvh`
- Desactivar transforms de hover en móvil (card-wave-host)

---

## 4. Bloqueo progresivo al 60%

### Constante

```js
const CLASS_PASS_PERCENT = 60;
```

### Reglas

| Destino | Condición |
|---------|-----------|
| Módulo 1 | Siempre accesible |
| Módulo k (k > 1) | Módulo k−1 con score ≥ 60% en `localStorage` |
| Evaluación final | Todos los N módulos ≥ 60% |

Clave storage por módulo: `${STORAGE_PREFIX}-${classKey}` (valor = porcentaje 0–100).

### Funciones en `curso-app.js`

- `classScorePercent(classKey)`
- `isClassApproved(classKey)` → score ≥ `CLASS_PASS_PERCENT`
- `isClassAccessible(classKey)` → índice 0 o anterior aprobado
- `allClassesApproved()` → todos en `CLASS_KEYS`
- `showLockNotice(message)` → toast `.course-lock-notice`
- `lockLink(link, locked, message)` → clase `.is-locked`, `preventDefault`
- `applyNavLocks()` / `applyFooterLocks()` / `applyProgressGates()`
- `enforceCurrentPageAccess()` → redirect si URL directa a módulo bloqueado

### `bootApp()`

```js
initMobileNav();
markActiveNav();
if (!enforceCurrentPageAccess()) return;
applyProgressGates();
```

### Reemplazar umbral 70 por `CLASS_PASS_PERCENT` en

- `getProgressSummary`
- `showClassResultModal` (mensajes + botón “Continuar: Módulo X”)
- `initHomeChips` (badges: **BLOQUEADA** | **EN CURSO** | **APROBADA**)
- `readAllClassProgress` / `pushToArgo` (`aprobada`)
- `saveClassScore` → llamar `applyProgressGates()` al guardar

### Badge inicio “Respondiente avanzado”

Usar `summary.approved >= summary.total`, **no** `>= 6`.

### CSS

```css
a.is-locked {
  opacity: 0.45;
  cursor: not-allowed;
}
.course-lock-notice {
  position: fixed;
  bottom: max(16px, env(safe-area-inset-bottom));
  left: 50%;
  z-index: 1200;
  /* toast rojo/naranja, transform slide-up */
}
```

---

## 5. Ruleta evaluación final (N colores)

### Paleta cíclica (build + drawWheel)

```js
const WHEEL_SLICE_COLORS = [
  "#2563eb", "#7c3aed", "#059669", "#f59e0b", "#e11d48",
  "#0891b2", "#db2777", "#65a30d", "#ea580c", "#4f46e5",
  "#0d9488", "#ca8a04", "#9333ea", "#dc2626", "#0284c7",
];

function wheelColorsForCategories(count) {
  return Array.from({ length: count }, (_, i) =>
    WHEEL_SLICE_COLORS[i % WHEEL_SLICE_COLORS.length]);
}
```

### `drawWheel()` mejoras

- Borde blanco entre segmentos (`stroke 2.5px`)
- `fontSize` según longitud del texto de categoría (8–12px)
- `wheelTextColors`: texto oscuro en segmentos amarillos/claros
- Centro “123” con borde dorado

`patchCursoApp`: inyectar `colors` con `length === FINAL_CATEGORIES.length`.

---

## 6. Imágenes y placeholders

### Script `scripts/create-placeholder-images.mjs`

- Lee `scripts/image-manifest.json`
- Crea archivos faltantes copiando `portada.jpg` (o JPEG mínimo 1×1)
- Ejecutar: `node scripts/create-placeholder-images.mjs`

### `hydrateCardImagePlaceholder` en `curso-app.js`

- Candidatos: `.jpg` original + `.png` alternativo (no cascada jpeg/webp)
- `resolveExistingImage`: `fetch HEAD` antes de asignar `img.src`
- Si falla: `data-image-missing="1"` sin spam de 404

### `scaffold-image-frames.mjs`

```js
Array.from({ length: N }, (_, i) => `clase${i + 1}.html`)
```

---

## 7. Comandos de regeneración

```bash
node scripts/build-[CURSO].mjs
node scripts/fix-card-structure.mjs
node scripts/create-placeholder-images.mjs
node scripts/scaffold-image-frames.mjs
node scripts/verify-course.mjs
```

---

## 8. Checklist de verificación

- [ ] Solo existen `clase1…claseN` (+ `index`, `evaluacion-final`)
- [ ] `CLASS_KEYS.length === MODULE_DEFS.length === N`
- [ ] Menú móvil: panel lateral completo con scroll si N > 8
- [ ] Módulo 2 bloqueado hasta 60% en módulo 1 (y así sucesivamente)
- [ ] Evaluación final bloqueada hasta 60% en los N módulos
- [ ] Ruleta con N segmentos de colores distintos
- [ ] Sin 404 masivos de imágenes en consola
- [ ] `node scripts/verify-course.mjs` → OK
- [ ] Sin referencias huérfanas a `clase{N+1}.html`

### `verify-course.mjs` (tests con bloqueo)

Antes de `bootApp()` en smoke tests:

- Clase k: localStorage módulos `1…k-1` = `"60"`
- Eval final: todos `CLASS_KEYS` = `"60"`
- Setear `${STORAGE_PREFIX}-version` = versión del curso

---

## Archivos a modificar (mínimo)

| Archivo | Cambios |
|---------|---------|
| `scripts/build-[curso].mjs` | MODULE_DEFS, buildTopbar, CLASS_PASS_PERCENT, WHEEL colors, CACHE_BUST, borrar huérfanos |
| `curso-app.js` | initMobileNav, gates 60%, ruleta, imágenes HEAD |
| `curso-styles.css` | menú móvil, responsive, course-lock-notice |
| `scripts/create-placeholder-images.mjs` | nuevo (copiar de Actores Viales) |
| `scripts/verify-course.mjs` | unlock localStorage para tests |
| `scripts/scaffold-image-frames.mjs` | N clases dinámico |
| HTML generados | regenerar con build |

---

## Prompt para Cursor (copiar y pegar)

```
Implementa en el curso destino TODAS las mejoras documentadas en PROMPT_REPLICAR_MEJORAS_CURSOS.md de la plantilla FINSTRUVIAL.

Datos del curso:
- Nombre: [NOMBRE DEL CURSO]
- Número de módulos N: [ej. 15]
- Script build: scripts/build-[xxx].mjs
- Intro: [fusionada en módulo 1 / separada en index]
- STORAGE_PREFIX: [curso-xxx]
- COURSE_PROGRESS_VERSION: [xxx-v1]

Requisitos obligatorios:
1. Lógica 100% dinámica según CLASS_KEYS / MODULE_DEFS.length (NO hardcodear 5 u 8).
2. Menú móvil hamburguesa + panel lateral con scroll vertical para N módulos.
3. Responsive móvil completo (safe-area, sin overflow-x, botones táctiles).
4. Bloqueo progresivo CLASS_PASS_PERCENT = 60 (nav, footer, index, URL directa, eval final).
5. Ruleta con N colores (paleta cíclica WHEEL_SLICE_COLORS).
6. Placeholders de imagen + HEAD fetch (sin 404 en cascada).
7. Eliminar clase{N+1}.html y referencias huérfanas.
8. Incrementar CACHE_BUST y COURSE_PROGRESS_VERSION.
9. Ejecutar verify-course.mjs y corregir hasta OK.

Referencia de implementación: carpeta "actores viales no motorizados" (curso-app.js, curso-styles.css, build-actores-viales-from-docx.mjs).

No cambiar contenido pedagógico del Word salvo lo necesario para renumerar módulos. Solo mecánica, UI y progreso.
```

---

## Referencia rápida — curso Actores Viales (N=5)

| Item | Valor |
|------|-------|
| Módulos | 5 (`clase1…clase5`) |
| Intro | Fusionada en módulo 1 |
| `CLASS_PASS_PERCENT` | 60 |
| `STORAGE_PREFIX` | `curso-actores-viales` |
| `COURSE_PROGRESS_VERSION` | `actores-viales-v5` |
| Cache CSS/JS | `actores8` / `actores10` |
| Build | `node scripts/build-actores-viales-from-docx.mjs` |

---

*Generado para FINSTRUVIAL — reutilizable en cursos de 5 a 15+ módulos.*
