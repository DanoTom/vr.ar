# Marca de vr.ar

Logo renovado el 15/12/2026. Daniel generó la propuesta con Gemini, a partir de un
prompt del asistente, y eligió la versión principal. Gemini la entregó como imagen; el
asistente la redibujó en SVG con la misma geometría.

## La idea

Un visor visto de frente. El lente izquierdo está lleno: la realidad virtual, donde solo
se ve el mundo virtual. El derecho es un aro: la realidad aumentada, donde se ve a
través. Los une un puente con un punto, que es el punto de "vr.ar".

## Colores

| Uso | Color |
|---|---|
| Fondo | azul noche `#040711` |
| Símbolo y punto de la palabra | cian `#00d4ff` |
| Acento, solo de vez en cuando | violeta `#7b6fff` |

El cian sobre blanco casi no se lee. **En fondos claros va todo en azul noche**
(`simbolo-oscuro.svg`), con el punto de "vr.ar" en cian.

## Archivos

| Archivo | Para qué |
|---|---|
| `simbolo.svg` | El símbolo, cian, sin fondo. Es el original. |
| `simbolo-oscuro.svg` | El mismo, en azul noche, para fondos claros. |
| `icono-cuadrado.svg` | Símbolo sobre un cuadrado azul noche. De acá salen `apple-touch-icon.png` (180), `assets/img/logo-512.png` (el logo del schema) y `docs/linkedin/logo-400.png`. |
| `favicon-16.svg` | Versión dibujada para 16 px, sin el punto del puente y con los trazos alineados a la grilla. Es `/favicon.svg`, y de ella salen `favicon.ico` (16, 32 y 48) y `favicon-48.png` / `favicon-96.png`. |

Para volver a generar los PNG: abrir el SVG en Chromium (Playwright) con la ventana del
tamaño buscado, captura con fondo transparente, y armar el `.ico` con Pillow.

## La palabra

"vr.ar" en minúscula, Inter Display Bold, con el espaciado apenas cerrado (-0,035 em) y
el punto en cian. Inter tiene licencia libre (OFL).

**Todavía no está en el sitio.** El encabezado sigue con "VR.AR" en Orbitron, igual que
la imagen para compartir de la home (`og-image.jpg`) y los íconos de la extensión de
Chrome (congelada). Cambiar el encabezado es el segundo paso: un solo cambio de estilos
que toca todas las páginas, y antes se le muestra a Daniel cómo queda.
