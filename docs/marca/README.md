# Marca de vr.ar

Logo renovado el 15/12/2026. Daniel generó la propuesta con Gemini, a partir de un
prompt del asistente, y eligió la versión principal. Gemini la entregó como imagen; el
asistente la redibujó en SVG. Después Gemini mandó una lámina de especificaciones
técnicas; lo que servía de esa lámina está acá (ver "La lámina de Gemini", al final).

## La idea

Un visor visto de frente. El lente izquierdo está lleno: la realidad virtual, donde solo
se ve el mundo virtual. El derecho es un aro: la realidad aumentada, donde se ve a
través. Los une un puente con un punto, que es el punto de "vr.ar".

## Colores

| Uso | Color |
|---|---|
| Fondo | azul noche `#040711` |
| Símbolo y punto de la palabra | cian `#00d4ff` |
| Palabra sobre fondo oscuro | blanco `#ffffff` |
| Acento, solo de vez en cuando | violeta `#7b6fff` |

El cian sobre blanco casi no se lee. **En fondos claros va todo en azul noche**, con el
punto de "vr.ar" en cian.

## Medidas

La unidad (u) es la décima parte del alto del símbolo.

**Símbolo**, 19u de ancho por 10u de alto:

- Cápsula con trazo de 1u y extremos redondos.
- Dos lentes del mismo tamaño: 5u de diámetro, con los centros a 9u uno del otro. Quedan
  a 1,5u del borde interior de la cápsula por arriba, por abajo y por los costados.
- El de la izquierda es lleno. El de la derecha es un aro con el mismo trazo que la
  cápsula (1u), así que adentro le queda un hueco de 3u.
- Puente de 0,65u de grosor con un punto de 1,8u de diámetro en el medio.

**Logo horizontal**: símbolo a la izquierda y "vr.ar" a la derecha.

- La palabra va en minúscula, Inter Display Bold (licencia libre OFL), con su kerning y el
  espaciado apenas cerrado (-0,035 em). El punto va en cian.
- La altura de la x de la palabra es 0,58 del alto del símbolo (5,8u) y queda centrada
  respecto del símbolo.
- Entre el símbolo y la palabra hay 2,8u.
- Mide 43,1u de ancho por 10u de alto.

**Aire alrededor**: como mínimo 5u (un lente) libres por cada lado.

**Tamaño mínimo**: el logo horizontal, 80 px de ancho en pantalla (así está en el
encabezado del sitio). Por debajo de 24 px de ancho va el favicon, que es una versión
dibujada aparte (ver abajo).

## Archivos

Todo lo de esta carpeta sale de `tools/gen-marca.py` (los SVG y la fuente del
encabezado) y de `tools/gen-marca-png.js` (los PNG). Si se toca una medida, se cambia en
`gen-marca.py` y se corren los dos:

```
python3 tools/gen-marca.py
node tools/gen-marca-png.js
```

(`gen-marca.py` necesita `pip install --user fonttools brotli uharfbuzz` y la fuente Inter
Display instalada en el sistema.)

### Originales (SVG)

| Archivo | Para qué |
|---|---|
| `simbolo.svg` | El símbolo en cian, sin fondo. También está en `assets/img/simbolo.svg`, que es el que usa el encabezado del sitio. |
| `simbolo-oscuro.svg` | El símbolo en azul noche, para fondos claros. |
| `simbolo-blanco.svg` | El símbolo en blanco, para fondos de color o fotos. |
| `icono-cuadrado.svg` | El símbolo sobre un cuadrado azul noche. |
| `logo-horizontal-fondo-oscuro.svg` | Símbolo cian, palabra blanca, punto cian. La versión principal. |
| `logo-horizontal-fondo-claro.svg` | Símbolo y palabra en azul noche, punto cian. |
| `logo-horizontal-blanco.svg` | Todo blanco. |
| `logo-horizontal-azul.svg` | Todo azul noche. |
| `favicon-16.svg` | La versión dibujada para 16 px: sin el punto del puente, trazos alineados a la grilla. Es `/favicon.svg`. |

En los logos horizontales la palabra está convertida en trazos: se ven igual en
cualquier compu, tenga o no la fuente.

### Para redes y correo (PNG, en `kit/`)

| Archivo | Tamaño | Dónde va |
|---|---|---|
| `perfil-400.png` | 400 × 400 | Foto de perfil de LinkedIn (es la misma que `docs/linkedin/logo-400.png`). LinkedIn la recorta en círculo; el símbolo entra entero. |
| `perfil-1080.png` | 1080 × 1080 | Foto de perfil donde pidan más resolución (Instagram, X, YouTube). |
| `logo-horizontal-fondo-oscuro.png` | 2000 × 753 | Logo con su fondo azul noche y el aire incluido. Presentaciones, documentos, publicaciones. |
| `logo-horizontal-fondo-claro.png` | 2000 × 753 | Lo mismo sobre blanco. |
| `logo-horizontal-transparente-para-fondo-oscuro.png` | 2000 × 464 | Sin fondo, para poner sobre algo oscuro. |
| `logo-horizontal-transparente-para-fondo-claro.png` | 2000 × 464 | Sin fondo, para poner sobre algo claro. |
| `logo-horizontal-blanco.png` / `-azul.png` | 2000 × 464 | Una sola tinta, sin fondo. Sobre fotos o para impresión. |
| `firma-correo.png` | 600 × 163 | Firma de correo. Se inserta a 200 px de ancho para que se vea nítida. |
| `simbolo-cian.png` / `-blanco.png` / `-azul.png` | 1000 × 526 | El símbolo solo, sin fondo. |

La portada de LinkedIn está en `docs/linkedin/` (`banner-1128x191.jpg` y
`banner-2256x382.jpg`).

### En el sitio

| Archivo | De dónde sale |
|---|---|
| Encabezado de todas las páginas | `assets/css/styles.css` (`.topbar-logo`): el símbolo va como imagen de fondo y la palabra con la fuente `assets/fonts/interdisplay-700-vrar.woff2` (1,5 KB, solo las letras de "vr.ar"). El HTML no cambió: sigue diciendo `VR<span>.</span>AR` y el estilo lo pasa a minúscula. |
| `apple-touch-icon.png` (180), `assets/img/logo-512.png` (el logo del schema) | `icono-cuadrado.svg` |
| `favicon.svg`, `favicon.ico` (16, 32 y 48), `favicon-48.png`, `favicon-96.png` | `favicon-16.svg`. Se generaron una vez a mano (Chromium + Pillow); no salen de los scripts. |
| `og-image.jpg` y `og-image-es.jpg` (la imagen para compartir de la home) | La foto de antes, con el logo horizontal nuevo a 30 px de alto en el lugar del "VR.AR" viejo. |

Lo único que quedó con la marca vieja son los íconos de la extensión de Chrome, que está
congelada.

## La lámina de Gemini

El 15/12 Gemini mandó una lámina de "especificaciones técnicas". Sirvió como guía, pero
sus números no coinciden con su propio dibujo, así que no se copiaron tal cual:

- Dice que la cápsula mide 24u × 11u (2,18 a 1); la dibujada mide 1,9 a 1.
- Dice que los lentes miden 3,2u; en el dibujo miden unos 5,5u.
- Dice que el hueco del aro mide 1u; en el dibujo es cerca de 0,6 del diámetro del aro.
- Para 16 px propone trazos de 2 px y lentes de 4 px: el aro quedaría casi lleno.

Lo que sí se tomó: los dos lentes del mismo tamaño, un solo grosor de trazo para la
cápsula y el aro, el blanco puro para la palabra, el aire alrededor y las proporciones
del logo horizontal (separación de unas 2,8u, altura de la x centrada en el símbolo).
Las medidas de arriba son las que valen.
