# Métricas — el registro con el que vamos a decidir

> Existe por una razón concreta: en noviembre vamos a revisar si el cambio de rumbo
> funcionó, y esa revisión no puede depender de la sensación que tengamos ese día.
> Anotar cinco números una vez por mes alcanza.

## Cómo se completa

El primer día de cada mes, cinco minutos:

| Dónde | Qué anotar |
|---|---|
| Panel de desarrollador de Chrome Web Store | **Usuarios semanales activos** de la extensión. Es el número que manda. |
| Chrome Web Store, ficha pública | Instalaciones totales y calificación, si aparece. |
| Google Search Console → Rendimiento, últimos 28 días | Impresiones y clics. |
| Cloudflare → Analytics | Visitas del mes (recordar que buena parte es tráfico de bots). |
| A ojo | Qué se hizo ese mes en difusión: posteos, respuestas, menciones. |

## La tabla

| Mes | Usuarios semanales | Instalaciones | Impresiones GSC | Clics GSC | Visitas | Qué se hizo |
|---|---|---|---|---|---|---|
| Jun 2026 (desde el 17) | — | — | 223 | 4 | | Sitio nuevo en Search Console. |
| Jul 2026 | — | — | 1.372 | 6 | | Guías nuevas y las primeras guías de fondo (cornerstones). |
| Ago 2026 | — | recién publicada | 1.015 | 3 | ~20/día | Extensión publicada (19/8) y traducida al inglés (23/8). Catálogo abierto, AdSense afuera, RSL. |
| Sep 2026 | 12 (al 30/9) | | 1.132 | 4 | | Nada: proyecto en pausa. El 22/9 todo el sitio salta de posición ~30 a ~12 sin cambios nuestros. |
| Oct 2026 | 19 (al 24/10) | | 3.968 | 40 | | Retomado el 24/10: rutina semanal (`docs/PILOTO.md`), Search Console por API, el catálogo JSON publicado (daba 404) y la guía de limpieza de lentes corregida (26/10). Plan del directorio. |
| Nov 2026 | 15 (al 7/12, ficha pública) | | 52.671 | 172 | | Quest 3 vs 3S con tabla (3/11) y PS5 al día (9/11): las dos pasaron de posición ~14 a ~9 y juntas suman casi 50.000 impresiones en los 28 días al 4/12. Guías nuevas de regalos (17/11) y Quest 2 (23/11). Primeras fichas del directorio. |

*Las celdas vacías no se inventan: se completan cuando hay dato.* Los números de
Search Console son del **mes calendario**, no de "últimos 28 días": de junio a
septiembre salen del export del 24/10, y desde octubre de la API (`node tools/gsc.mjs`
con la ventana del mes). Los usuarios de octubre son del 24/10, el último dato que
hubo: el 3/11 la tienda no abría desde el entorno. La extensión tenía 7 usuarios semanales el 24/9 y 20
el 23/10: creció sola, sin difusión. Pero por el propio criterio de abajo, todavía no
mide nada.

El salto del 22/9 se ve mejor por mes que por número suelto: de un mes antes a un mes
después, los clics pasaron de 2 a 29, la posición media de 43 a 12, y las impresiones
en las funciones de IA de Google de 19 a 356.

## Enlaces de otros sitios

La API de Search Console no da este dato: Daniel exporta el informe de Enlaces cada tres
meses. Lo que cuenta es la última fila: sitios que enlazan porque citan algo nuestro.

**Línea de base, 9/12/2026:** 89 páginas de 24 dominios, en tres grupos.

| Grupo | Dominios | Qué son |
|---|---|---|
| Difusión propia | Reddit (posts de Daniel de febrero y junio de 2026: r/virtualreality, r/OculusQuest, r/VRGaming, r/SteamVR, r/Pimax), Product Hunt, Chrome Web Store, directorios de herramientas (automatool, techbasedirectory, extpose, chrome-stats) | Sirven para que la gente llegue, pero casi todos son enlaces que Google no cuenta como voto. |
| Accidentales | Unos 15: sitios coreanos (concursos, una universidad, foros), dos filipinos de 2019 y 2023, perfiles de X | Escriben "VR.AR" como sigla y la página lo convierte en enlace. No tienen nada que ver con el sitio. |
| **Citas editoriales** | **0** | Ningún medio, blog o sitio cita una guía, el Finder o el catálogo. Es la señal que falta para pasar del puesto 9. |

## Bing y Copilot

Daniel exporta de Bing Webmaster Tools el resumen de búsqueda y el de **AI Performance**
(citas en las respuestas de Copilot y otros productos de Microsoft) cada tres meses,
junto con los Enlaces. Bing alimenta también buena parte de lo que encuentra ChatGPT.

**Línea de base, export del 14/12/2026** (14/9 al 12/12):

| Período | Citas en IA | Por día | Impresiones en Bing | Por día | Clics |
|---|---|---|---|---|---|
| 14/9 a 11/11 | 5 | 0,1 | 49 | 0,8 | 0 |
| 12/11 a 25/11 | 282 | 20 | 3.443 | 246 | 1 |
| 26/11 a 29/11 (Black Friday) | 1.851 | 463 | 444 | 111 | 0 |
| 30/11 a 12/12 | 142 | 11 | 1.519 | 117 | 7 |
| **Total** | **2.280** | | **5.455** | | **8** |

- Hasta el 11/11 Bing casi no mostraba el sitio. El 12/11 saltó a unas 250 impresiones
  diarias y empezaron las citas. Qué lo disparó no se sabe: la guía de PS5 (corregida
  el 9/11) no tiene ninguna cita, así que no fue eso.
- Nunca más de 6 páginas citadas por día: Copilot usa pocas páginas nuestras, pero las
  usa mucho. El pico de Black Friday es la guía de juegos, no la de regalos (que no
  tiene citas).
- Desde el 26/11 las impresiones bajaron a la mitad (de ~250 a ~115 por día).
- Bing trae poco tráfico directo: 8 clics en tres meses, contra unos 110 por semana de
  Google.

**Por página** (export del 14/12, mismo período):

| Página | Citas |
|---|---|
| guides/best-vr-games-2026 | 1.891 (83%) |
| guides/how-to-connect-quest-3-to-pc-wirelessly | 88 |
| guias/mejores-juegos-vr-2026 | 71 |
| guides/how-to-connect-quest-3-to-pc | 42 |
| guides/quest-3-battery-life | 39 |
| guides/what-you-need-for-pcvr | 35 |
| Home (EN) | 32 |
| guides/quest-2-end-of-support | 16 |
| guides/using-vr-with-glasses | 15 |
| Otras 8 (catálogo, lentes, hubs, versiones en español) | 38 |

**Consultas:** una sola aparece en el informe, "what are the best vr games of 2026",
con 1.844 citas a vr.ar: el **11,51% de todas las citas** que da Copilot para esa
consulta.

- Copilot cita sobre todo la guía de juegos y las guías prácticas (conectar a la PC,
  batería, qué hace falta para PCVR, anteojos recetados). Las comparaciones que mejor
  andan en Google (Quest 3 vs 3S, PS5) y la de regalos no tienen ninguna cita.
- "What you need for PCVR" tiene 35 citas aunque Google no la indexa.
- En Google, la guía de juegos en inglés también crece: 3.230 impresiones y 20 clics
  en los 28 días al 11/12, contra 481 y 11 en los 28 anteriores (posición 9,3). En
  español: 833 impresiones, 19 clics, posición 7,1.

## Qué significa cada resultado en noviembre

Esto se decide **ahora**, no en noviembre, para no interpretar los números a
conveniencia cuando estén.

- **Más de 1.000 usuarios semanales.** Funcionó. Ahí sí tiene sentido pensar en
  catálogo grande, en una segunda herramienta y, más adelante, en ingresos.
- **Entre 200 y 1.000.** Hay algo, pero lento. Se sigue, se amplía el catálogo con
  lo que la gente pidió, y se busca una segunda vía de difusión. Sin apuro.
- **Menos de 200 con difusión hecha de verdad.** La herramienta no le resuelve a
  nadie un problema lo bastante frecuente. No se insiste: el catálogo queda
  publicado y mantenido, y se prueba otra cosa. **Esto no sería un fracaso del
  proyecto**, sería el resultado de un experimento barato, que es exactamente para
  lo que se hizo.
- **Menos de 200 sin difusión hecha.** No mide nada. No se concluye nada.

## El plan hasta esa revisión

**Ahora (fines de agosto)**
- Subir la 2.2.1 cuando quieras: corrige los tres errores de datos. No urge.
- Empezar a participar en r/virtualreality, r/OculusQuest y r/PSVR. Sin mencionar
  vr.ar: solo respondiendo preguntas de compatibilidad, que es lo que sabemos.
  Dos o tres semanas de esto es lo que hace que el posteo no lo borren.

**Septiembre**
- Publicar el posteo (está escrito en `docs/DIFUSION.md`). Contestar todo el
  mismo día.
- Anotar los juegos que pidan. Esa lista es la próxima tanda del catálogo.
- Ampliar el catálogo con esos títulos, no con los que supongamos nosotros.

**Octubre**
- Segunda vía de difusión, según haya resultado la primera: Product Hunt, el
  pitch a Xataka que quedó pendiente, o los medios de VR en español del Nivel 2.
- Guía de regalos, si el tiempo alcanza. Es la única del año con estacionalidad.

**Noviembre**
- Completar la tabla y aplicar los criterios de arriba tal como están escritos.

## Lo que no vamos a medir

Ni posiciones en Google, ni impresiones como objetivo, ni ingresos por publicidad.
No porque no importen, sino porque para un sitio de este tamaño ya demostraron no
mover nada, y mirarlos todos los días fue una fuente de ruido y de desánimo.
