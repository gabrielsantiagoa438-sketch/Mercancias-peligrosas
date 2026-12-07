# Integración ARGO Aula Virtual — Guía para cursos nuevos

Esta guía documenta cómo preparar un curso HTML estático (como **CEA SERVIAL — Licencia de conducción**) para subirlo al **ARGO ERP → Aula virtual**. Sigue el mismo contrato que usa el proyecto de referencia en `C:\proyectos-js\ARGO`.

---

## 1. Arquitectura (cómo funciona)

```
┌─────────────────────────────┐
│  ARGO Aula Virtual (Angular) │  iframe padre
│  aula.component.ts           │
└──────────────┬──────────────┘
               │ postMessage ARGO_INIT / ARGO_SYNC_REQUEST
               ▼
┌─────────────────────────────┐
│  Curso HTML (iframe)         │
│  argo-bridge.js              │  lee localStorage → API
│  curso-app.js                │  guarda progreso + pushToArgo()
└──────────────┬──────────────┘
               │ POST /aula-virtual/cursos/{idPrograma}/progreso
               ▼
┌─────────────────────────────┐
│  ARGO Backend                │
│  argo-bridge.js (público)    │
│  aulaVirtualBridge.js        │  inyecta bridge al subir ZIP
└─────────────────────────────┘
```

### Contrato de mensajes (NO usar `postMessage` propio tipo `servial-curso` / `educarte-curso`)

| Dirección | Tipo | Datos clave |
|-----------|------|-------------|
| Padre → iframe | `ARGO_INIT` | `apiUrl`, `token`, `idPrograma`, `storagePrefix?` |
| Padre → iframe | `ARGO_SYNC_REQUEST` | — |
| iframe → Padre | `ARGO_PROGRESO_ACTUALIZADO` | `idPrograma`, `progreso`, `reglas`, `certificado` |

El curso expone `window.ARGO.reportProgress(body)` desde `argo-bridge.js`.

---

## 2. Requisitos del backend ARGO (una sola vez por servidor)

Antes de subir cursos nuevos, el backend desplegado debe incluir:

| Archivo | Ruta en ARGO |
|---------|--------------|
| Puente oficial | `argo-backend/src/public/aula-virtual/argo-bridge.js` |
| Inyector al subir ZIP | `argo-backend/src/services/aulaVirtualBridge.js` |

Al subir un paquete `.zip`, ARGO **reemplaza** `./argo-bridge.js` por `/api/aula-virtual/argo-bridge.js` en todos los HTML.

---

## 3. Checklist — curso nuevo

### 3.1 `curso-app.js`

1. **Definir prefijo único** (no repetir entre cursos):

```javascript
const STORAGE_PREFIX = "curso-mi-nuevo-curso";  // slug único, sin espacios
const CLASS_KEYS = ["1", "2", "3", /* ... */];   // una entrada por clase
```

2. **Convención de localStorage** (debe coincidir con lo que lee `argo-bridge.js`):

| Clave | Valor |
|-------|-------|
| `{prefix}-{n}` | Porcentaje 0–100 de la clase `n` |
| `{prefix}-final` | Nota evaluación final (ver § 3.4) |
| `{prefix}-{n}-complete` | `"1"` si la clase quedó completada |
| `{prefix}-{n}-session` | Estado de sesión (opcional) |

3. **Función de envío a ARGO** (copiar/adaptar del curso de referencia):

```javascript
function pushToArgo(classId, classPercent) {
  if (!window.ARGO?.reportProgress || !window.ARGO.ready?.()) return;
  const payload = readAllClassProgress();
  // actualizar clase puntual si aplica...
  window.ARGO.reportProgress(buildArgoProgressBody(payload)).catch(() => {});
}
```

Llamar `pushToArgo()` cuando:
- el estudiante termina una clase (`saveClassScore`);
- termina la evaluación final;
- al cargar la página si ya hay progreso (`syncProgressToArgo`).

4. **Meta tags en runtime** (respaldo si faltan en HTML):

```javascript
function ensureArgoIntegrationMeta() {
  [
    ["argo-storage-prefix", STORAGE_PREFIX],
    ["argo-final-nota-mode", "percent"],      // o omitir si usa puntos
    ["argo-class-slots", String(CLASS_KEYS.length)],
  ].forEach(([name, content]) => {
    if (document.querySelector(`meta[name="${name}"]`)) return;
    const meta = document.createElement("meta");
    meta.name = name;
    meta.content = content;
    document.head.appendChild(meta);
  });
}
```

Invocar `ensureArgoIntegrationMeta()` al inicio del boot del curso.

---

### 3.2 HTML de cada página

En **todas** las páginas que carguen `curso-app.js`, dentro de `<head>`:

```html
<meta name="argo-storage-prefix" content="curso-mi-nuevo-curso">
<meta name="argo-final-nota-mode" content="percent">
<meta name="argo-class-slots" content="8">
```

> Ajustar `content` según el curso. Si el curso tiene 20 clases, poner `20` en `argo-class-slots`.

Antes de `curso-app.js`, incluir el puente **local** (solo desarrollo):

```html
<script src="./argo-bridge.js?v=1"></script>
<script src="./curso-app.js?v=1"></script>
```

En producción (ZIP), el script de empaquetado cambia la URL a `/api/aula-virtual/argo-bridge.js`.

---

### 3.3 `argo-bridge.js` en el repositorio del curso

- Copiar desde: `C:\proyectos-js\ARGO\argo-backend\src\public\aula-virtual\argo-bridge.js`
- Mantener **sincronizado** con el backend cuando cambie la integración.
- Sirve para probar el curso en local dentro de un iframe o abriendo HTML directamente.
- **No incluir** en el ZIP de producción (ARGO sirve el bridge desde la API).

---

### 3.4 Modo de nota final

| Meta `argo-final-nota-mode` | Cuándo usar | `{prefix}-final` guarda |
|----------------------------|-------------|-------------------------|
| `percent` | Evaluación final en % (0–100) | Porcentaje directo |
| *(omitir)* | Evaluación en puntos sobre máximo | Puntos crudos; usar también `argo-final-max-pts` |

**Curso Licencia SERVIAL:** usa `percent` porque `curso-app.js` guarda la nota final como 0–100.

---

## 4. Script de empaquetado (`scripts/prepare-argo-paquete.mjs`)

Copiar este script al nuevo curso y personalizar:

| Constante | Qué cambiar |
|-----------|-------------|
| `ZIP_PATH` | Nombre del ZIP, ej. `dist/mi-curso-argo.zip` |
| `readCursoMeta().finalNotaMode` | `"percent"` o quitar según el curso |
| `verifyPackage()` → `required` | Archivos obligatorios del curso |

### Uso

```powershell
cd "ruta\al\curso"
node scripts/prepare-argo-paquete.mjs
```

O agregar en `package.json`:

```json
{
  "scripts": {
    "prepare:argo": "node scripts/prepare-argo-paquete.mjs"
  }
}
```

### Qué hace el script

1. Lee `STORAGE_PREFIX` y cantidad de clases desde `curso-app.js`.
2. Copia el curso a `dist/argo-paquete/` excluyendo `node_modules`, `.git`, `scripts`, `.md`, `argo-bridge.js`, etc.
3. En cada `.html`:
   - Inserta/actualiza meta tags ARGO.
   - Quita `<script src="./argo-bridge.js">`.
   - Inserta `<script src="/api/aula-virtual/argo-bridge.js">` antes de `curso-app.js`.
4. Verifica archivos mínimos y genera el ZIP.

### Salida esperada

```
dist/cea-servial-licencia-conduccion-argo.zip   ← ejemplo SERVIAL
dist/argo-paquete/                              ← carpeta descomprimida (revisión)
```

---

## 5. Subir en ARGO ERP

1. **Aula virtual → Cursos →** crear o editar programa.
2. **Subir paquete:** el `.zip` generado.
3. Configuración recomendada:

| Campo | Valor |
|-------|-------|
| `indexHtml` | `index.html` |
| `storagePrefix` | Mismo que `STORAGE_PREFIX` en `curso-app.js` |

4. Guardar y abrir el curso desde el portal del estudiante.
5. Comprobar en DevTools (iframe):
   - Llega `ARGO_INIT` con token e `idPrograma`.
   - Tras completar una clase, aparece petición `POST .../progreso`.
   - El padre recibe `ARGO_PROGRESO_ACTUALIZADO`.

---

## 6. Verificación local antes de subir

```powershell
# Banco de preguntas / integridad (si aplica)
node scripts/verify-answer-bank.mjs

# Generar ZIP
node scripts/prepare-argo-paquete.mjs
```

Revisar manualmente `dist/argo-paquete/index.html`:

- [ ] `<meta name="argo-storage-prefix" content="...">` correcto
- [ ] `<script src="/api/aula-virtual/argo-bridge.js">` presente
- [ ] **No** debe existir `./argo-bridge.js` en el HTML del paquete
- [ ] Assets (`assets/`, PDFs, videos) incluidos en el ZIP

---

## 7. Plantilla rápida — nuevo curso desde cero

```
mi-curso/
├── index.html
├── clase1.html … claseN.html
├── evaluacion-final.html
├── curso-app.js          ← STORAGE_PREFIX + pushToArgo + CLASS_KEYS
├── curso-styles.css
├── argo-bridge.js        ← copia del backend ARGO (solo dev)
├── assets/
├── scripts/
│   ├── prepare-argo-paquete.mjs
│   └── verify-answer-bank.mjs   (opcional)
├── package.json
└── INTEGRACION-ARGO-AULA-VIRTUAL.md   ← esta guía
```

### Pasos resumidos

1. Elegir `STORAGE_PREFIX` único (ej. `curso-seguridad-vial-2026`).
2. Configurar `CLASS_KEYS` y páginas HTML.
3. Implementar guardado en localStorage con ese prefijo.
4. Copiar `pushToArgo`, `buildArgoProgressBody`, `readAllClassProgress`, `ensureArgoIntegrationMeta`.
5. Añadir meta tags y `./argo-bridge.js` en todos los HTML.
6. Copiar y adaptar `prepare-argo-paquete.mjs`.
7. Ejecutar `node scripts/prepare-argo-paquete.mjs`.
8. Subir ZIP en ARGO ERP.

---

## 8. Errores frecuentes

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| Progreso no sube | `window.ARGO` undefined | Falta bridge o curso abierto fuera del iframe ARGO |
| Nota final incorrecta en ERP | Modo puntos vs percent | Meta `argo-final-nota-mode=percent` si guardas % |
| Progreso de otro curso | Mismo `STORAGE_PREFIX` | Usar prefijo único por curso |
| Bridge viejo en producción | Backend ARGO desactualizado | Desplegar `argo-bridge.js` y `aulaVirtualBridge.js` |
| ZIP muy grande | `node_modules` incluido | Verificar exclusiones en `prepare-argo-paquete.mjs` |

---

## 9. Referencia — curso SERVIAL (este proyecto)

| Concepto | Valor |
|----------|-------|
| `STORAGE_PREFIX` | `curso-primeros-auxilios` |
| Clases | 9 (`CLASS_KEYS` 1–9) |
| Nota final | puntos (0–45), meta `argo-final-max-pts=45` |
| ZIP generado | `dist/cea-servial-primeros-auxilios-argo.zip` |
| Comando | `npm run prepare:argo` |

---

## 10. Archivos de referencia en ARGO

```
C:\proyectos-js\ARGO\
├── argo-backend\src\public\aula-virtual\argo-bridge.js
├── argo-backend\src\services\aulaVirtualBridge.js
└── argo-aula-virtual\src\app\pages\aula\aula.component.ts
```

Cuando se modifique la integración en ARGO, actualizar:
1. `argo-bridge.js` del backend.
2. `argo-bridge.js` de cada curso (copia local).
3. Volver a generar y subir el ZIP de cada curso afectado.
