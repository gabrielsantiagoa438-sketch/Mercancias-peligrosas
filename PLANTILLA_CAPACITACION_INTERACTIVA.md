# Plantilla reutilizable de capacitacion interactiva

Guia maestra para clonar **el mismo look, animaciones, gamificacion, videoteca, asistente de voz y navegacion** en nuevas capacitaciones o evaluaciones de **CEA SERVIAL COLOMBIA**.

**Referencia viva (implementacion actual):** carpeta `Conceptos Básicos Conduccion/` — curso **Licencia de Conduccion** (8 clases + videoteca + evaluacion final), basado en el Manual del Ministerio de Transporte de Colombia.

**Proyecto hermano (molde original):** carpeta `alturas/` — Trabajo Seguro en Alturas (20 clases). La arquitectura es la misma; este documento refleja las mejoras y convenciones del curso de licencia.

---

## 1) Que copiar tal cual en un curso nuevo

| Archivo | Rol |
|---------|-----|
| `curso-styles.css` | Diseno visual CEA SERVIAL, animaciones CSS, tragamonedas, videoteca, asistente, header refinado |
| `curso-app.js` | Motor: quiz, escenarios, juegos, HUD, slots, ruleta, progreso, videoteca, asistente de voz, navegacion |
| `assets/brand-icon.png` | Logo institucional |
| `assets/asistente-servial.mp4` | Avatar del asistente (video con fondo removido por canvas) |
| `assets/asistente-servial.png` | Poster / fallback del asistente |
| `index.html`, `claseN.html`, `videos.html`, `evaluacion-final.html` | Esqueleto de paginas |
| `_rebuild_licencia.py` | *(Opcional pero recomendado)* Regenera HTML, `classData`, `finalQuestions` y cache desde el manual |

**No reescribas** la logica de `initQuiz`, `initScenario`, `slotHandleAnswer`, `initFinalEvaluation`, `initVideosPage`, `initVoiceAssistant`, `bootApp`, etc. Solo cambia **datos** y **contenido HTML estatico**.

---

## 2) Estructura de carpetas recomendada

```text
MI_NUEVO_CURSO/
├── index.html
├── clase1.html … claseN.html
├── videos.html
├── evaluacion-final.html
├── curso-styles.css
├── curso-app.js
├── _rebuild_licencia.py          # Script de regeneracion (adaptar al tema)
├── _manual_full.txt              # Texto extraido del PDF fuente
├── ESPECIFICACION_FOTOS.md       # Lista de imagenes pendientes
├── PLANTILLA_CAPACITACION_INTERACTIVA.md
├── assets/
│   ├── brand-icon.png
│   ├── asistente-servial.mp4
│   ├── asistente-servial.png
│   ├── img/clases/               # Miniaturas del grid del inicio
│   └── claseN-*.jpg              # Imagenes dentro de cada clase
└── node_modules/                 # (Opcional) solo si usas herramientas locales
```

Puedes tener 5, 8, 10 o 20 clases; ajusta `CLASS_KEYS`, `NUM_CLASSES` en el script de rebuild y los enlaces del menu (el JS reorganiza automaticamente el menu compacto).

**Curso actual (licencia):** 8 clases, 23 videos, 96 preguntas en evaluacion final, cache `licencia32`.

---

## 3) Sistema visual (`curso-styles.css`)

### 3.1 Tipografia

- Fuente principal: **Exo 2** via Google Fonts (`@import` al inicio de `curso-styles.css`).
- Cuerpo: `18px` (16px en movil).
- Titulos: peso 700, color `--heading`.
- Texto secundario: `--muted`.

### 3.2 Paleta CEA SERVIAL COLOMBIA (variables `:root`)

Paleta alineada al material grafico institucional (azul marino, amarillo, rojo, verde):

| Variable | Hex | Uso |
|----------|-----|-----|
| `--servial-navy` | `#002D5B` | Color principal: botones, menu, titulos, ruleta |
| `--servial-navy-dark` | `#001A38` | Hover, footer, degradados oscuros |
| `--servial-navy-light` | `#003D7A` | Acentos navy secundarios |
| `--servial-yellow` | `#F9C300` | Acentos, evaluacion final, globo asistente |
| `--servial-red` | `#D32F2F` | Marca CEA SERVIAL, errores |
| `--servial-green` | `#4CAF50` | Exito, progreso, “Licencia de conduccion” |
| `--surface-tint` | `#F2F2F2` | Fondos de tarjetas |
| `--surface-alt` | `#E8EEF5` | Fondos alternos |
| `--radius` | `18px` | Esquinas redondeadas en tarjetas |

Alias usados en el codigo: `--primary` = navy, `--secondary` = amarillo, `--green`, `--red`, `--yellow`.

### 3.3 Fondo y pie de pagina

- Fondo claro blanco/gris con destellos suaves navy, amarillo y verde + `body::before` con `animation: bgFloat`.
- Footer (`.footer-nav`): barra **azul marino** con texto blanco y acentos **amarillos** (estilo folleto institucional).

### 3.4 Componentes clave

| Clase | Donde aparece |
|-------|----------------|
| `.app-shell` | Contenedor max-width ~1180px |
| `.topbar` + `.brand` + `.course-nav` | Cabecera sticky con glassmorphism |
| `.topbar-progress` | Barra de progreso del curso en el header |
| `.hero` + `.hero-card` + `.score-card` | Bloque superior clase/evaluacion |
| `.grid` + `.card` + `.accent-*` | Tarjetas de contenido (verde/azul/amarillo/rojo) |
| `.activities` + `.activity-card` | Quiz, escenario, reto |
| `.nav-btn` + `.primary-btn` / `.warning-btn` / `.success-btn` | Botones pildora |
| `.game-hud` + `.hud-card` | Panel de puntaje en clases |
| `.videos-grid` + `.video-card` | Videoteca (2 videos por fila) |
| `.voice-assistant` | Asistente flotante tipo Clippy |

### 3.5 Iconos de actividades

No pegues emojis directos en HTML (se corrompen con algunas codificaciones). Usa entidades:

| Actividad | Entidad | Icono |
|-----------|---------|-------|
| Quiz | `&#10067;` | ? |
| Escenario | `&#128657;` | ambulancia |
| Reto / juego | `&#127919;` | diana |
| Videos | `&#127909;` | camara |

### 3.6 Cache bust (obligatorio al publicar cambios)

En cada HTML:

```html
<link rel="stylesheet" href="./curso-styles.css?v=licencia32">
<script src="./curso-app.js?v=licencia32"></script>
```

Sube el numero (`v=...`) cuando cambies CSS o JS. Si usas `_rebuild_licencia.py`, actualiza la constante `CACHE` al inicio del script y ejecuta:

```bash
python _rebuild_licencia.py
```

---

## 4) Script de regeneracion (`_rebuild_licencia.py`)

Centraliza la generacion del curso desde el manual en texto (`_manual_full.txt`).

### 4.1 Constantes principales

| Constante | Valor actual | Descripcion |
|-----------|--------------|-------------|
| `CACHE` | `licencia32` | Version de cache en todos los HTML |
| `NUM_CLASSES` | `8` | Cantidad de modulos |
| `STORAGE_PREFIX` | `curso-licencia-conduccion` | Prefijo localStorage |
| `STORAGE_VERSION` | `licencia-conduccion-v1` | Version de progreso |
| `CLASS_SPLITS` | Rangos de lineas | Division del manual por clase |
| `CLASS_QUIZ_BANK` | 8 preguntas/clase | Banco de quiz por modulo |
| `FINAL_EXTRA_BANK` | 32 preguntas | Preguntas extra solo para evaluacion |
| `VIDEO_LIBRARY` | 23 videos | Videoteca YouTube |
| `FINAL_CATEGORIES` | 8 categorias | Segmentos de la ruleta final |

### 4.2 Que genera el script

1. `clase1.html` … `clase8.html` desde el texto del manual.
2. `index.html`, `videos.html`, `evaluacion-final.html`.
3. Parchea `curso-app.js`: `classData`, `finalQuestions`, `CLASS_KEYS`, `VIDEO_LIBRARY`, constantes de storage.
4. `ESPECIFICACION_FOTOS.md` con rutas de imagenes pendientes.
5. Elimina `clase9.html` … `clase20.html` si existieran de un curso anterior.

### 4.3 Categorias de la ruleta final

Deben coincidir con `finalQuestions`:

- Documentos
- Comportamiento
- Manejo defensivo
- Factores humanos
- Vehiculo
- Emergencias
- Motociclistas
- Seguridad vial

`getFinalWheelCategories()` en `curso-app.js` deriva las categorias de la ruleta desde `finalQuestions` automaticamente.

---

## 5) Navegacion y header refinado

Todas las paginas comparten `<header class="topbar">`. El JS lo mejora en `bootApp()`:

| Funcion | Que hace |
|---------|----------|
| `enhanceBrand()` | Agrega `.brand-copy` con nombre institucion y subtitulo |
| `enhanceTopbar()` | Inserta barra de progreso `.topbar-progress` |
| `initCourseNavigation()` | Menu compacto con desplegable de clases |
| `markActiveNav()` | Marca pagina/clase activa |
| `enhanceFooter()` | Credito desarrollador y contacto |

### 5.1 Menu (desktop y movil)

- **Inicio**
- **Clases** → desplegable con cuadricula 01–08 (o N clases)
- **Videos**
- **Evaluacion final**

En movil: boton hamburguesa; al pulsar **Clases** se expande el submenu sin cerrar todo el menu.

### 5.2 Desbloqueo secuencial

- Clase 1 siempre desbloqueada.
- Clase N+1 requiere aprobar Clase N (≥ 70%).
- Evaluacion final requiere aprobar la ultima clase (`isClassPassed("8")`).

---

## 6) Asistente de voz CEA SERVIAL

Asistente flotante estilo **Clippy**: avatar visible, globo amarillo, lectura por voz.

### 6.1 Archivos

| Elemento | Detalle |
|----------|---------|
| Video avatar | `assets/asistente-servial.mp4` (fondo blanco removido con canvas/chroma key) |
| Poster | `assets/asistente-servial.png` |
| Inicializacion | `initVoiceAssistant()` en `bootApp()` — todas las paginas |
| CSS | Seccion `.voice-assistant` en `curso-styles.css` |

### 6.2 Comportamiento

| Accion | Efecto |
|--------|--------|
| Arrastrar | Mueve el asistente; guarda posicion en `localStorage` |
| Clic | Activa / desactiva lectura por voz |
| Doble clic | Pausa / reanuda |
| Lectura continua | Parrafo a parrafo con scroll automatico entre paginas hasta evaluacion final |
| Menu de voces | Clic en badge o clic derecho |

### 6.3 Voces (solo masculinas latinas por defecto)

**Motor principal — Edge TTS** (CDN `@andresaya/edge-tts`):

- Voz por defecto: **`es-CO-GonzaloNeural`** (Gonzalo, Colombia).
- Lista en `EDGE_LATIN_VOICES` — filtrada a voces masculinas latinas.

**Fallback — `speechSynthesis` del navegador:**

- Si Edge TTS devuelve 403 u otro error, `edgeTtsBlocked = true` y usa voz masculina local (`getFallbackLocalVoice()`).
- Token de narracion evita que suenen dos voces a la vez.

> **Recomendado:** Microsoft Edge + internet para voces neuronales. En otros navegadores funciona el fallback local.

### 6.4 Persistencia en `localStorage`

| Clave | Contenido |
|-------|-----------|
| `servial-voice-assistant-enabled` | Lectura activa |
| `servial-voice-assistant-position` | Posicion del avatar |
| `servial-voice-assistant-voice` | Voz seleccionada |
| `servial-voice-continuous-reading` | Modo lectura continua |

---

## 7) Videoteca (`videos.html`)

Pagina con **23 videos de YouTube** organizados por categoria.

### 7.1 Activacion

```html
<body data-page-type="videos">
```

### 7.2 Contrato HTML

```html
<section class="videos-hub" id="videoteca">
  <div class="videos-filter-row" data-video-filters></div>
  <div class="videos-grid" data-video-grid></div>
</section>
<strong data-video-count>23</strong>
```

### 7.3 Categorias (`VIDEO_CATEGORIES`)

| key | label |
|-----|-------|
| `all` | Todos |
| `documentos` | Documentos |
| `conduccion` | Conduccion |
| `motos` | Motocicletas |
| `seguridad` | Seguridad vial |

### 7.4 Entrada en `VIDEO_LIBRARY`

Definida en `_rebuild_licencia.py` (fuente de verdad) y parcheada en `curso-app.js`:

```js
{
  id: "YOUTUBE_VIDEO_ID",     // Solo el ID (ej. gyplR497oUE)
  title: "Titulo del video",
  description: "Descripcion breve",
  category: "conduccion"       // Clave de VIDEO_CATEGORIES
}
```

Videos con `id` vacio o `pending: true` muestran tarjeta “Video pendiente”.

### 7.5 Comportamiento

- 2 videos por fila en desktop.
- Embed `youtube-nocookie.com` con subtitulos ES (`cc_load_policy=1`).
- Filtros por categoria con contador.
- Enlace **Ver en YouTube** y badge **CC ES**.

### 7.6 Agregar un video

1. Anade entrada en `VIDEO_LIBRARY` dentro de `_rebuild_licencia.py`.
2. Ejecuta `python _rebuild_licencia.py`.
3. O edita directamente `VIDEO_LIBRARY` en `curso-app.js` y sube `CACHE`.

---

## 8) Quizzes y evaluacion final

### 8.1 Mezcla de opciones

Las respuestas **no** deben mostrarse siempre en la primera posicion. Usa:

```js
shuffleQuestionOptions(question)
```

Aplica en quizzes de clase y en `renderFinalQuestion()` de la ruleta.

### 8.2 Banco de preguntas (curso actual)

| Ubicacion | Cantidad |
|-----------|----------|
| Quiz por clase (`CLASS_QUIZ_BANK`) | 8 × 8 = **64** |
| Evaluacion final (`finalQuestions`) | **96** (todas las de clase + `FINAL_EXTRA_BANK`) |
| Retos por intento en evaluacion | **15** (`finalGoal`) |
| Puntaje para aprobar evaluacion | **22** pts (`passingScore`) |

### 8.3 Aprobacion de clase

≥ **70%** del puntaje maximo (`CLASS_PASS_PERCENT`).

---

## 9) Tipos de pagina (`body data-page-type`)

| Valor | Archivo | Inicializa |
|-------|---------|------------|
| `home` | `index.html` | Dashboard progreso, fichas |
| `1` … `8` | `claseN.html` | `initClass(id)` segun `classData` |
| `videos` | `videos.html` | `initVideosPage()` |
| `final` | `evaluacion-final.html` | `initFinalEvaluation()` |

**En todas las paginas (`bootApp`):**

- `enhanceBrand()`, `enhanceTopbar()`, `enhanceFooter()`
- `initCourseNavigation()`, `markActiveNav()`, `updateTopbarProgress()`
- `initVoiceAssistant()`
- `initTypewriter()`, `initCardAnimations()`, `initSlotUi()`

---

## 10) Contrato HTML: atributos `data-*`

### 10.1 Inicio

```html
<body data-page-type="home">
<strong data-home-approved>0/8</strong>
<strong data-home-average>0%</strong>
<div data-home-progress-fill></div>
```

### 10.2 Clase

```html
<body data-page-type="N">
<strong data-hud-score>0/0</strong>
<div data-quiz></div>
<div data-scenario></div>
<div data-special-game></div>
```

### 10.3 Evaluacion final

```html
<body data-page-type="final">
<canvas id="wheelCanvas" width="320" height="320"></canvas>
<button data-spin>Girar ruleta</button>
<div data-final-question></div>
<strong data-final-score>0</strong>
```

---

## 11) Datos del curso en `curso-app.js`

### 11.1 Constantes globales (curso licencia)

```js
const COURSE_PROGRESS_VERSION = "licencia-conduccion-v1";
const STORAGE_PREFIX = "curso-licencia-conduccion";
const CLASS_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8"];
const CLASS_PASS_PERCENT = 70;
```

Al clonar otro tema: cambia estas tres constantes para no mezclar progreso entre cursos.

### 11.2 `classData`

Por clase: `title`, `quiz[]`, `scenario`, `game`.

Tipos de juego: `identify`, `truefalse`, `sort`, `matchcolor`.

### 11.3 Gamificacion tragamonedas

| Efecto | Cuando |
|--------|--------|
| Mini popup 3 rodillos | Al responder quiz/escenario/juego |
| `+N` flotante | Acierto con puntos |
| Banner multiplicador | Racha de 3 aciertos |
| Jackpot modal | Aprobar clase o evaluacion final |

---

## 12) Progreso en `localStorage`

| Clave | Contenido |
|-------|-----------|
| `{STORAGE_PREFIX}-version` | Debe coincidir con `COURSE_PROGRESS_VERSION` |
| `{STORAGE_PREFIX}-1` … `-8` | Mejor % por clase |
| `{STORAGE_PREFIX}-final` | Puntaje evaluacion final |
| `servial-voice-assistant-*` | Estado del asistente |

---

## 13) Checklist: crear un curso nuevo desde este molde

### Fase A — Copia base

- [ ] Duplicar carpeta del curso de referencia.
- [ ] Cambiar `COURSE_PROGRESS_VERSION`, `STORAGE_PREFIX`, `CLASS_KEYS`.
- [ ] Actualizar logo, avatar del asistente y textos de marca.
- [ ] Ajustar paleta en `:root` de `curso-styles.css` si el tema lo requiere.

### Fase B — Estructura

- [ ] Definir cantidad de clases (`NUM_CLASSES`, `CLASS_KEYS`, archivos HTML).
- [ ] Adaptar `_rebuild_*.py` o editar HTML manualmente.
- [ ] Crear `videos.html` y `evaluacion-final.html`.

### Fase C — Contenido dinamico

- [ ] Completar `CLASS_QUIZ_BANK`, escenarios y juegos.
- [ ] Completar `VIDEO_LIBRARY` y `VIDEO_CATEGORIES`.
- [ ] Completar `finalQuestions` y categorias de ruleta (deben coincidir).
- [ ] Verificar `shuffleQuestionOptions()` en quizzes y evaluacion.
- [ ] Personalizar `enhanceFooter()`.

### Fase D — Contenido estatico

- [ ] Textos de tarjetas en cada clase.
- [ ] Imagenes segun `ESPECIFICACION_FOTOS.md`.
- [ ] Iconos con entidades HTML.

### Fase E — Prueba completa

- [ ] Menu compacto, barra de progreso, desbloqueo secuencial.
- [ ] Asistente: arrastre, voz, lectura continua, fallback local.
- [ ] Videoteca: filtros, embed, subtitulos.
- [ ] Quiz con opciones mezcladas; ruleta con preguntas visibles.
- [ ] Ctrl+F5 tras cambios (cache bust).

---

## 14) Que NO modificar (salvo que sepas lo que haces)

- Firmas de `initQuiz`, `initScenario`, `initSpecialGame`, `slotHandleAnswer`, `bootApp`.
- Flujo asistente → `speakCard` → `speakWithSelectedVoice` → fallback local.
- `initVideosPage`, `buildYoutubeEmbedUrl`.
- `initCourseNavigation`, `getFinalWheelCategories`, `shuffleQuestionOptions`.
- Nombres de `data-*` listados arriba.

## 15) Que SI puedes personalizar

- Variables `:root` y paleta CEA SERVIAL.
- `classData`, `finalQuestions`, `VIDEO_LIBRARY`.
- Numero de clases, videos y preguntas.
- Avatar, mensajes del globo, voces por defecto.
- Umbrales de aprobacion y textos de modales.
- `CACHE` y constantes del script de rebuild.

---

## 16) Servidor local

```bash
python -m http.server 8080
```

Abrir: `http://localhost:8080/index.html`

Para asistente de voz: preferible **Microsoft Edge** + internet. Las imagenes locales funcionan mejor servidas por HTTP que abriendo `file://` directamente.

---

## 17) Referencia rapida de funciones

| Bloque | Funciones / datos clave |
|--------|-------------------------|
| Constantes | `COURSE_PROGRESS_VERSION`, `STORAGE_PREFIX`, `CLASS_KEYS` |
| Contenido | `classData`, `finalQuestions`, `VIDEO_LIBRARY` |
| Rebuild | `_rebuild_licencia.py` → `patch_curso_app()` |
| Navegacion | `enhanceBrand`, `initCourseNavigation`, `isClassUnlocked` |
| Asistente | `initVoiceAssistant`, `startContinuousNarration`, `getFallbackLocalVoice` |
| Videoteca | `initVideosPage`, `buildYoutubeEmbedUrl` |
| Evaluacion | `initFinalEvaluation`, `getFinalWheelCategories`, `shuffleQuestionOptions` |
| Slots | `slotHandleAnswer`, `initSlotUi` |

---

## 18) Resultado esperado al clonar

Una capacitacion con:

- Identidad visual **CEA SERVIAL COLOMBIA** (navy / amarillo / rojo / verde, Exo 2).
- Header sticky, menu compacto, progreso y desbloqueo secuencial.
- Asistente Clippy con video avatar, voz masculina latina y lectura continua.
- Videoteca YouTube con filtros y subtitulos ES.
- Gamificacion tragamonedas en clases y evaluacion.
- Ruleta final con categorias alineadas al banco de preguntas.
- Opciones de quiz mezcladas (no siempre la primera es la correcta).
- Script de regeneracion opcional desde manual en texto.
- Footer con credito de desarrollador.

**Proyecto de referencia actual:** **CEA SERVIAL COLOMBIA — Conceptos Basicos para Obtener la Licencia de Conduccion** (8 clases, 23 videos, evaluacion final con 96 preguntas).
