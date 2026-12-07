# Replicar el dado 3D (evaluacion final)

Guia para copiar el cubo CSS 3D de **Primeros Auxilios** a otro curso FINSTRUVIAL.  
Fuente de verdad: este curso, no Primer Respondiente.

| Pieza | Archivo en este curso |
|-------|------------------------|
| Markup | `evaluacion-final.html` (bloque `.dice-board`) |
| Estilos | `curso-styles.css` (desde `.final-play-row` hasta `@media (prefers-reduced-motion)` del dado) |
| Logica | `curso-app.js` → `initFinalEvaluation()` |
| Textos de ayuda | `FINAL_EVAL_WHEEL_RULES`, `FINAL_EVAL_GLOBAL_HELP` |

El dado **no es un canvas**. Es un cubo CSS de 6 caras. Si el curso destino todavia tiene `#wheelCanvas`, se reemplaza.

---

## 1. Que hace

- Un cubo isometrico sobre paño verde tipo casino.
- Hay **N categorias** (aqui 9) y solo **6 caras**. En cada lanzamiento se elige 1 categoria al azar, se pinta en la cara que va a quedar al frente, y las otras 5 caras reciben 5 categorias distintas mezcladas.
- Color e icono van con el **modulo**, no con el numero de cara.
- Al detenerse, solo la cara ganadora se ilumina (estrella + brillo). Las demas se oscurecen.
- Giro corto: **1100 ms**, 2–3 vueltas en X y 3–4 en Y.

---

## 2. HTML (evaluacion-final.html)

`body` debe llevar `data-page-type="final"`.

Sustituye la ruleta canvas por esta fila: dado a la izquierda, reto a la derecha.

```html
<section class="grid wheel-layout">
  <div class="final-play-row">
    <article class="card accent-yellow wheel-panel">
      <header class="card-header">
        <span class="card-index" aria-hidden="true">01</span>
        <h2>Dado de categorias</h2>
      </header>
      <div class="lesson-content dice-board">
        <div class="dice-table casino-table">
          <div class="casino-rail" aria-hidden="true"></div>
          <div class="casino-spotlight" aria-hidden="true"></div>
          <div class="dice-stage" data-dice-stage aria-label="Dado de evaluacion"></div>
        </div>
        <p class="dice-result" data-dice-result aria-live="polite">Lanza el dado para elegir el modulo del reto.</p>
        <button class="nav-btn primary-btn casino-roll-btn" type="button" data-spin>Lanzar dado</button>
      </div>
    </article>
    <article class="card accent-red final-panel">
      <header class="card-header">
        <span class="card-index" aria-hidden="true">02</span>
        <h2>Reto actual</h2>
      </header>
      <div data-final-question></div>
    </article>
  </div>
  <article class="card accent-yellow full">
    <header class="card-header">
      <span class="card-index" aria-hidden="true">03</span>
      <h2>Historial</h2>
    </header>
    <div data-history></div>
  </article>
</section>
```

Hooks que el JS espera:

| Atributo | Uso |
|----------|-----|
| `data-dice-stage` | Contenedor vacio; JS inyecta sombra + cubo |
| `data-dice-result` | Placa del modulo ganador |
| `data-spin` | Boton lanzar (se reutiliza el mismo que tenia la ruleta) |

El cubo interno lo construye `buildDice()`:

```
.dice-stage
  .die-shadow
  .die-tilt.is-winner
    .die.die--casino[data-die]
      .die-face.die-face--1 … --6
        .die-topic → icono + nombre + numero
```

---

## 3. CSS: copiar y reglas que no se pueden romper

Copia el bloque completo del dado en `curso-styles.css` (aprox. `.final-play-row` … `dieChosenPulse` + reduced-motion del dado).

Tambien el override movil:

```css
@media (max-width: 720px) {
  .final-play-row { grid-template-columns: 1fr; }
  .dice-table {
    --die-size: 110px;
    --die-depth: 55px; /* SIEMPRE la mitad de --die-size */
  }
}
```

Y, dentro de `@media (max-width: 980px)` donde `.card-wave-host` pone `overflow: hidden`, excepcion:

```css
body[data-page-type="final"] .wheel-panel.card-wave-host,
body[data-page-type="final"] .final-play-row > .card {
  overflow: visible;
}
```

### Geometria del cubo

`--die-depth` = `--die-size / 2` (150 / 75, o 110 / 55).

```css
.die-face--1 { transform: rotateY(0deg) translateZ(var(--die-depth)); }
.die-face--2 { transform: rotateY(90deg) translateZ(var(--die-depth)); }
.die-face--3 { transform: rotateX(90deg) translateZ(var(--die-depth)); }
.die-face--4 { transform: rotateX(-90deg) translateZ(var(--die-depth)); }
.die-face--5 { transform: rotateY(-90deg) translateZ(var(--die-depth)); }
.die-face--6 { transform: rotateY(180deg) translateZ(var(--die-depth)); }
```

Camara isometrica (si el angulo es casi de frente, se ve como **tarjeta**):

```css
.die-tilt {
  transform: rotateX(-28deg) rotateY(42deg);
  transform-style: preserve-3d;
}
.die { transform-style: preserve-3d; }
```

### Por que se aplana o se recorta (no repetir)

Estas reglas **aplanan** `preserve-3d` o recortan el cubo. Ya se corrigieron aqui; al portar, no reintroducirlas.

| Error | Efecto | Que hacer |
|-------|--------|-----------|
| `filter: drop-shadow` en `.die` o `.die-tilt` | El cubo se vuelve una carta plana | Brillo en `.die-face` o en `.die-shadow`, nunca `filter` en el cubo |
| `overflow: hidden` en `.card`, `.wheel-panel`, `.casino-table` | Recorta vertices | `overflow: visible` en la cadena del dado |
| `isolation: isolate` en la mesa | Aplana 3D | No usarlo en `.casino-table` |
| `display: flex` en `.dice-stage` | Chrome aplana hijos 3D | `.dice-stage { display: block; }` y centrar `.die-tilt` con `position: absolute` |
| `transform: translateZ(0)` solo en `.die` | Capa 2D | El cubo solo rota con `rotateX` / `rotateY` |
| `scale()` 2D en `.die-tilt.is-winner` | Puede aplanar | Usar `scale3d(1.04, 1.04, 1.04)` |
| `preserve-3d` en mesa/card/stage | La sombra oval **tapa** la punta del cubo | `preserve-3d` solo en `.die-tilt` y `.die`. Perspectiva en `.dice-stage` **sin** preserve-3d |
| Mesa o stage bajos | Vertice inferior recortado | Mesa `min-height: 340px`, stage `height: 280px`, padding inferior holgado |
| Angulo `rotateX(-18deg) rotateY(16deg)` | Se ve una sola cara | Mantener ~ `-28deg` / `42deg` |

Cadena 3D correcta:

```
.dice-stage { perspective: 760px; }     /* sin preserve-3d, overflow visible */
  .die-shadow                           /* 2D, z-index 0, detras del cubo */
  .die-tilt { preserve-3d; rotateX/Y }  /* z-index 1 */
    .die { preserve-3d; JS rotateX/Y }
      .die-face { translateZ(half) }
```

Color por modulo: `.die-face[data-tone="1"]` … `"9"`. El JS pone `data-tone` al pintar.

---

## 4. JS: logica minima

Dentro de `initFinalEvaluation()` (el boton sigue siendo `[data-spin]`).

### 4.1 Categorias y caras

`categories` debe usar **las mismas cadenas** que `finalQuestions[].category`.

`DIE_LABELS` tiene una entrada por modulo (aqui 9):

```js
{ label: "RCP", sub: "01", tone: "1", icon: dieSvg('<path fill="currentColor" d="..."/>') }
```

- `label`: texto corto de la cara (cabe en 150px).
- `sub`: numero de modulo, dos digitos.
- `tone`: clave CSS `data-tone` (1–9 o las que definas).
- `icon`: SVG 24×24, `fill="currentColor"`.

Iconos listos en este curso (copiar los `path` de `curso-app.js`): corazon, alerta, tubo, portapapeles, ECG, pulmones, cerebro, abdomen, botiquin.

### 4.2 Rotacion que deja una cara al frente

Debe coincidir con el CSS de `.die-face--N`:

```js
const DIE_FACE_ROTATION = {
  1: { x: 0, y: 0 },
  2: { x: 0, y: -90 },
  3: { x: -90, y: 0 },
  4: { x: 90, y: 0 },
  5: { x: 0, y: 90 },
  6: { x: 0, y: 180 },
};
```

### 4.3 Sorteo justo con 9 temas en un d6

```js
const categoryIndex = Math.floor(Math.random() * categories.length); // 0…N-1
const landingFace = 1 + Math.floor(Math.random() * 6);              // 1…6
paintDieFaces(topicsForRoll(categoryIndex, landingFace));
```

`topicsForRoll`:

1. Pone el ganador en `faces[landingFace - 1]`.
2. Baraja el resto y rellena las 5 caras que quedan.

Asi el azar es uniforme entre N modulos, no entre 6 caras.

### 4.4 Giro

```js
const duration = reducedDiceMotion ? 80 : 1100;
dieAngle.x = nextSpinAngle(dieAngle.x, target.x, 2 + Math.floor(Math.random() * 2));
dieAngle.y = nextSpinAngle(dieAngle.y, target.y, 3 + Math.floor(Math.random() * 2));
die.style.transitionDuration = `${duration}ms`;
die.style.transform = `rotateX(${dieAngle.x}deg) rotateY(${dieAngle.y}deg)`;
```

Easing CSS: `cubic-bezier(0.18, 0.82, 0.22, 1)`.

Al terminar: `pickCategory(categories[categoryIndex], landingFace)` → marca `.is-chosen` en `.die-face--${landingFace}`, texto `Modulo XX · {categoria}`, render del reto.

Durante el giro: quitar `.is-winner`, `.die--winner` y `.is-chosen`.

No se puede volver a lanzar mientras `questionPending` o `rolling`.

### 4.5 Textos

Cambiar “ruleta” por “dado” en:

- `FINAL_EVAL_WHEEL_RULES`
- `FINAL_EVAL_GLOBAL_HELP`
- toolbar de evaluacion final
- modal de reinicio
- tarjeta de inicio si menciona la evaluacion

Ayuda del dado: inyectar **despues** de `.card-header`, no dentro del flex del titulo (`initFinalEvaluationHelp`).

---

## 5. Adaptar a otro curso (N modulos)

1. Reescribe `categories` con los nombres **exactos** del banco de preguntas finales.
2. Reescribe `DIE_LABELS` (N filas): `label` corto, `sub` `01…N`, `tone` `"1"…"N"`, icono propio.
3. En CSS, define `.die-face[data-tone="k"]` para cada tono (puedes reutilizar los 9 de Primeros Auxilios o alinearlos a `module-theme-k` del curso destino).
4. Si N ≤ 6, puedes pintar siempre los mismos N temas y dejar caras repetidas o vacias; si N > 6, el esquema `topicsForRoll` ya sirve.
5. `tipsByCategory` y `FINAL_QUESTION_HINTS` son del banco, no del cubo; no copiar preguntas de Primeros Auxilios.
6. Paleta casino (verde + oro `#c9a227` / `#fcd116`) es visual del dado; el resto del curso sigue su tema.
7. Sube el cache `?v=` de CSS y JS en todos los HTML.

Copia de referencia (no reescribir a mano si puedes pegar):

- HTML: `evaluacion-final.html` lineas del `.final-play-row`
- CSS: `curso-styles.css` clases `.final-play-row`, `.casino-table`, `.dice-stage`, `.die*`
- JS: `curso-app.js` desde `function dieSvg` hasta `spin()`, mas `buildDice()` al final de `initFinalEvaluation`

---

## 6. Checklist al portar

- [ ] Ya no existe `#wheelCanvas` en la evaluacion final
- [ ] `data-dice-stage`, `data-dice-result`, `data-spin` presentes
- [ ] `--die-depth` = mitad de `--die-size` (tambien en el media 720px)
- [ ] Ningun `filter` en `.die` / `.die-tilt`
- [ ] `overflow: visible` en card del dado, mesa y stage (tambien contra `.card-wave-host`)
- [ ] `preserve-3d` solo en tilt + cubo
- [ ] Angulo isometrico ~ `-28deg` / `42deg` (se ven 3 caras)
- [ ] Cubo entero: no se come la punta inferior (mesa alta, sombra detras)
- [ ] Giro ~1.1 s, no 2 s
- [ ] Cara ganadora con `.is-chosen`; las otras oscuras
- [ ] `categories` = keys del banco final
- [ ] Textos dicen **dado** / **modulo**, no ruleta
- [ ] Cache bust actualizado

---

## 7. Prompt para Cursor (curso destino)

Pega esto en el chat del curso destino, completando las mayusculas:

```
Replica el dado 3D de evaluacion final desde el curso Primeros Auxilios.

Fuente:
C:\Users\walte\OneDrive\Desktop\aula virtual servial\primeros auxilios
Guia: REPLICAR_DADO_3D.md

Curso destino: NOMBRE_DEL_CURSO
Categorias finales (strings exactos del banco): [PEGAR LISTA]
Etiquetas cortas del dado (una por categoria): [PEGAR LISTA]
No copies preguntas ni textos de Primeros Auxilios; solo HTML/CSS/JS del cubo.

Haz esto:
1. En evaluacion-final.html, sustituye la ruleta canvas por el markup .final-play-row + .casino-table + [data-dice-stage] + [data-dice-result] + [data-spin].
2. Copia los estilos del dado (final-play-row, casino-table, dice-stage, die*) y los overrides overflow:visible / media 720px.
3. En initFinalEvaluation(), sustituye el spin de canvas por buildDice / paintDieFaces / topicsForRoll / spin del dado. Mantén HUD, historial, 15 retos y puntaje del curso destino.
4. DIE_LABELS con tone+icono por modulo. categories = strings del banco destino.
5. Respetar las trampas 3D de la guia (no filter en el cubo, no flex en dice-stage, preserve-3d solo en tilt+die, profundidad = size/2, angulo isometrico, cara ganadora .is-chosen).
6. Textos: dado, no ruleta. Ayuda debajo del titulo de la card.
7. Subir cache ?v= de CSS y JS.
```
