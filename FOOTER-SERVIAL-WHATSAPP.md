# Footer CEA SERVIAL — solo cambios de pie de página y WhatsApp

Guía mínima para **replicar en otros cursos** únicamente lo que hicimos al **footer**: texto institucional, dirección, enlace WhatsApp, y la lógica **WhatsApp en celular (Android/iPhone) vs WhatsApp Web en PC**.

**Implementación de referencia:** `curso-app.js` (aprox. líneas 4020–4087) y `curso-styles.css` (aprox. líneas 1707–1794).

---

## 1. Qué hace el footer ahora

Al cargar cualquier página, `enhanceFooter()` (se llama en el arranque del curso, junto con `enhanceBrand()`) hace lo siguiente en **cada** `<footer class="footer-nav">`:

1. **Elimina** bloques viejos: `.footer-developer` y `.footer-contact` (datos del desarrollador / contacto legacy).
2. **Sobrescribe** el texto de `.footer-copy` con el nombre del curso SERVIAL (en Manejo Defensivo: `CEA SERVIAL COLOMBIA - manejo defensivo`).
3. **Crea o reemplaza** un bloque `.footer-meta` (`[data-footer-meta]`) con:
   - dirección física Villavicencio;
   - enlace **WhatsApp** con icono y número visible.

El HTML de cada página puede traer solo una línea de copyright; el resto lo monta JavaScript.

Ejemplo mínimo en HTML:

```html
<footer class="footer-nav">
  <p class="footer-copy">AULA VIRTUAL CEA SERVIAL COLOMBIA | Nombre del curso</p>
</footer>
```

> El texto del `.footer-copy` en HTML es opcional como copy final: `enhanceFooter()` lo **reemplaza** por el string configurado en JS.

---

## 2. WhatsApp: dos URLs distintas (esto es lo importante)

WhatsApp no se comporta igual en **móvil** que en **escritorio**. Por eso **no** usamos un solo `href` fijo en el HTML.

| Entorno | URL que debe usar el enlace | Qué abre |
|--------|------------------------------|----------|
| **Móvil** (Android, iPhone, iPad, etc.) | `https://wa.me/573213039595` | App WhatsApp o flujo móvil optimizado (`wa.me`) |
| **Escritorio** (PC, laptop, mouse) | `https://web.whatsapp.com/send?phone=573213039595` | **WhatsApp Web** en el navegador |

### Formato del número

- En la URL va **solo dígitos**, sin `+`, espacios ni guiones: **E.164 sin el signo más**.
- Colombia: `57` + celular sin el 0 inicial → `573213039595`.
- En pantalla se muestra: `+57 321 303 9595` (constante `FOOTER_WHATSAPP_DISPLAY`).

Constantes en `curso-app.js`:

```javascript
const FOOTER_WHATSAPP_E164 = "573213039595";
const FOOTER_WHATSAPP_DISPLAY = "+57 321 303 9595";
```

Para otro número: cambia **ambas** constantes y mantén el mismo criterio E.164 en `FOOTER_WHATSAPP_E164`.

---

## 3. Cómo decide el curso si es “móvil” o “PC”

Función `isFooterWhatsAppMobileViewport()` → devuelve `true` si **cualquiera** de estas condiciones se cumple:

1. **User-Agent móvil** (regex): `Android`, `iPhone`, `iPad`, `iPod`, `webOS`, `BlackBerry`, `IEMobile`, `Opera Mini`.
   - **Android** entra aquí → siempre `wa.me`.
2. **Pantalla táctil estrecha:** ancho ≤ 820px **y** `(pointer: coarse)` (dedo, no mouse fino).
   - Cubre tablets o ventanas pequeñas con touch aunque el UA no diga “Android”.

Si **ninguna** aplica → se considera **escritorio** → `web.whatsapp.com`.

Función central:

```javascript
function getFooterWhatsAppHref() {
  if (isFooterWhatsAppMobileViewport()) {
    return `https://wa.me/${FOOTER_WHATSAPP_E164}`;
  }
  return `https://web.whatsapp.com/send?phone=${FOOTER_WHATSAPP_E164}`;
}
```

### Por qué hay `resize`

Si el usuario rota el teléfono, cambia el tamaño de ventana o pasa de emulador móvil a ancho de escritorio, el `href` debe actualizarse.

- `syncFooterWhatsAppLinks()` recorre todos los `.footer-whatsapp` y pone el `href` correcto.
- Se registra **una vez** `window.addEventListener("resize", syncFooterWhatsAppLinks)`.

**No pongas el enlace WhatsApp estático en HTML** si quieres el mismo comportamiento: debe generarse en JS o llamar a `getFooterWhatsAppHref()` al crear el `<a>`.

---

## 4. Marcado del enlace WhatsApp (generado por JS)

Clases obligatorias para estilos y sincronización:

| Clase | Uso |
|-------|-----|
| `.footer-meta` | Contenedor dirección + WhatsApp |
| `.footer-address` | Párrafo de dirección |
| `.footer-whatsapp` | Enlace (target `_blank`, `rel="noopener noreferrer"`) |
| `.footer-whatsapp-icon` | SVG WhatsApp |
| `.footer-whatsapp-label` | Texto visible “WhatsApp +57 …” |

Atributos del enlace:

- `href` = resultado de `getFooterWhatsAppHref()` al crear y tras cada `resize`.
- `aria-label` = `Contactar por WhatsApp ${FOOTER_WHATSAPP_DISPLAY}`.

---

## 5. CSS a copiar (`curso-styles.css`)

Bloques necesarios (además del contenedor `.footer-nav` con degradado navy, si el curso aún no lo tiene):

- `.footer-nav` — grid, borde dorado, fondo navy (líneas ~1707–1718).
- `.footer-copy`
- `.footer-meta`
- `.footer-address`
- `.footer-whatsapp` (+ `:hover`, icono, label)
- `.footer-developer, .footer-contact { display: none !important; }` — por si queda HTML viejo sin borrar.

Sin este CSS el enlace funciona, pero no se ve el botón verde tipo “pill”.

---

## 6. Pasos para replicar en otro curso

1. **Copiar** desde Manejo Defensivo el bloque completo en `curso-app.js`:
   - `FOOTER_WHATSAPP_E164` / `FOOTER_WHATSAPP_DISPLAY`
   - `isFooterWhatsAppMobileViewport`
   - `getFooterWhatsAppHref`
   - `syncFooterWhatsAppLinks`
   - `enhanceFooter`
   - variable `footerWhatsAppResizeBound`
2. **Asegurar** que al iniciar la app se llame `enhanceFooter()` (igual que en la referencia).
3. **Copiar** reglas CSS del §5.
4. En `enhanceFooter()`, cambiar solo la línea del copy del curso, por ejemplo:
   - `copy.textContent = "CEA SERVIAL COLOMBIA - licencia de conduccion";`
5. Ajustar **dirección** en `address.textContent` si el CEA usa otra sede (hoy: Calle 37B # 19A-65… Villavicencio).
6. En cada HTML: `<footer class="footer-nav">` + `.footer-copy` (opcional).
7. **Sincronizar** `curso-app.js` y `curso-styles.css` a `dist/argo-paquete` y `mobile/course-www` si aplica.
8. **Subir** `?v=` en los HTML para evitar caché.

---

## 7. Cómo probar que quedó bien

| Prueba | Resultado esperado |
|--------|-------------------|
| Chrome en **Android** (celular real) | Toque en WhatsApp → abre app o `wa.me` |
| **iPhone** Safari | Igual: `wa.me/573213039595` |
| Chrome **Windows** con mouse | `web.whatsapp.com/send?phone=573213039595` |
| DevTools: modo responsive + UA Android | Debe usar `wa.me` |
| DevTools: escritorio ancho | Debe usar `web.whatsapp.com` |
| Redimensionar ventana (tablet touch) | Tras resize, inspeccionar `href` del `.footer-whatsapp` |

Inspección rápida en consola del navegador:

```javascript
document.querySelector(".footer-whatsapp")?.getAttribute("href");
```

---

## 8. Errores habituales al replicar

| Error | Consecuencia |
|-------|----------------|
| Un solo `href="https://wa.me/..."` en HTML fijo | En PC a veces no abre WhatsApp Web como se desea |
| Usar `+57` dentro de la URL | Enlace roto; usar solo `573213039595` |
| Olvidar `enhanceFooter()` al arranque | Pie vieño del desarrollador sigue visible |
| No copiar CSS `.footer-whatsapp` | Enlace sin estilo o layout roto |
| No sincronizar copias ARGO/móvil | Producción con footer antiguo |

---

## 9. Resumen en una frase

**Android y móviles → `wa.me`; PC y navegador con mouse → WhatsApp Web;** el curso elige la URL con `isFooterWhatsAppMobileViewport()` y la actualiza en `resize`.

---

*Documento exclusivo del footer. Para el resto del curso ver `REPLICAR-CAMBIOS-AULA-SERVIAL.md` o `INTEGRACION-ARGO-AULA-VIRTUAL.md`.*