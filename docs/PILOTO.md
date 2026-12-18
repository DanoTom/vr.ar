# Piloto — cómo se opera vr.ar semana a semana

> En octubre de 2026 Daniel delegó la operación del sitio en un asistente de IA
> (Claude). Daniel decide lo estratégico; el asistente ejecuta, mide e informa. Este
> documento es el mandato: qué se hace cada semana, con qué límites y dónde queda
> registrado. Cualquier sesión que trabaje en el sitio lo lee primero, junto con
> `docs/ESTILO.md` y `docs/OPERACIONES.md`.

## Decisiones vigentes de Daniel

- **Publicar directo a `main`** el trabajo verificado (OPERACIONES §4), con el estilo de
  `docs/ESTILO.md`.
- **Cautela en la calidad, no en el ritmo.** Vale más un cambio bueno que cinco apurados.
  Desde el 9/12/2026 el proyecto deja de ser secundario: Daniel le dedica dos o tres
  horas por semana, con horizonte de un par de años, y se encarga de lo que necesita a
  una persona real (mandar correos, publicar en comunidades con su cuenta, decidir las
  piezas grandes). Las sesiones de lunes y jueves se aprovechan a fondo.
- **La meta del sitio** (9/12/2026): estar en el top 3 de los grupos de búsquedas donde
  ya competimos (comparaciones, compatibilidad, problemas comunes), en inglés y español,
  y ser la referencia en anteojos inteligentes cuando esa ola llegue. No se persiguen
  términos genéricos como "realidad virtual": son informativos, los responde la IA de
  Google y valen poco. Lo que sube todo son los enlaces de otros sitios, y esos se ganan
  con herramientas y datos propios.
- **El dominio se vende solo por US$ 20.000 o más.** Está a nombre de Daniel y vence el
  **13/01/2027**.
- **Si el sitio genera más de US$ 500 por mes de forma recurrente** (promociones pagas,
  anunciantes o acuerdos comerciales), la venta pasa a revisión: el sentido de vender, el
  precio y las condiciones. No se descarta, se reevalúa, porque sería la señal de que el
  proyecto puede sostenerse solo (Daniel, 7/12/2026). "Recurrente" se toma como tres
  meses seguidos por encima de ese número.
- **Sin publicidad**, desde agosto de 2026.
- **Dos géneros y una firma** (9/12/2026): las guías siguen como hasta ahora; las piezas
  hechas para que las citen (informe anual, guías base de sección, análisis) salen
  firmadas como **Dano**, con la pasada final de Daniel. Reglas en `docs/ESTILO.md`.
  Daniel no tiene visor ni anteojos; avisa si consigue alguno.
- **"Quiénes somos" no dice que no probamos los visores** (Daniel, 14/12/2026: es un
  punto débil y prefiere no remarcarlo). A cambio, ninguna página puede decir o dar a
  entender que los probamos; revisado el 14/12, ninguna lo hace.
- **Portadas con Gemini** (14/12/2026): las imágenes las genera Daniel con Gemini (Nano
  Banana 3), que da mejores resultados que Canva. El asistente escribe el prompt (3:2,
  sin logos ni texto) y se lo pide cuando una pieza está por salir; después la pasa a JPG
  según OPERACIONES §3. Canva queda como alternativa.
- **Guías y tests** (14/12/2026): las guías traen la gente desde Google; los tests
  ayudan a decidir. Cada test tiene su URL. La home sigue siendo el VR Finder, y el lugar
  del aviso de la extensión pasa a ser la puerta al test de anteojos. Los dos tests se
  derivan entre sí con un enlace, sin tocar la lógica del Finder. Llevar de las guías a
  los tests solo donde sirva al lector.
- **Directorio también en inglés** (15/12/2026): las mismas fichas de estudios de
  Latinoamérica y España, traducidas, para empresas de EE.UU., Canadá y el Reino Unido que
  buscan un estudio en su zona horaria. No se suman estudios de países de habla inglesa
  (ahí mandan Clutch y compañía). Se mide aparte; el criterio del 1/3 sigue siendo el de
  la página en español.
- **Página de LinkedIn de vr.ar** (15/12/2026): chica, de apoyo al directorio. La crea y
  la usa Daniel; el asistente prepara textos e imágenes (`docs/linkedin/README.md`).
  Creada el 16/12: linkedin.com/company/vr-ar-guias (`vr-ar` estaba tomada). Un
  post por mes más los hitos. Se evalúa el 1/3/2027.
- **Logo nuevo** (15/12/2026): el visor con un lente lleno (VR) y un aro (AR), generado
  por Daniel con Gemini y redibujado en SVG (`docs/marca/`). Ya está en los íconos del
  sitio, en el encabezado de todas las páginas, en la imagen para compartir de la home y
  en LinkedIn. Medidas, archivos y kit para redes en `docs/marca/README.md`.
- **Tres agregados al directorio** (17/12/2026, a partir de historias de cómo
  consiguieron sus primeros usuarios Cal AI, Lovable, Linear, DoorDash y otros):
  1. **Medir demanda real, no solo impresiones.** Las dos páginas tienen una caja "Ayuda
     para elegir": la empresa cuenta qué necesita a dano@vr.ar y le sugerimos dos o tres
     estudios. Daniel responde; el asistente arma la sugerencia. Cada consulta se anota
     en `docs/DIRECTORIO.md` y pesa más que las impresiones para decidir la fase 3.
  2. **Preguntarles a los que respondieron.** Un correo a Fyware y a Studio Soup con
     dos preguntas: de dónde les llegan los clientes y qué tendría que tener la lista
     para servirles. Es la única excepción a "no se le pide nada a nadie" de la fase 1,
     y solo con quien ya está hablando con Daniel. A Fyware se le adelantó a diciembre,
     porque el 17/12 ofreció ayuda ("si hay algo en lo que podamos apoyarles, cuenta con
     nosotros"); Studio Soup, el jueves 7/1.
  3. **Algo para compartir.** Cada aviso de ficha nueva lleva una imagen "Estudio
     verificado en vr.ar" (`docs/linkedin/estudio-verificado.html`). No se ofrece un
     sello con enlace para su web: eso es pedir un link, y queda para la fase 2.

## La rutina de cada lunes

1. **Ponerse al día.** Leer la bitácora de abajo y `docs/METRICAS.md`.
2. **Mirar los números.** `node tools/gsc.mjs 28 --out <scratchpad>/gsc` y
   `node tools/gsc.mjs 7`. Si falta la clave, decirlo en el informe y trabajar con el
   último export que haya pasado Daniel.
3. **Revisar el sitio vivo.** La home, el sitemap y cinco guías al azar responden 200;
   las URLs `.html` redirigen; el último deploy en Actions salió verde.
4. **Elegir una o dos acciones**, en este orden:
   1. Algo roto: técnico, enlaces, datos incorrectos.
   2. Páginas en posición 8–30 con impresiones reales. Mirar qué consultas las traen y
      mejorar la página para esa intención: título, descripción, la primera respuesta,
      lo que le falte. Es donde más clics hay por menos trabajo.
   3. Frescura: precios, fechas, productos nuevos (OPERACIONES §7).
   4. Enlaces internos hacia las páginas que están subiendo.
   5. Contenido nuevo, solo con evidencia de demanda (consultas reales en Search
      Console, o un hueco comprobable) y algo propio que aportar. Máximo dos pares nuevos
      por mes.

   Aparte de eso, mientras el directorio esté en fase 0 o 1, cada rutina suma fichas
   verificadas según `docs/DIRECTORIO.md`.
5. **Hacerlo bien.** Estilo según `docs/ESTILO.md`, verificación local según
   OPERACIONES §6, y el par EN/ES el mismo día.
6. **Publicar** a `main` y comprobarlo en el sitio vivo.
7. **Anotar en la bitácora** qué se cambió, por qué, qué se espera que pase y cuándo
   mirarlo.
8. **Informarle a Daniel, en español** (rioplatense, con voseo, como todo lo que se le
   escribe), corto. **Arranca con "Esta semana te toca"**: lo de la "Agenda de Daniel"
   que cae entre ese lunes y el domingo, con el día, el tiempo que lleva y dónde está el
   material; si no hay nada, se dice en una línea. Después, los números de la semana,
   qué se hizo y qué sigue. Lo que Daniel confirma que hizo se tacha de la agenda.
9. **Actualizar el Mapa de vr.ar**, la página privada de una pantalla donde Daniel ve en
   qué estamos sin tener que acordarse: https://claude.ai/artifact/MfSbf6aqFMhEJu6YBGsqTP.
   La fuente es `docs/mapa.html`. Se cambia la fecha, los números (clics de la última
   semana, el gráfico mensual cuando cierra un mes, la extensión), el estado de los tres
   frentes, las próximas fechas y "lo último que se hizo" (las cuatro entradas más
   nuevas). Se republica con el tool Artifact desde ese mismo archivo, o pasando la URL
   si es otra conversación.

**No se toca la misma página dos veces en menos de cuatro semanas**, salvo para corregir
un error. Google tarda en reaccionar, y si todo cambia todo el tiempo no hay forma de
saber qué funcionó.

**Durante el despliegue de un core update no se edita ninguna guía** (regla del
13/12/2026, aclarada el 14/12). Antes de editar, mirar el panel de estado de Google
(`curl -s https://status.search.google.com/incidents.json`). Un core update anunciado
que todavía no empezó no frena nada: las guías nuevas y las correcciones de errores
pueden salir antes. Mientras dura, se trabaja en lo que no es una guía (directorio,
datos, borradores) y lo demás espera a que termine.

## La sesión de los jueves (diciembre 2026 a febrero 2027)

Acordada con Daniel el 30/11/2026, porque el directorio es investigación pesada y los
lunes siempre pierde contra las guías. Es una tarea programada aparte ("vr.ar
directorio jueves", 8:39 hora de Argentina) que se desactiva sola después del
26/02/2027.

- **Un solo foco: el directorio.** No se tocan guías ni el resto del sitio, salvo los
  datos y las páginas del directorio. No se contacta a nadie, salvo el aviso de
  inclusión que Daniel manda por cada ficha publicada (desde el 15/12, ver
  `docs/correos-directorio.md`): el jueves que se publica una ficha, se suma su
  borrador a ese archivo y se genera su imagen "Estudio verificado" para adjuntar
  (`docs/linkedin/README.md`, sección 5).
- **Meta:** todas las fichas que se puedan verificar bien antes de la decisión del
  1/3/2027 (`docs/DIRECTORIO.md`). Al ritmo de diciembre, unas 50 o 60; la meta de 100
  quedó corta de tiempo y se corrigió el 7/12.
- **Cómo:** buscar fuentes con proyectos fechados (premios, festivales, asociaciones;
  prioridad México, Colombia y Chile), revisar la web de cada estudio y registrar en
  `data/estudios-xr/candidatos.json` los verificados, descartados y pendientes, con su
  evidencia. La búsqueda web, con moderación: ya se tocó el límite de gasto una vez.
- **Primero, los que pidieron entrar y quedaron pendientes** (en `candidatos.json`, los
  que dicen "Pidió figurar"): mirar si ya muestran un proyecto fechado. Binarybox avisó
  el 18/12 que está actualizando su sección de proyectos.
- **Cierre corto:** una línea en la bitácora, el número del directorio actualizado en el
  mapa, y dos o tres líneas para Daniel. Si la "Agenda de Daniel" tiene algo para ese
  día, el cierre arranca por ahí. Los avisos de fichas nuevas publicadas entre el 24/12
  y el 6/1 no se mandan en las fiestas: se juntan para el jueves 7/1.
- Si una semana hay pocos tokens, se saltea.

## Lo que necesita el OK de Daniel

- Cambiar la lógica del Finder (con el plan de `docs/FINDER-AJUSTE.md`).
- Sumar cualquier forma de monetización: afiliados nuevos, publicidad, patrocinios.
- Mandarle mensajes a terceros. El asistente deja borradores; los envía Daniel.
- Gastar plata o contratar servicios.
- Tocar DNS, Cloudflare, NIC Argentina o cualquier cuenta a nombre de Daniel. Excepción
  autorizada el 28/11/2026: generar imágenes de portada con el Canva de Daniel (desde el
  14/12 las hace él con Gemini; Canva queda como alternativa).
- Todo lo que tenga que ver con la venta del dominio, más allá de investigar y preparar
  material.

## Agenda de Daniel

Lo que le toca a Daniel, por fecha. El informe del lunes arranca con lo de esa semana y
el cierre del jueves con lo de ese día; los días que no son lunes ni jueves llega un
recordatorio aparte esa mañana. Lo hecho se marca acá y se saca del mapa.

| Cuándo | Qué | Tiempo | Material |
|---|---|---|---|
| ~~Antes del 23/12/2026~~ **Hecho el 17/12** | **Responderle a Fyware** (al correo del 17/12 en que ofrece ayuda) con las dos preguntas y su imagen en español e inglés. | 10 min | Borrador en el chat del 17/12; base en `docs/correos-directorio.md` ("Preguntas a los que respondieron"); imágenes en `docs/linkedin/estudios/` |
| Viernes 18/12/2026 | ~~Responderle a CamOn, a Binarybox y a la consulta del 17/12, y publicar el post corto de LinkedIn que anuncia a CamOn~~ **Hecho el 18/12.** El post en inglés sigue el martes 5/1. | 10 min | `docs/correos-directorio.md` ("Pedidos para figurar"); `docs/linkedin/README.md`, sección 6 |
| Lunes 21/12/2026 | **Revisar las preguntas y la lógica del test de anteojos** antes de que se construya en enero. | 20–30 min | Informe del lunes |
| Antes del 31/12/2026 | **Renovar el dominio en NIC Argentina.** Vence el 13/01/2027; en el período de gracia no se puede transferir. | 10 min | — |
| Martes 5/1/2027 | **Segundo post de LinkedIn** (en inglés) y, ese mismo día, **activar el mes gratis de Premium**. Avisar al asistente la fecha de activación para agendar la cancelación. | 20 min | `docs/linkedin/README.md`, secciones 3 y 4 |
| Jueves 7/1/2027 | **Correo a Studio Soup** con las dos preguntas y su imagen, y **avisos de los estudios nuevos** que hayan entrado desde el 24/12, cada uno con su imagen. El asistente regenera las imágenes ese día, porque el total de estudios cambia. | 20–40 min | `docs/correos-directorio.md` |
| Tres días antes de que termine el mes de Premium (hacia el 2/2/2027) | **Cancelar Premium.** El recordatorio se agenda cuando Daniel avise que lo activó. | 5 min | — |
| 1/3/2027 | **Decidir el paso de fase del directorio** con el informe del asistente (impresiones y consultas). Ese día también se retoma, si Daniel quiere, si suma vr.ar a su perfil de LinkedIn (charla del 17/12; por escalones: primero solo como experiencia). | 15 min | `docs/DIRECTORIO.md` |
| Abril 2027 | **Informe de estudios XR:** unos 30 correos a medios y universidades. | — | Se prepara antes |
| Cuando pase | **Pasarle al asistente** cualquier consulta de una empresa que busque estudio y lo que respondan los estudios. La respuesta a una consulta sale en uno o dos días hábiles. | — | `docs/DIRECTORIO.md`, "Consultas de empresas" |

## Fechas que vigila la rutina

| Cuándo | Qué |
|---|---|
| Primer lunes de cada mes | Completar la fila del mes en `docs/METRICAS.md`. Los usuarios de la extensión se leen de la ficha pública de la tienda; no hace falta pedirle el CSV a Daniel. |
| Noviembre 2026 | Revisión de noviembre (criterios en `docs/METRICAS.md`) y contenido de regalos (`docs/BRIEFS.md`). |
| Desde el 1/12/2026 | Recordarle a Daniel que renueve el dominio antes del 13/01/2027. Mientras corre el período de gracia, NIC no permite transferirlo: si hay una venta en curso, es crítico. |
| Reemplazado el 14/12 | **Imágenes con Canva** (pedido del 28/11): ahora las portadas las hace Daniel con Gemini; ver "Decisiones vigentes". La prueba con Canva está en la bitácora del 30/11. |
| Hecho el 30/11 | Actualizar los precios de la guía de regalos con las ofertas reales de Black Friday (27/11). Revisar con `node tools/gsc-inspect.mjs --sitemaps <url>` si Google ya indexó la guía de regalos y la de la Quest 2. |
| Jueves 10/12/2026 | **Directorio en línea, versión mínima.** Una sola página en español con las fichas verificadas, ordenadas por país dentro de la misma página. Página propia por país recién cuando un país sume cinco estudios. Con su archivo de datos legible por máquina, en el sitemap y enlazada desde el sitio. Si el 10/12 no alcanza, se termina el lunes 14. |
| Martes 15/12/2026 | **Daniel manda los 11 avisos de inclusión del directorio** (`docs/correos-directorio.md`, ya personalizados). El motivo es que revisen su ficha, no pedir un enlace. Las respuestas, correcciones y enlaces se anotan en el registro de ese archivo. |
| Hecho el 14/12 | **Publicar la guía de anteojos** y corregir las guías de realidad aumentada y de VR vs AR en los dos idiomas (ver bitácora). |
| Lunes 21/12/2026 | **Enlaces al directorio en inglés** desde las tres guías en inglés que equivalen a las españolas que ya enlazan `/estudios-xr/` (qué es la realidad virtual, qué es la realidad aumentada, VR vs AR), con el mismo criterio: una mención en contexto, no un bloque. Es tocar guías: solo si el core update de diciembre no está en despliegue. |
| Martes 5/1/2027 | **LinkedIn:** Daniel publica el segundo post (en inglés, listo en `docs/linkedin/README.md`) y ese mismo día activa la prueba gratis de un mes de Premium de página. La cancela antes de que termine el mes (recordatorio agendado por el asistente). Ese día a la mañana le llega un recordatorio aparte. |
| Diciembre (Fyware) y jueves 7/1/2027 (Studio Soup) | **Preguntas a los que respondieron:** Daniel manda el borrador de `docs/correos-directorio.md` ("Preguntas a los que respondieron"), como respuesta en el hilo de cada uno, con su imagen adjunta. Las respuestas se anotan en el registro de ese archivo. Ver "Agenda de Daniel". |
| Jueves 24/12/2026 | Se retoma la **verificación de candidatos** (`data/estudios-xr/candidatos.json`; prioridad México, Colombia y Chile). Cada ficha nueva entra en los dos idiomas. |
| Lunes 21/12/2026 | **Test de anteojos: preguntas y lógica** para que Daniel las revise (adelantado el 14/12 a pedido suyo). Va con la lista de modelos del archivo de datos. Antes de escribirlas, sacar con Serper las preguntas relacionadas ("Otras preguntas de los usuarios" y búsquedas relacionadas) de cuatro o cinco búsquedas de compra de anteojos, en inglés y español: son las preguntas que la gente se hace de verdad en el camino a comprar, y sirven para el test y para ver qué le falta a la guía. Con su OK se construye en enero. |
| Lunes 21/12/2026 | **Precios del Finder antes del 31/12:** los 7 `data/headsets/*.json` tienen `valid_until` 2026-12-31 (sale como `priceValidUntil` en el schema de la home). Verificar cada precio, actualizar la fecha y regenerar con `build.py`. La home no es una guía, así que no la frena el core update. |
| Enero 2027 | **Visores nuevos:** confirmar si Valve Steam Frame, Samsung Galaxy XR y Pimax Dream Air están a la venta y a qué precio. Si alguno cambia la recomendación para un perfil, propuesta según `docs/FINDER-AJUSTE.md` (necesita el OK de Daniel). Hoy Steam Frame aparece en 2 páginas; los otros dos, en ninguna. |
| Hecho el 14/12 (ver bitácora) | **Comprobar el acceso de los rastreadores de IA:** que `https://vr.ar/robots.txt` sea el del repositorio (sin el bloque "Cloudflare Managed content") y que PerplexityBot, GPTBot y ClaudeBot reciban 200 (`curl -A`). Al 14/12 Cloudflare los bloqueaba con 403 y agregaba `Disallow` para Google-Extended, que deja al sitio fuera de las respuestas de la app de Gemini. Contradice ESTRATEGIA ("no se bloquea a los crawlers de IA"). |
| Ya existe desde el 27/7/2026 | **IndexNow:** `.github/workflows/indexnow.yml` avisa a Bing cada `.html` que cambia en un push a `main` (el 14/12 mandó las 8 URLs de la guía de anteojos y Bing respondió 200). El 14/12 se anotó por error como tarea nueva; no hay nada que hacer. |
| Enero 2027 | **Reescribir "What you need for PCVR"** (EN): Google la rastreó y no la indexa. 747 palabras, de junio, título genérico. Antes, mirar la primera página de Google. Copilot la cita (35 veces): la reescritura no le saca lo que ya responde. |
| Jueves 17/12/2026 | **Directorio en inglés** (OK de Daniel del 15/12; esa semana va antes que verificar estudios nuevos). Antes, la primera página de "vr development company latin america", "nearshore vr development" y "xr studios latin america" (Serper, EE.UU.) para elegir URL y título. Las fichas en inglés salen del mismo `data/estudios-xr.json` (campos en inglés al lado de los de español) y las genera `gen-directorio.mjs`, en par con hreflang con `/estudios-xr/`. Sumar al sitemap, al hub `guides/`, a `llms.txt` (sacar el "Spanish only") y la misma imagen para compartir. Desde entonces, cada ficha nueva se publica en los dos idiomas. La página en inglés lleva el mismo `publisher` con el `sameAs` de LinkedIn que la española. Al final, redactar el segundo post de LinkedIn, en inglés, con la URL nueva (`docs/linkedin/README.md`, sección 3). El primero, en español, ya quedó listo el 16/12 y Daniel lo publica el 17 a la mañana. **Hecho el 17/12.** |
| Jueves 17/12/2026 | **Título del directorio:** mirar la primera página de "empresas de realidad virtual", "estudios de realidad virtual" y "agencias de realidad aumentada" (Serper, España, México y Argentina) y decidir si el título suma "empresas". Si Iralta pidió otro proyecto, cambiarlo. **Hecho el 17/12.** |
| Antes de cualquier negociación del dominio | **Cómo se transfiere un `.ar` a un comprador del exterior** (NIC Argentina): requisitos, plazos y si el período de gracia frena una transferencia. Solo investigar. |
| Lunes 28/12/2026 | **Quest 3 vs 3S: selector "¿3 o 3S?"** dentro de la guía, en inglés y español: tres o cuatro preguntas con la lógica del Finder que terminan en una recomendación. Es lo que no tiene ninguno de los primeros resultados. Con título y descripción revisados: la descripción promete lo que el resultado de Google no puede dar (el selector, la tabla, el detalle del IPD) en vez de adelantar el veredicto. Punto de partida (28 días al 11/12): 51.750 impresiones, 63 clics, 0,12% de CTR, posición 8,6. Se mide el 25/1, junto con el título nuevo de la home ("VR Headset Quiz", cambiado el 14/12). No se promete que suba la posición; sí que la página sea más útil que las de arriba. Si el core update de diciembre está en despliegue, espera a que termine. |
| Primer lunes de enero sin core update en despliegue | Renovar las guías "(2026)" (OPERACIONES §7). **Primero, la guía de juegos** (EN/ES): es el 83% de las citas de Copilot, el 11,5% de todo lo que Copilot cita para "what are the best vr games of 2026", y en Google pasó de 481 a 3.230 impresiones en 28 días. La lista es de junio. Antes de tocarla: primera página de "best vr games 2027" y decidir la URL. El slug lleva el año (`best-vr-games-2026`); lo que hay que evaluar es pasarla una sola vez a una URL sin año con redirección 301, para no repetir el problema cada enero. |
| Enero 2027 | **Antes de decidir sobre afiliados:** medir cuánta gente hace clic en los botones de compra que ya tienen las guías, sin monetizar nada. Cómo medirlo se resuelve sin tocar Cloudflare; si no hay forma, se le pregunta a Daniel. Opción vista el 14/12: una función de Cloudflare Pages en `/go/<producto>` que suma un contador por producto (sin IP, sin cookies) y redirige; necesita que Daniel cree el almacenamiento en Cloudflare. Con ese número se comparan los dos caminos el 1/3. |
| Congelado el 7/12/2026 | **Extensión de Chrome:** sigue publicada y andando, pero no se le dedica más tiempo (15 usuarios). Se descarta revisar los 90 juegos del catálogo para separar la Quest 2 de la Quest 3; solo se corrige un error puntual si alguien lo reporta. |
| Cada tres meses (próximo: marzo 2027) | Pedirle a Daniel el export de **Enlaces** de Search Console (la API no lo da) y compararlo con la línea de base del 9/12 en `docs/METRICAS.md`. En la misma tanda, el informe **AI Performance** de Bing Webmaster Tools (citas en Copilot y consultas). |
| Abril 2027 | **Informe de estudios XR en Iberoamérica**, con los datos del directorio (por ejemplo, cuántos de los estudios que aparecen en notas y listados ya no existen o no hacen XR). Es la primera prueba de distribución: el asistente arma la lista y los borradores, Daniel manda unos 30 correos a medios, newsletters y universidades. **Criterio fijado antes:** si salen al menos cinco enlaces o menciones reales en seis semanas, la distribución funciona y se repite con cada pieza grande; si no, se cambia el enfoque antes de invertir más. |

## Novedades y contenido nuevo

**No hacemos noticias.** Competir en velocidad con UploadVR o Road to VR está perdido, y
una noticia deja de buscarse en una semana. Lo que sí hacemos es la guía que responde
**qué le cambia a la gente** una novedad: eso se sigue buscando durante meses, y es lo
que el sitio hace mejor. La guía se actualiza cuando cambian los datos.

Cola, en orden (máximo dos pares nuevos por mes):

| Cuándo | Guía | Por qué ahora |
|---|---|---|
| Hecha el 23/11/2026 | **Qué pasa con la Quest 2** (y si conviene comprarla usada) | Meta cerró las funciones nuevas: la última actualización con funciones, v2.13, sale entre enero y marzo de 2027, y las de seguridad siguen hasta diciembre de 2027. Los juegos instalados siguen andando; desde diciembre de 2027 no se publican apps nuevas para ella. Mucha gente en Latinoamérica tiene una o la compra usada, y la confusión ("ya no tiene soporte") es grande. Fuentes: páginas de ayuda y de seguridad de Meta y su blog de desarrolladores. |
| Hecha el 17/11/2026 | **Qué visor regalar** (brief 6 de `docs/BRIEFS.md`) | Black Friday y Navidad. Es la única guía del año con temporada. |
| Hecha el 14/12/2026 | **Qué tipo de anteojos inteligentes te conviene**, en inglés y español. Borrador en el documento editable https://claude.ai/artifact/PXTV7V6FZtxu6iEx9mMQ6d (manda) y copia en `docs/borradores/anteojos-inteligentes.md`. Slugs: `guias/anteojos-inteligentes.html` y `guides/types-of-smart-glasses.html` | Los tres tipos (sin pantalla, con pantalla virtual grande, con pantalla en el lente), qué hace cada uno, precios con fecha y, en español, qué llega a Latinoamérica. Base de toda la sección. Reemplaza la guía solo en español: la excepción del 7/12 quedó sin efecto el 9/12. Daniel la aprobó sin cambios; portada hecha por él con Gemini. |
| Diciembre 2026, antes del test | **Datos abiertos de anteojos** (`data/`, como el catálogo de juegos) | Unos 15 modelos con especificaciones del fabricante, precio con fecha, peso, compatibilidad y países donde se venden. Base del finder y algo que otros pueden citar. No cuenta como par de guías. Cada dato con su fuente y su fecha de verificación desde el principio (`source_url`, `verified_at`), para que se pueda citar. |
| Enero 2027 (adelantado el 14/12 a pedido de Daniel) | **Finder de anteojos**, en inglés y español | El 9/12 no encontramos ninguno independiente; el 14/12 aparecieron dos en la primera página de "smart glasses quiz" (ar-xr.com e iDevice, este último con productos que no están a la venta). Ninguno tiene en cuenta el país. Reutiliza el motor del VR Finder. **Antes de construirlo, Daniel revisa las preguntas y la lógica** (el 21/12). En la home ocupa el lugar del aviso de la extensión; ver "Guías y tests" en Decisiones vigentes. Que el resultado tenga una URL que se pueda compartir, con un texto que explique la elección y sus límites. |
| Febrero 2027, antes del lanzamiento | **Meta VR Glasses** | Salen en la primavera boreal de 2027 (unos US$ 1.300). Son un visor de VR con forma de anteojos: el puente entre las dos secciones. **En inglés y español**, enlazada con el finder. |
| Después | Comparaciones entre modelos de anteojos | Según lo que muestre Search Console. |

## Accesos

| Acceso | Para qué | Estado |
|---|---|---|
| GitHub `DanoTom/vr.ar` | todo el trabajo en el sitio | activo |
| Red del entorno | comprobar el sitio vivo, la tienda y las webs de los estudios del directorio | acceso completo desde el 3/11/2026. Antes estaba limitada a una lista de dominios, que se perdió una vez: si algo vuelve a dar 403 en el proxy ("policy denial"), es la red y lo resuelve Daniel en la configuración del entorno. Clutch da 403 por su cuenta, porque bloquea robots. |
| Search Console por API | `tools/gsc.mjs`, lee la variable `GSC_SERVICE_ACCOUNT_JSON` (el JSON en base64, en una sola línea) | activo desde el 24/10/2026 (propiedad `sc-domain:vr.ar`). Una sesión ve la variable solo si arrancó después de que se cargó. |
| Chrome Web Store, ficha pública | usuarios de la extensión y versión publicada | activo desde el 26/10/2026. El número de "usuarios" de la ficha coincide con los usuarios semanales del panel (19 en los dos al 24/10). El panel, con el detalle por país e idioma, sigue siendo de Daniel. |

La clave de Search Console es de una cuenta de servicio con permiso **Restringido**
(solo lectura). Vive en la configuración del entorno, nunca en el repositorio ni en el
chat.

## Bitácora

Lo más nuevo arriba. Una entrada por semana.

### 2026-12-18 — Binarybox pide entrar; queda pendiente. Post de CamOn

- Binarybox Studios (Santander, desde 2015) escribió a las 6:23 después de ver el
  listado en la web: segundo estudio que pide figurar en dos días, este sin pasar por
  LinkedIn. Web activa, pero ningún proyecto fechado de los últimos 24 meses: el
  portafolio es de 2023 y 2024 (sitemap) y Twinverse, su plataforma de gemelos
  digitales, no muestra clientes ni fecha. Dos búsquedas (US$ 0,0006) no encontraron
  nada fechado afuera de su web. Queda como candidato y se le pide un proyecto; si lo
  manda y cumple, entra. El criterio no se afloja porque el estudio haya escrito: es lo
  que le da valor a la lista.
- Daniel publicó el post que anuncia a CamOn, con su imagen y el enlace a la ficha en
  el texto (LinkedIn lo acorta a lnkd.in y se puede tocar igual). Etiqueta a la página
  de CamOn ("CamOn XR Tech"). Quedó como regla que el enlace va en el texto y no en el
  primer comentario (`docs/linkedin/README.md`, sección 4).
- La primera consulta no era de una empresa: es un investigador de formación con
  tecnologías inmersivas, en etapa de exploración, que creyó que vr.ar trabaja con los
  estudios. Se le aclara qué es el sitio y se le pasan los tres estudios con más
  capacitación. Queda anotada, pero no cuenta como demanda para el 1/3 (regla nueva,
  paso 6 de "Consultas de empresas" en `docs/DIRECTORIO.md`). Si otra consulta vuelve a
  leer el sitio como una agencia, revisar el texto de la caja.
- **TresSesenta** (Córdoba, video 360° y realidad aumentada, desde 2013) pidió figurar
  por mensaje a la página de LinkedIn: tercer estudio en dos días. Web activa, pero
  ningún trabajo tiene fecha (Renault, Newell's, el Kempes, Turismo Chubut, entre
  otros), y dos búsquedas (US$ 0,0006) no encontraron nada fechado. Queda como
  candidato y se le pide un proyecto, igual que a Binarybox. Daniel le respondió el
  mismo 18/12, por el mensaje de LinkedIn.
- A la primera consulta se le respondió el mismo 18/12; agradeció y cerró (usa Ludus
  para capacitar desde antes de la pandemia).
- Binarybox respondió que está actualizando la sección de proyectos de su web y avisa
  cuando esté. Las sesiones de los jueves miran si ya se actualizó.

### 2026-12-17 (noche) — primer estudio que pide entrar; primera consulta

- **CamOn** (Buenos Aires, con oficinas en Madrid y Ciudad de México) escribió para
  figurar después de ver el post de LinkedIn. Cumple: caso de Pringles y Netflix de
  octubre de 2025, que según su web fue finalista de los Auggie Awards 2026 (la lista
  oficial no apareció en una búsqueda, US$ 0,0003; en la ficha va como "según el
  estudio"). Publicado en los dos idiomas: 12 estudios, 27 revisados. El párrafo de
  "cómo se arma" ahora suma "pedidos de los propios estudios" a las fuentes.
- **Primera consulta, posiblemente por la caja:** una persona pidió un WhatsApp para
  hacer consultas sobre estudios de VR, una hora y media después de publicar la caja.
  Se le responde por correo pidiendo qué necesita (registro en `docs/DIRECTORIO.md`).
- El post en inglés de enero y las imágenes de Studio Soup ya dicen 12. El post corto
  que anuncia a CamOn quedó en `docs/linkedin/README.md`, sección 6.
- Lo que muestra: el post de LinkedIn trajo un estudio en el día. Es el primer dato de
  que la página sirve para algo más que verse.

### 2026-12-17 (noche, más tarde) — Fyware ofrece ayuda; agenda de Daniel

- Fyware respondió que está todo en orden y ofreció apoyo ("si hay algo en lo que
  podamos apoyarles desde Fyware, cuenta con nosotros"). Se aprovecha para mandarles ya
  las dos preguntas, en vez de esperar a enero.
- Daniel pidió tener todo con fechas y que se le avise el día. Nueva sección "Agenda de
  Daniel"; el informe del lunes y el cierre del jueves arrancan por ahí, y el martes 5/1
  llega un recordatorio aparte (tarea programada de una vez, `trig_01CHidqs9azdSdtRJnLpLRcc`,
  8:31 hora de Argentina; antes de avisar, revisa que el post en inglés tenga el número
  de estudios al día).
- Los avisos de fichas nuevas de las fiestas se juntan para el jueves 7/1.
- Daniel le mandó a Fyware las dos preguntas con sus imágenes el mismo 17/12.

### 2026-12-17 (noche) — lo que nos dejan los primeros 1.000 usuarios de otros

- Daniel compartió ocho historias de fundadores (Cal AI, Lovable, Cursor, Linear,
  Discord, Tinder, DoorDash, Airbnb) sobre cómo consiguieron sus primeros usuarios.
  Lectura: la mayoría no aplica (eran productos que se contagian entre usuarios, con
  inversión y equipos completos; vr.ar vive de Google), pero tres ideas sí. Daniel dio
  el OK a las tres (ver Decisiones vigentes).
- Hecho: caja "Ayuda para elegir" en `/estudios-xr/` y `/xr-studios/` (antes del listado,
  con asunto prearmado en el correo para contarlas); molde de imagen por estudio, en
  español e inglés, que sale de `data/estudios-xr.json`; borradores de la respuesta a
  una consulta y del correo de enero a Fyware y Studio Soup.
- Dato: respondieron 2 de 11 avisos (18%), arriba del 15% que se fijó para la fase 2.
  Muestra chica y otro mensaje, pero va bien.

### 2026-12-17 (tarde) — primer post de LinkedIn

- Daniel publicó el primer post (en español, con la imagen de los 11 estudios) e invitó
  a seguir la página a unas 50 personas de su red vinculadas a la tecnología (el cupo que
  tenía).
- Fyware mandó sus propios enlaces con UTM para la ficha en inglés; puestos ese día.
- LinkedIn le ofreció a Daniel un mes gratis de Premium de página. Se usa en enero, con
  el segundo post (ver Fechas y `docs/linkedin/README.md`).

### 2026-12-17 — directorio en inglés y título en español

- Sesión del jueves dedicada al directorio en inglés, como estaba acordado; la
  verificación de candidatos se retoma el 24/12.
- `/xr-studios/` en línea: "VR and AR development studios in Latin America and Spain".
  Las 11 fichas traducidas en `data/estudios-xr.json` (campos `_en` al lado de los de
  español) y `tools/gen-directorio.mjs` arma las dos páginas. Enlaces a la web y al
  proyecto en inglés cuando el estudio los tiene (8 de 11 proyectos, 10 de 11 webs);
  los que solo están en español se marcan "(in Spanish)". A Fyware, en inglés, con los
  mismos parámetros UTM que pidieron. Un párrafo para empresas de EE.UU., Canadá y el
  Reino Unido con los husos horarios. hreflang entre las dos páginas, sitemap, tarjeta
  "For businesses" en `guides/` y `llms.txt` sin el "Spanish only". URL y título
  elegidos con la primera página que ya se había mirado el 15/12 (Clutch y similares
  arriba); no hizo falta volver a buscar.
- Título en español: de "Estudios de…" a "Empresas de realidad virtual y aumentada en
  Latinoamérica y España", también en la descripción, el schema, el JSON y la tarjeta
  de `guias/`. En España, México y Argentina, "estudios de realidad virtual" devuelve
  cursos e investigación; "empresas de realidad virtual" devuelve estudios, rankings y
  directorios (Serper, 9 consultas, US$ 0,0027). Search Console: 21 impresiones desde
  el 10/12, una de ellas de "empresas de realidad virtual".
- Segundo post de LinkedIn, en inglés, redactado en `docs/linkedin/README.md`.

### 2026-12-16 — LinkedIn creado

- Daniel armó la página: linkedin.com/company/vr-ar-guias (`vr-ar` estaba tomada).
  Revisada la versión pública: logo, portada, eslogan en inglés y en español,
  descripción, especialidades, fundación 2025. Figura "2-10 empleados".
- Sumada al sitio: `sameAs` de la organización en la home (EN y ES), en `about.html` y
  en la página del directorio, más un enlace visible en el directorio ("Cada estudio que
  entra se anuncia en la página de vr.ar en LinkedIn").
- Correos: sin respuestas nuevas. Daniel ya les contestó a Fyware y a Studio Soup.
- Primer post de LinkedIn listo para el 17 a la mañana: en español, con imagen
  (`docs/linkedin/post-01-directorio.jpg`, sale de un HTML con las fuentes y el logo del
  sitio vía `tools/gen-linkedin-post.js`). No espera a la versión en inglés del
  directorio, que tiene su propio post en inglés. Daniel ya corrigió la descripción en
  inglés de la página.
- Invitaciones a seguir la página: sí, después del primer post y solo a contactos del
  sector.

### 2026-12-15 (noche) — medidas del logo, kit para redes y encabezado

- Gemini mandó una lámina de especificaciones técnicas. Sus números no coinciden con su
  propio dibujo (cápsula, lentes y hueco del aro), así que se tomó como guía y no al pie
  de la letra. Se adoptó lo que servía: los dos lentes del mismo tamaño y el aro con el
  mismo trazo que la cápsula. Detalle en `docs/marca/README.md`.
- Medidas fijadas en `tools/gen-marca.py`, que arma los SVG (símbolo en tres colores,
  ícono cuadrado, logo horizontal en cuatro versiones, la palabra convertida en trazos)
  y la fuente del encabezado. `tools/gen-marca-png.js` arma los PNG: kit para redes en
  `docs/marca/kit/` (perfil 400 y 1080, logo horizontal con y sin fondo, firma de
  correo, símbolo solo), más `apple-touch-icon.png`, `logo-512.png` y el logo de
  LinkedIn. El favicon dibujado para 16 px no cambió.
- Encabezado: el "VR.AR" en Orbitron pasó a símbolo + "vr.ar" en Inter Display Bold en
  las 49 páginas, solo con CSS (`.topbar-logo` y una fuente de 1,5 KB). El HTML no se
  tocó. Mide 79 × 21 px; probado en escritorio y a 390 px.
- `og-image.jpg` y `og-image-es.jpg`: el "VR.AR" viejo reemplazado por el logo nuevo.
  LinkedIn, WhatsApp y X guardan la imagen vieja un tiempo.

### 2026-12-15 (noche) — logo nuevo

- Daniel propuso renovar el logo antes de salir a LinkedIn. Prompt del asistente;
  Gemini dio un sistema con símbolo, palabra "vr.ar" en minúscula, tres variantes y
  versiones de un color. Se eligió la principal (= variante 1). Las variantes 2 y 3
  rompen la idea (el lente lleno pasa a ser aro, o al revés).
- Gemini lo entregó como imagen; se redibujó en SVG. Su "favicon de 16 px" era
  decorativo: a 16 px el símbolo escalado se empasta, así que se dibujó una versión
  propia para 16 (sin el punto del puente, trazos en la grilla), que a 32 también se ve
  mejor que la anterior.
- Reemplazados: `favicon.svg`, `favicon.ico` (16, 32 y 48; antes solo 48),
  `favicon-48.png`, `favicon-96.png`, `apple-touch-icon.png`, `assets/img/logo-512.png`
  (logo del schema) y `docs/linkedin/logo-400.png`. Fuentes y reglas en `docs/marca/`.
- Segundo paso (encabezado y `og-image.jpg`): hecho, ver la entrada de arriba.

### 2026-12-15 (noche) — página de LinkedIn

- Daniel preguntó si conviene un LinkedIn. Recomendación aceptada: una página de empresa
  chica, de apoyo al directorio (los estudios tienen algo para etiquetar, un perfil
  oficial del sitio que no es personal, difusión del informe de abril). No trae tráfico
  propio ni ayuda al posicionamiento por sí sola.
- Kit en `docs/linkedin/`: pasos para crearla, eslogan y descripción en español e
  inglés, logo cuadrado (`logo-400.png`), portada recortada de la imagen de Gemini del
  directorio, el primer post para el jueves 17 y la página de LinkedIn de cada uno de
  los 11 estudios para etiquetarlos (Serper, 3 consultas, US$ 0,0009).
- Cuando Daniel pase la URL: sumarla al `sameAs` de la organización y a la página del
  directorio.

### 2026-12-15 (tarde) — primeras respuestas al aviso del directorio

- Respondieron 2 de 11 el mismo día (18%). Es temprano para concluir; el 15% de
  `DIRECTORIO.md` es el criterio de la fase 2, en marzo.
- **Fyware** (marketing): la ficha está bien y pidió los dos enlaces con parámetros UTM,
  para medir lo que les llega desde vr.ar. Hecho: `gen-directorio.mjs` usa `web_enlace`
  y `proyecto.url_enlace` solo en los enlaces visibles; el schema y los datos abiertos
  siguen con la URL limpia. Que quieran medirlo es buena señal para la fase 3. Para la
  versión en inglés del jueves: su sitio en inglés es la raíz (`fyware.com/`) y el caso,
  `/cases/crane-operator-training-simulator`; en la respuesta se les pregunta qué
  enlaces quieren ahí.
- **Studio Soup** (el director): agradece y avisa cuando publiquen un proyecto
  "location based". Cuando llegue, se verifica y se decide si reemplaza al de la ficha.
- Borradores de respuesta para Daniel, en el chat (llevan nombres; no van al repo, que
  es público).

### 2026-12-15 — avisos enviados; consulta: ¿directorio en inglés?

- Daniel mandó hoy los 11 avisos a los estudios. Fecha anotada en el registro de
  `docs/correos-directorio.md`; las respuestas se anotan ahí.
- Preguntó si no conviene lo mismo para EE.UU., Canadá y el Reino Unido. Ya se había
  descartado el 24/10 (`DIRECTORIO.md`: "En inglés no hay lugar"). Se volvió a mirar la
  primera página (Serper, 4 consultas, US$ 0,0012):
  - "vr development company" (EE.UU.) y "ar vr development companies uk": Clutch, The
    Manifest, Built In, TechBehemoths y las webs de las propias empresas. Un directorio
    de estudios de esos países competiría con todos ellos, con cientos de estudios para
    verificar. Se mantiene el descarte.
  - "vr development company latin america": primero Clutch, con una lista donde varias
    de las primeras no son de Latinoamérica. "nearshore ar vr development": segundo, un
    artículo de Fyware (uno de nuestros 11) que compara estudios XR "en tu zona
    horaria" para equipos de EE.UU. Los estudios de la región buscan clientes en
    EE.UU.
- **Propuesta a Daniel, aprobada el mismo día ("armala el jueves"):** no un directorio de estudios de habla
  inglesa, sino la versión en inglés del mismo directorio (estudios de Latinoamérica y
  España para empresas de EE.UU., Canadá y el Reino Unido). Son los mismos datos
  verificados, traducidos; no suma investigación, solo la traducción de cada ficha
  nueva. Se mide aparte y no cambia el criterio del 1/3, que es sobre la página en
  español.

### 2026-12-14 (noche) — consulta: segunda versión de la auditoría de Antigravity

- La primera versión había leído la rama por defecto de GitHub
  (`claude/gracious-cannon-4jk7g7`, congelada el 30/8), no `main`. La rehízo sobre
  `main` (658c612). Esta vez casi todo lo técnico era cierto. Corregido en f427051:
  - Un enlace a "Quiénes somos" metido por error dentro del breadcrumb de 8 guías.
  - "2024–2025" en el texto y el schema del Quest 3, y "Updated February 2026" en el
    schema `WebSite`. El título de la home suma "VR Headset Quiz" (ninguna consulta con
    "quiz" nos dio impresiones en 28 días; la home vive de "vr finder"). El título en
    español no se tocó: apunta a "lentes de realidad virtual".
  - `llms.txt`: países de los Ray-Ban Display a diciembre, fecha de los precios de
    anteojos y las guías de regalo y de la Quest 2, que faltaban.
  - Las guías de juegos (EN/ES) no enlazaban al catálogo: ahora sí, con una línea
    debajo de la introducción.
  - El directorio solo recibía un enlace interno (`guias/index.html`). Ahora también
    desde "Qué es la realidad virtual", "Qué es la realidad aumentada" y "VR vs AR",
    en español. Tiene imagen para cuando se comparte (`og-estudios-xr.jpg`: primero un recorte
    de la portada de VR vs AR; esa misma noche, la que hizo Daniel con Gemini) y códigos
    ISO de país en el schema.
- **Cierto, pero para Daniel:** la rama por defecto del repo público sigue siendo la de
  agosto. Cambiarla a `main` no afecta el deploy ni las tareas programadas (las dos
  traen `main`). Daniel dijo que sí, pero desde esta sesión no se puede: el proxy de GitHub no deja
  cambiar la configuración del repo (403). Lo cambió él el 14/12 en Settings → General → Default
  branch; comprobado: el repo abre en `main`.
- **Cierto, riesgo exagerado:** la URL del proyecto de Iralta lleva el nombre del tema
  ("ass-titties…"). Que eso dispare SafeSearch sobre la página es improbable (se
  clasifica por el contenido de la página, no por una URL saliente) y los filtros de
  empresa van por dominio. Igual es un directorio para empresas. Alternativa vista: el
  gemelo digital de la Alhambra (iralta.com, publicado el 11/11/2026). El correo del
  15/12 ya les ofrece mostrar otro proyecto; decide Daniel.
- **Cierto, menor, no se hace:** 570 enlaces internos terminan en `.html` y Cloudflare
  los redirige con 308. Las canónicas y el sitemap ya usan la URL limpia, y el
  servidor local de verificación necesita el `.html`. El JSON-LD de `/es/` sigue con
  las descripciones de producto en inglés; no es un error para Google.
- **CTR, comprobado:** `quest-3-vs-quest-3s`, 51.750 impresiones y 63 clics (0,12%),
  posición 8,6; "meta quest 3 vs 3s" sola: 11.825 impresiones, 0,09%. La de PS5, en
  posición parecida, 0,74% (no 1,3% como decía el informe). La explicación del informe
  (la descripción ya da el veredicto) es plausible pero no está probada; se prueba en
  esta página el 28/12 y se mide el 25/1 antes de cambiar la regla de `ESTILO.md`.
- **Se descarta:** que el `ItemList` sea la causa de las citas de Copilot (Copilot cita
  lo que Bing rankea para "best vr games 2026"); `ItemList` en la guía de anteojos (no
  es un ranking); `sameAs` y bloque de autor con perfiles de Daniel (son personales:
  decide él); `x-default` en el sitemap (opcional).
- **Para más adelante, anotado en Fechas:** título del directorio con "empresas"
  (jueves 17/12, primero la primera página); estudio destacado por país o rubro como tercera
  forma de la fase 3 (`DIRECTORIO.md`; el pedido de presupuesto ya estaba); contador `/go/` sin cookies para medir
  clics de compra en enero; averiguar cómo se transfiere un `.ar` a un comprador del
  exterior, antes de cualquier negociación.

### 2026-12-14 — consulta: auditoría de otra IA (Antigravity)

- Daniel pasó una auditoría SEO/GEO hecha por otra IA sobre el repositorio. Se
  comprobó cada hecho:
  - **Falso:** que `/data/vr-games.json` da 404 (el deploy borra `data/` y después
    copia los dos JSON; los dos dan 200). Que hay correos personales en el sitio (no hay
    ninguno en las páginas públicas). Que "Quiénes somos" dice que hay publicidad y
    Amazon (se corrigió esta mañana; leyó una copia vieja).
  - **Falso según nuestros datos:** que `.ar` deja al sitio "estrictamente" atado a
    Argentina en Google. En 28 días, EE.UU. es el 38% de las impresiones y el 27% de los
    clics, con posición media 8,6 (Argentina, 9,2); el Reino Unido, 16% de las
    impresiones. El dominio puede pesar algo, pero no impide estar en la primera página
    en inglés. Se mantiene la meta en los dos idiomas.
  - **Ya corregido hoy:** PS VR2 y PC; JSON-LD del FAQ de `/es/` en inglés.
  - **Real, corregido en el momento (commit c803c15):** las 19 páginas de `guias/`, el
    catálogo y las dos páginas de la extensión en español mandaban "Inicio", el logo y
    el botón del test a la home en inglés, y su breadcrumb a `https://vr.ar/`. Ahora van
    a `/es/`. `gen-catalog.mjs` toma la home por idioma; se regeneró con
    `CATALOG_DATE=2026-08-23` para no fingir una verificación nueva.
  - **Real, a fecha:** `priceValidUntil` vence el 31/12 (21/12) y faltan visores
    nuevos (Steam Frame, Galaxy XR; enero). Anotado en Fechas.
  - **Medio cierto:** "14 de 15 guías sin H2". Son 10 de 18 en inglés con 0 o 1; las
    nuevas tienen estructura. Copilot cita igual dos de esas sin H2 (88 y 35 citas); la
    más citada (juegos) tiene 22. Se ordena con H2 donde el texto tiene secciones
    naturales, cuando se renueva cada guía; no una reescritura masiva.
- **Se descarta:** la cuenta de US$ 550 por mes con afiliados (pide unas 100 ventas
  por mes; el sitio tiene unos 300 clics de Google por mes en total), GA4 (contradice
  la política de privacidad; para una venta, Search Console sirve de prueba), servidor
  MCP, newsletter, 300 a 500 páginas por juego hechas en serie. Las cifras de "Peec AI"
  y de multiplicadores de venta no se pudieron verificar.
- **Para evaluar con datos:** páginas por juego, pocas y con demanda comprobada
  (consultas de Search Console con nombre de juego), dado que lo que más cita Copilot
  es la guía de juegos. Febrero, después de renovar esa guía.

### 2026-12-14 — consulta: informe de ChatGPT sobre citas en IA

- Daniel le preguntó a ChatGPT por visores, vr.ar no apareció como fuente, y le pidió
  las razones: un informe largo, sensato en general, con tres errores nuestros reales.
  Corregidos el mismo día (commit 308e154, deploy verde):
  - La home (FAQ y su JSON-LD), la ficha de la PS VR2 en el resultado del Finder y el
    schema de producto decían que la PS VR2 no funciona con PC. Sony vende el adaptador
    para PC; ahora lo dice, con lo que se pierde en PC (como la guía de PS5). La ficha
    se cambió en `data/headsets/psvr2.json` y se regeneró con `build.py`. La matriz
    del Finder dio 10/10: la lógica no se tocó.
  - El contador estático decía "QUESTION 1 / 6" hasta que corre el JavaScript; son 7.
  - La tabla de los hubs decía que la Quest 3 es "la mejor opción para la mayoría",
    y la comparación y la de regalos dicen la 3S. Alineado; la fila de la PS VR2 suma
    "(+ PC con adaptador)".
  - Encontrado de paso: la home en español tenía el JSON-LD del FAQ en inglés.
    `tools/gen-es-home.js` ahora lo arma desde el FAQ visible, con su propio `@id`.
- **Lo más importante no lo vio el informe:** Cloudflare tiene activos "Block AI
  bots" y el robots.txt administrado. El robots.txt vivo no es el nuestro: suma
  `Disallow` para GPTBot, ClaudeBot, Google-Extended, Applebot-Extended y otros, y
  PerplexityBot, GPTBot y ClaudeBot reciben 403. OAI-SearchBot y ChatGPT-User pasan
  (200), así que la búsqueda de ChatGPT no está bloqueada; Perplexity sí, y
  Google-Extended deja al sitio fuera de las respuestas de la app de Gemini. Lo cambia
  Daniel (es su cuenta); queda en Fechas para comprobarlo.
- **Para Daniel:** mirar en Bing Webmaster Tools (ya tiene cuenta, julio 2026) cuántas
  páginas indexó Bing y el informe AI Performance. Desde acá no se puede consultar Bing.
- **Se toma para después:** fuente y fecha de verificación por dato (empieza con el
  archivo de anteojos), resultado del test con URL propia, IndexNow (ya andaba desde julio; ver Fechas), fuentes al
  final de las guías viejas cuando se renueven en enero.
- **Se descarta o ya está:** analítica (el sitio no rastrea a nadie y así lo dice la
  política de privacidad), preguntas mensuales a cada asistente (el tiempo de Daniel
  vale más; se usa el informe de Bing), más esfuerzo en `llms.txt` (queda como está).
  El registro central de visores que propone ya existe para los 7 del Finder
  (`data/headsets/` + `build.py`).
- **Cloudflare, mismo día.** Daniel abrió AI Crawl Control: en 7 días, 870 visitas de
  rastreadores de IA, 765 permitidas; OAI-SearchBot entró 202 veces (OpenAI, 325
  permitidas en total), Google 229, Apple 83, Bing 68. ChatGPT lee el sitio seguido:
  que no nos cite no es un problema de acceso. Daniel pasó a permitir las reglas de
  "AI Crawler and Agent access policies": a las 14:08 UTC todos los rastreadores
  probados reciben 200 (GPTBot, ClaudeBot y PerplexityBot incluidos). Queda el
  robots.txt: sigue con el bloque administrado de Cloudflare, que pone `Disallow` a
  los de entrenamiento, entre ellos Google-Extended, GoogleOther y
  Google-CloudVertexBot. PerplexityBot no figura ahí. Falta apagar "Enable Bot
  Preference Sync" o la instrucción de robots.txt de la regla de entrenamiento.
  Daniel apagó "Enable Bot Preference Sync". El bloque tardó unos minutos en irse: a
  las 14:17 UTC seguía y a las 14:22 el robots.txt vivo ya era idéntico al del
  repositorio. No hacía falta tocar nada más. **Resuelto.**
- **Propuesta de sumar en "Quiénes somos" que no probamos los visores:** Daniel
  prefirió no hacerlo (ver "Decisiones vigentes").
- **Bing, mismo día.** Daniel mandó los exports de Bing Webmaster Tools: Copilot ya nos
  cita (2.280 citas del 12/11 al 12/12, pico de 1.851 en Black Friday). Línea de base en
  `docs/METRICAS.md`. Después mandó el export por página y de consultas: el 83% de las
  citas son la guía de juegos en inglés, por "what are the best vr games of 2026" (el
  11,5% de las citas de Copilot para esa consulta). Le había dicho que el salto del
  12/11 podía ser la guía de PS5 y el pico de Black Friday la de regalos: las dos tienen
  cero citas; se lo corregí. La renovación de enero empieza por la guía de juegos.

### 2026-12-14 — consulta: caso de un negocio local de turismo

- Daniel mandó un post de redes: un negocio de turismo que creció 43% en clics de
  Google en 28 días y 50% en facturación en 90. Sirve más para llamar la atención que
  como aporte: no da ni un número absoluto ni el nombre del negocio, ni dice contra
  qué período compara; el "bookmark and infer" busca guardados, y promociona una
  herramienta de contenido con IA (roborank). El propio autor cuenta que solo un 20% del
  crecimiento vino de Google; el resto, de la ficha de Google Maps, las reseñas, el
  circuito de reservas y los anuncios, que no aplican a vr.ar.
- **Se toma una idea:** las búsquedas derivadas (lo que la gente pregunta camino a
  comprar). El autor las saca simulando compradores con IA; acá se sacan de datos
  reales ("Otras preguntas de los usuarios" y búsquedas relacionadas, con Serper) para
  preparar el test de anteojos del 21/12. Anotado en Fechas.
- **Ya lo hacemos:** sitio estático, mirar la competencia antes de escribir, hubs por
  tema, conseguir enlaces de verdad (directorio, informe de abril).
- **Se descarta:** publicar todo lo que tiene la competencia con una herramienta de IA,
  traducir a 11 idiomas y medir "menciones en ChatGPT".

### 2026-12-14 — guía de anteojos publicada

- **Daniel aprobó la guía sin cambios** y mandó la portada hecha con Gemini (Nano
  Banana 3): tres anteojos sobre un escritorio, uno de cada tipo, sin marcas. Desde
  ahora las imágenes las hace él (ver "Decisiones vigentes").
- **Publicadas** `guias/anteojos-inteligentes` y `guides/types-of-smart-glasses`
  (commit 3d0318b), firmadas Dano, con la portada como hero, `og:image` y en el JSON-LD.
  Sumadas a los dos hubs (Conocimiento base), al sitemap y a `llms.txt`. Antes de
  publicar se miró el panel de estado de Google: el core update de diciembre estaba
  anunciado y sin empezar.
- **Correcciones de error**, fuera de la regla de las cuatro semanas: las guías de
  realidad aumentada y de VR vs AR decían que los Display se venden solo en Estados
  Unidos. Ahora dicen que llegaron a Canadá, Reino Unido, Francia, Italia y Alemania
  entre septiembre y octubre de 2026, que los de Meta arrancan en US$249 y que en
  Latinoamérica se venden oficialmente en México, Chile, Colombia y Perú. Las cuatro
  enlazan a la guía nueva.
- **Test de anteojos adelantado a enero**, a pedido de Daniel. Su dato: ningún conocido
  suyo tiene visor y varios tienen los Ray-Ban Meta con cámara. Coincide con
  Counterpoint e IDC. Las preguntas y la lógica van el lunes 21/12.
- **Qué mirar:** el 11/1, si Google indexó las dos URLs nuevas (Daniel pide la
  indexación en Search Console); las impresiones, en la medición de febrero.

### 2026-12-14 — rutina

- **Números.** 28 días (14/11 al 11/12): 302 clics (antes 51), 85.880 impresiones
  (antes 8.449), posición 8,6. Quest 3 vs 3S (EN): 51.750 impresiones, 63 clics, CTR
  0,1%. PS5 (EN): 106 clics. Semana del 5 al 11/12: 112 clics (antes 86) y 25.349
  impresiones (antes 27.307). Quest 3 vs 3S bajó a 12.157 impresiones y 17 clics; PS5
  hizo 53 clics; batería (EN) está en posición 6,9 con 8 clics.
- **Sitio vivo:** home, sitemap, directorio y cinco guías al azar en 200; los `.html`
  redirigen con 308; los últimos tres deploys bien.
- **Indexación:** el directorio quedó indexado el 10/12 y "cómo conectar la Quest 3 a la
  PC sin cable" también. Siguen rastreadas y sin indexar `what-you-need-for-pcvr` y
  `que-es-la-realidad-aumentada`, aunque el 10/12 se pidió el rastreo. Los enlaces
  internos no lo explican (7 y 3). La de PC VR es corta y vieja: va a enero. La de
  realidad aumentada tiene datos que quedaron viejos: se corrige cuando salga la de
  anteojos, con enlace a ella.
- **Arreglado:** "Quiénes somos" y la política de privacidad decían que el sitio tiene
  publicidad, y "Quiénes somos" en inglés todavía nombraba el programa de Amazon.
  AdSense salió del todo el 26/8 (`fa1ed76`). Ahora dicen que no hay publicidad ni
  cookies. Queda `ads.txt` con el ID de AdSense de Daniel: se le pregunta si se saca.
- **Guía base de anteojos:** borrador en inglés y español en el documento editable y
  copia en `docs/borradores/`. El dato de entrada se sostuvo: según Counterpoint
  (21/9), el 96% de los anteojos vendidos en el primer semestre no tenía pantalla y
  Meta hizo el 94% de esos; IDC (16/9), contando distinto, da cinco de cada seis.
  Hallazgos: Meta lanzó unos Ray-Ban sin cámara (Audio, US$349); los Display ya se
  venden en Canadá, Reino Unido, Francia, Italia y Alemania, pero no en España ni en
  Latinoamérica; hay venta oficial de los sin pantalla en México, Chile, Colombia y
  Perú; en Argentina no, y Frávega muestra anteojos genéricos con cámara (CY01, GS4
  Max, GS5 Max) a entre $110.000 y $290.000. Sale cuando Daniel la devuelva.
- **Herramientas:** sin gasto en Composio (se buscó con WebSearch y se leyeron las
  páginas). Mercado Libre y peru-retail dan 403 al lector; Frávega se lee bien.
- **Consulta de Daniel, después del informe:** propone un test para elegir anteojos, como
  el VR Finder, y pregunta cómo convivirían los dos en la home. Ya estaba en el plan
  para febrero. Primera página (Serper, 4 búsquedas, US$0,0012): "which smart glasses
  should i buy" son videos, Reddit y listas, sin ningún test; "qué anteojos
  inteligentes comprar" (AR) son tiendas, Wired y Xataka; "vr headset quiz" muestra
  nuestro post de Reddit en el puesto 1, pero no el sitio. Propuesta: la guía trae
  gente desde Google y el test decide; cada uno en su URL; en la home, el lugar del
  aviso de la extensión (congelada) pasa a ser la puerta al test de anteojos.

### 2026-12-13 — consulta: artículo sobre SEO con agentes

- Daniel mandó un artículo de X (de los creadores de ChatSEO, es publicidad). Se toman
  tres cosas: mirar la primera página de Google antes de escribir (tipo de página que
  gana, quién está, qué falta), priorizar búsquedas de evaluación, y que los enlaces
  internos apunten a la URL final (los `.html`, para un lunes de enero). Se descarta la
  herramienta, sacar `llms.txt` y la regla de esperar 90 días. Regla nueva: durante un
  core update anunciado no se editan guías.
- **Primera página de Google desde acá:** Serper por Composio, US$0,0003 por búsqueda
  (crédito de prueba de Daniel, US$2). Primera tanda: 5 búsquedas, US$0,0015.
  - "quest 3 vs quest 3s" (EE.UU.): Meta, Reddit, tres videos, PCMag, vr-compare y
    vr.org. Mucho video y foro: la gente quiere decidir rápido. Respalda el selector
    del 28/12. vr.org, un sitio parecido al nuestro, aparece acá y en anteojos, con
    notas de hace días.
  - "best smart glasses" (EE.UU.): listas de medios que probaron los productos y
    tiendas. Mezclan los tres tipos en una sola lista: confirma el ángulo del lunes.
  - "anteojos inteligentes" (Argentina): solo tiendas (Mercado Libre, Frávega) con
    anteojos genéricos con cámara y traductor, más Meta. Ninguna guía. Ese es el hueco
    de la versión en español.
  - "gafas inteligentes" (España): primera página débil. owl3d publicó el 3/12 una guía
    "qué son, tipos", parecida a nuestro ángulo.
### 2026-12-10 — jueves, directorio en línea

- **Publicado** https://vr.ar/estudios-xr/ con las 11 fichas verificadas (España 7,
  México 2, Argentina 1, Chile 1). Datos abiertos en /data/estudios-xr.json (CC BY 4.0),
  en el sitemap, `llms.txt`, `robots.txt` y `license.xml`, y enlazado desde el hub de
  guías en español. No desde la home en español: `es/index.html` sale de
  `tools/gen-es-home.js` y una edición a mano se pierde. Si hace falta, va al pie de
  `index.html` con su traducción, un lunes.
- Las fichas y el JSON-LD se arman con `node tools/gen-directorio.mjs` a partir del JSON.
  Para sumar un estudio: editar `data/estudios-xr.json`, correrlo y revisar el diff.
  `candidatos.json` sigue siendo la lista de trabajo, sin publicar.
- Hoy no hubo verificaciones nuevas, la sesión fue para la página. Se sumaron las
  ciudades de seis estudios españoles. Los finalistas de INMERSIVA 2026 siguen sin
  publicarse al 10/12.
- España ya tiene siete y por la regla le toca página propia. No la hago todavía: hoy
  repetiría las mismas fichas de la principal. Va cuando la principal crezca.
- La página ofrece el correo del sitio para corregir una ficha o proponer un estudio.
  Pueden llegar correos de estudios: se responden, pero no se contacta a nadie.
- Para el 1/3 se miden las impresiones de /estudios-xr/ desde hoy.
- Visto de paso, fuera del alcance del jueves: `about.html` dice que el sitio se
  sostiene "con comisiones de afiliado y con publicidad", y no hay publicidad. Queda
  para un lunes.
- **Aviso de indexación de Search Console** (Daniel mandó el informe de cobertura):
  42 indexadas y 55 sin indexar al 6/12. De las 45 URLs del sitemap, 41 indexadas;
  sin indexar están /estudios-xr/ (nueva) y tres guías "rastreadas, sin indexar", con
  el último rastreo en agosto y septiembre: `guides/what-you-need-for-pcvr`,
  `guias/que-es-la-realidad-aumentada` y `guias/como-conectar-quest-3-pc-sin-cable`.
  Las 41 "con redirección" son las versiones `.html` de cada página, porque los
  enlaces internos llevan `.html` y Cloudflare las redirige (308) a la URL limpia. No
  es un error. Dos de los cinco 404 eran las URLs viejas de Quest 3 vs 3S (renombrada
  el 17/6): ahora redirigen con `_redirects` (301). Los dos noindex son /404 y
  /extension-privacidad, a propósito. Faltan las URLs de los otros tres 404 y del 5xx:
  la API no las da, Daniel las ve en el informe. Daniel ya pidió la indexación de
  las tres guías y de /estudios-xr/.
- **Avisos a los estudios.** Daniel propuso avisarles a los estudios que están en el
  directorio. Acordado: un correo por estudio, para que revisen su ficha, sin pedir
  enlace. Los 11 quedaron listos hoy en `docs/correos-directorio.md` (9 con correo
  público, DeuSens y Ludus por formulario) y Daniel los manda el martes 15/12. Cambio
  anotado en `docs/DIRECTORIO.md`.
- **Correo del sitio: dano@vr.ar.** Daniel abrió Zoho Mail (plan gratis) y cargó los
  registros en Cloudflare: tres MX de Zoho, SPF `include:zohomail.com`, DKIM con
  selector `zmail` y la verificación. El DMARC `p=reject` quedó como estaba. Se
  reemplazó westartmind@gmail.com por dano@vr.ar en todo el sitio, los datos abiertos,
  `license.xml`, `llms.txt` y `tools/gen-catalog.mjs`. Los avisos del martes salen
  desde dano@vr.ar. Una sola casilla, sin "hola@", para no atarla a un idioma.
  Segunda prueba del 10/12 a Gmail, con DKIM ya activado en Zoho: SPF, DKIM
  (`d=vr.ar`, selector `zmail`) y DMARC pasan. La respuesta desde Gmail también
  entró. El correo del sitio queda andando en las dos direcciones.

### 2026-12-09 (más tarde) — estilo

- Daniel compartió la guía de escritura de su newsletter. Se sumaron a `ESTILO.md` el
  dato que sorprenda, la consecuencia en vez del adjetivo, la incertidumbre una vez, dos
  muletillas nuevas y una sección para las piezas que buscan ser citadas, firmadas como
  "Dano". No se tomaron para las guías la entrada por escena, el cierre abierto, el
  "nos" ni la prosa antes que listas: demoran la respuesta a quien llega desde Google.

### 2026-12-09 — rumbo a largo plazo

- Charla con Daniel sobre un escenario de crecimiento que planteó Gemini (llegar al
  top 5 de "realidad virtual"). Se verificó en Search Console: en "realidad virtual" no
  aparecemos, "vr ar" está en posición 38 y "vr" en 21; "vr finder" tiene 124
  impresiones en posición 3,8. Se descartó esa meta y se fijó otra (ver "Decisiones
  vigentes"). Se tomaron de Gemini los enlaces como señal que falta, las herramientas
  que la IA no puede reemplazar, la ola de los anteojos y el informe con datos propios.
  No se tomó la base de datos de especificaciones de visores: VRCompare y RTINGS ya la
  cubren en inglés.
- Daniel se compromete a dos o tres horas por semana y a mandar los correos. Los
  anteojos se adelantan: guía base el 14/12, datos abiertos, finder en febrero. Informe
  de estudios XR en abril como primera prueba de distribución.
- **Línea de base de enlaces** (export de Daniel del 9/12): 89 páginas de 24 dominios,
  ninguna de un sitio que cite nuestro contenido. Detalle en `docs/METRICAS.md`.

### 2026-12-07 (más tarde) — lectura externa y ajustes al plan

- Daniel compartió un análisis de Gemini sobre el plan y los datos de Search Console. Sus
  números se verificaron por API y están bien (91% de impresiones en `/guides/`, 68%
  móvil, 8,5% de impresiones hispanas pero 23% de los clics). Daniel aprobó los ajustes
  que salieron de discutirlo, para trabajarlos lunes y jueves:
  - Directorio en línea en versión mínima el 10/12, sin esperar a las 40 fichas, para
    que el 1/3 se decida con impresiones reales. Criterio corregido en `DIRECTORIO.md`.
  - Selector "¿3 o 3S?" en la guía de Quest 3 vs 3S el 28/12.
  - Afiliados: primero medir los clics en los botones de compra (enero), sin monetizar.
    A este volumen darían pocos dólares por mes, y Amazon cierra las cuentas nuevas sin
    3 ventas en 180 días.
  - Extensión congelada; se descarta la revisión de los 90 juegos.
  - Anteojos inteligentes solo en español (excepción); Meta VR Glasses en par.
  - Nueva regla de Daniel sobre la venta: con más de US$ 500 por mes recurrentes, la
    venta pasa a revisión (ver "Decisiones vigentes").
- Riesgo anotado: dos páginas (Quest 3 vs 3S y PS5) concentran el 73% de las
  impresiones. El salto del 22/9 llegó sin cambios nuestros y una actualización de
  Google se lo puede llevar igual.
- Lo que no se tomó: medir el Finder por el CTR de la home. "vr finder" es una búsqueda
  por nombre, y esas siempre tienen CTR alto.

### 2026-12-07 — rutina

- **Números.** 28 días al 4/12: 207 clics, 64.465 impresiones, posición 8,6 (antes 44,
  5.096 y 11,5). Última semana (28/11 al 4/12): 86 clics y 27.307 impresiones. Noviembre
  completo: 172 clics y 52.671 impresiones (octubre: 40 y 3.968). Extensión: 15 usuarios.
- **PS5, medido a las cuatro semanas.** De posición 13,5 a 8,5 y de 415 a 7.994
  impresiones; 56 clics, la página que más clics trae. Segundo caso que confirma el
  método, después de Quest 3 vs 3S.
- **Batería de la Quest 3, reescrita (EN y ES).** 2.299 impresiones en posición 7,6 y
  CTR 0,2%. Casi todas las consultas son "why does my quest 3 die so fast", y la página
  (de julio, nunca tocada) no hablaba de la descarga en reposo, que es la mitad de esas
  búsquedas. Nueva: respuesta primero con las cifras de Meta (2,2 h la 3, 2,5 h la 3S),
  sección de descarga "apagada" (reposo vs apagado, temporizador), ajustes con la ruta
  del menú, strap y cuidado. Título y descripción para esa intención; en español, para
  "cuánto dura la batería". Se sacó el estilo viejo (rayas, "Let's start by validating",
  cierre que resume). Se mira el 4/1.
- **Mapa.** Noviembre en el gráfico; se sacó el pendiente de Canva (las portadas ya
  están publicadas desde el 30/11).

### 2026-12-03 — jueves, directorio

- Primeros verificados fuera de España y Argentina: Fyware (San Luis Potosí, simuladores
  de grúa para Gerdau Corsa), Inmersys (CDMX, montacargas en VR para Colgate, caso del
  12/10/2026) y osoBorroso (Santiago, AR para Nescafé en 2025). Diez descartados de las
  notas viejas: webs caídas, dominios en venta o sin trabajo XR. Se sumaron como
  candidatos los 19 socios de INMERSIVA XR que no estaban. Total: 11 verificados,
  15 descartados, 35 por revisar. Los finalistas de INMERSIVA 2026 siguen sin publicarse.
  Las 40 fichas se corren a fin de diciembre.

### 2026-11-30 — rutina

- **Números.** 28 días al 27/11: 137 clics, 39.356 impresiones, posición 9,0 (antes 36,
  3.495 y 11,4). Última semana (21 al 27/11): 75 clics y 26.381 impresiones, posición
  8,5. Extensión: 17 usuarios.
- **Indexación resuelta.** Daniel pidió la indexación y reenvió el sitemap el 23/11.
  Las cuatro guías nuevas (regalos y Quest 2, EN + ES) figuran como indexadas, y Google
  las rastreó entre el 23 y el 24/11.
- **Medición de Quest 3 vs 3S (cambiada el 3/11).** Pasó de 546 a 25.609 impresiones,
  de posición 15,3 a 9,3 y de 0 a 32 clics. "meta quest 3 vs 3s": 7.164 impresiones, en
  posición 9,9. Parte es la temporada, pero el salto de posición es claro: es la primera
  mejora que se puede atribuir a un cambio. El CTR sigue bajo (0 a 0,3%), así que hay
  margen en el título y la descripción, pero no se toca antes del 28/12.
- **Guía de regalos: precios de Black Friday**, revisados el 30/11 en vr.org: Quest 3S a
  US$296,99 en Meta (256GB a US$381,99); Quest 3 sin rebaja en Meta y a US$549,99 en
  algunas tiendas; PSVR2 sin stock en la tienda de Sony de EE.UU., nueva solo con
  revendedores. El perfil de PS5 lo dice así.
- **Canva, primera prueba.** La portada de la guía de regalos se generó bien
  (`generate-image`, 3:2, sin logos ni texto). Quedó en el Canva de Daniel, como el
  medio `MAHcY7r63NA`. Pero la herramienta solo devuelve una miniatura de 200×133, y el
  camino para bajarla en tamaño completo (armar un diseño y exportarlo) chocó con "Credit
  quota cooldown": la cuenta se quedó sin créditos de IA por ahora. Mientras no haya un
  modo de bajar la imagen, el flujo es: generarla acá, que Daniel la baje desde Canva y la
  pase, y adaptarla acá. La guía sigue con la imagen prestada.
- **Verificación:** el contenedor se reinició y borró los scripts del scratchpad, así que
  la actualización de precios salió antes de pasar el chequeo completo. Se recreó el
  script, se verificaron las dos páginas publicadas y estaban bien. Si estos scripts se
  usan en cada rutina, conviene pasarlos a `tools/`.
- **Directorio:** los finalistas de los Premios INMERSIVA XR 2026 todavía no están
  publicados, y para México sigue faltando una fuente. No avanzó.
- **Desde el 1/12:** recordarle a Daniel que renueve el dominio antes del 13/01.

### 2026-11-23 — rutina

- **Números.** 28 días al 20/11: 71 clics, 14.552 impresiones, posición 10,1 (antes 28,
  2.432 y 12,0). Última semana (14 al 20/11): 29 clics y 6.843 impresiones, contra 17
  y 3.934; posición 9,1. Extensión: 19 usuarios.
- **Medición de la guía de limpieza de lentes (cambiada el 26/10).** Las impresiones
  pasaron de 564 a 2.037, la posición de 10,8 a 9,0 y los clics de 4 a 5. Las consultas
  principales siguen en la segunda página (15 a 18), salvo "how to clean quest 3
  lenses", que pasó de 12,8 a 8,4. Con todo el sitio creciendo así, la mejora no se le
  puede atribuir al cambio. El CTR sigue muy bajo. No se vuelve a tocar por ahora.
- **Problema: Google no conocía la guía de regalos.** La API de inspección de URLs la
  daba como "unknown to Google" a seis días de publicada. Google había bajado el sitemap
  por última vez el 14/11, tres días antes. La cuenta de servicio es de solo lectura y
  no puede pedir indexación ni reenviar el sitemap: se le pide a Daniel. Mientras
  tanto, se enlazó la guía desde las de juegos y accesorios (EN + ES), que Google
  visita seguido.
  - Herramienta nueva: `tools/gsc-inspect.mjs` dice si Google conoce, rastreó e indexó
    una URL, y cuándo bajó el sitemap (`--sitemaps`).
- **Guía nueva: qué pasa con la Quest 2, EN + ES** (`guides/quest-2-end-of-support`,
  `guias/quest-2-fin-del-soporte`).
  - Las fechas se leyeron directo en las páginas de Meta: la v2.13 es la última
    actualización con funciones (enero a marzo de 2027). Las de seguridad siguen hasta
    diciembre de 2027. Lo comprado, la tienda, el juego cruzado con Quest 3/3S y la PC
    VR por Link siguen andando. Desde diciembre de 2027 no salen apps nuevas.
  - Comparación Quest 2 usada (US$100 a 150, según Flipify) contra Quest 3S nueva,
    con las fechas de seguridad de Meta para cada una: diciembre de 2027 contra al
    menos el 15/10/2029.
  - La portada usa la imagen genérica de "qué es la realidad virtual", para no mostrar
    un visor equivocado.
- **Problema encontrado en el catálogo:** no distingue la Quest 2 de la Quest 3. Quedó
  como tarea en "Fechas que vigila la rutina".
- **El directorio no avanzó esta semana.** La guía de la Quest 2 y el problema de
  indexación ocuparon la rutina. La próxima tanda española sale de los Premios
  INMERSIVA XR 2026 (26/11); para México falta una fuente.

### 2026-11-16 y 17 — rutina, terminada el martes

- **Se cortó el lunes:** la búsqueda web llegó al límite de gasto del mes a mitad de la
  rutina. La guía de regalos ya estaba escrita y verificada, pero sin publicar. Daniel
  pidió seguir el martes 17, y ahí se publicó y se hizo el resto. La búsqueda volvió;
  conviene usarla con moderación e ir directo a las fuentes cuando la red lo permite.
- **Números.** 28 días al 13/11: 51 clics, 8.449 impresiones, posición 11,2 (antes 21,
  2.002 y 12,2). Última semana (7 al 13/11): 17 clics y 3.934 impresiones, contra 16 y
  2.198. Extensión: 18 usuarios, versión 2.2.1.
- **Guía nueva: qué visor regalar, EN + ES** (`guides/vr-headset-gift-guide`,
  `guias/que-visor-vr-regalar`).
  - Por persona: un visor, un accesorio y un primer juego; una tabla resumen; y cuándo
    no regalar VR. Sigue el brief 6 de `docs/BRIEFS.md`.
  - Edades verificadas en las fuentes. Meta: de 10 a 12 años con cuenta administrada
    por un adulto; menores de 10, no. Sony: la PSVR2 no es para menores de 12. Para
    Meta se cita su página de ayuda actual, que pone la regla a nivel de cuenta; la
    página para padres solo nombra a la Quest 2 y la 3.
  - Precios de lista en EE.UU. al 16/11. Se aclara que las ofertas anticipadas dejaron
    la 3S en unos US$297 y que Meta todavía no anunció su precio. **Actualizar el
    30/11**, con las ofertas reales de Black Friday.
  - La portada reusa la imagen de la Quest 3 vs 3S. Si Daniel quiere una propia, el
    brief tiene el prompt.
  - Hubs: tarjeta nueva. Además, la tarjeta y el resumen de PS5 todavía decían "solo un
    visor funciona con la PS5", que la guía corrigió la semana pasada. Los títulos de
    las tarjetas ahora coinciden con las guías.
  - Sitemap: el par nuevo y las fechas reales de las guías cambiadas desde octubre.
- **Directorio: segunda tanda (España). Son 7 verificados**, todos finalistas de los
  Premios INMERSIVA XR 2025, con la web propia revisada: DeuSens (empresa XR del año),
  KarteX (proyecto del año), Futura Space, Iralta, Imascono, Ludus y Virtual Zone.
  Quedan pendientes Isostopy, LaviniaNext y BWOW Studio, de los que falta la web.
  Fuera por no ser estudios de VR para empresas: Acciona, Nokia, The Game Kitchen y una
  experiencia de Roblox. Total: **8 verificados**, 5 descartados, 27 por revisar.
  - **La página de premios fue la mejor fuente hasta ahora.** Tiene proyectos fechados y
    enlaza a cada estudio. Los Premios INMERSIVA XR 2026 se entregan el 26/11 en
    Valencia: es la fuente de la próxima tanda española.
  - **Ajuste de plan:** con esta velocidad, las 40 fichas de la fase 0 llegan hacia
    mediados de diciembre, no a fin de noviembre. Para México, Colombia y Chile hace
    falta una fuente equivalente (asociaciones, festivales, premios); es lo próximo.
- México quedó sin revisar esta semana.

### 2026-11-09 — rutina

- **Números.** 28 días al 6/11: 44 clics, 5.096 impresiones, posición 11,5 (antes 11,
  1.605 y 14,3). Última semana (31/10 al 6/11): 16 clics y 2.198 impresiones, contra 9 y
  1.577. Quest 3 vs 3S (EN) ya suma 1.430 impresiones en 28 días; se mide el 30/11.
- **Extensión:** 16 usuarios en la ficha (eran 20 el 3/11), versión 2.2.1. Es la
  primera baja; con números tan chicos, una semana no dice nada todavía.
- **Sitio vivo:** todo responde; `www` redirige.
- **Acción de la semana: la guía de PS5, EN + ES.**
  - Por qué: 415 impresiones en inglés, posición 13,5, 2 clics. Las consultas son "best
    vr for ps5" y "what vr headsets work with ps5".
  - **Datos corregidos.** Decía que funciona "un solo visor". El PS VR original también
    anda en la PS5 con juegos de PS4, pero solo si ya tenés el adaptador de cámara, que
    Sony dejó de dar en noviembre de 2024. Los precios de la PS5 subieron en abril de
    2026 (digital US$599,99, disco US$649,99): entrar de cero cuesta unos US$1.000, no
    900.
  - **Contexto de 2026 que faltaba.** En septiembre la PSVR2 figuraba agotada en la
    tienda de Sony de EE.UU. Beat Saber dejó de actualizarse en PlayStation y apagó ahí
    el multijugador en enero. Firewall Ultra, uno de los dos exclusivos de Sony, salió
    de la tienda y quedó fuera de línea en septiembre.
  - Estructura nueva: la respuesta primero; una tabla de qué visores funcionan con la
    PS5 (PSVR2, PS VR original, Quest, PC VR); costos; qué hace mejor; el punto flojo;
    el adaptador para PC; y cuál comprar. Usa `.compare-table`; en 390 px entra entera.
  - **Medir el 7/12:** `node tools/gsc.mjs 28 --page /guides/best-vr-for-ps5`.
- **Directorio: primera tanda (Argentina).** 1 verificado, 5 descartados, 3 pendientes.
  - Verificado: **Studio Soup** (studiosoup.tv). Su proyecto de VR de capacitación para
    ABAC se mostró en AOG Patagonia 2026.
  - Descartados: Metavr y VRE (no tienen web), Siltium y Kinetic (software general, sin
    proyectos XR) y TOTS (hoy es una empresa de IA).
  - Pendientes: Realidad 360° Argentina, Virtual360 y Utopic Estudios. Tienen web
    activa, pero ningún proyecto con fecha. Utopic resultó ser de Castellón, España.
  - **Lección:** los candidatos sacados de notas viejas casi nunca pasan. Los
    verificados salen de fuentes con actividad reciente (ferias, festivales y premios de
    2025-2026). La próxima tanda se busca ahí.
- **Orden de las guías nuevas:** la de regalos va el 16/11, porque tiene que estar
  indexada antes de Black Friday (27/11). La de la Quest 2 pasa al 23/11.

### 2026-11-05 — www arreglado y cola de contenidos

- Daniel creó el registro `www` y la redirección en Cloudflare. Comprobado:
  `www.vr.ar/...` devuelve 301 a la misma ruta en `vr.ar`.
- Última semana (27/10 al 2/11): 16 clics y 2.015 impresiones, contra 7 y 943 la semana
  anterior; posición 11,2.
- Daniel preguntó por las novedades (la Quest 2, los anteojos). Quedó escrita la regla
  (guías de "qué te cambia", no noticias) y la cola, en "Novedades y contenido nuevo".
  Los datos de la Quest 2 se verificaron en páginas de Meta.
- Daniel dijo que entre semana se olvida del plan. Se armó el **Mapa de vr.ar**, una
  página privada con el estado en una pantalla
  (https://claude.ai/artifact/MfSbf6aqFMhEJu6YBGsqTP, fuente `docs/mapa.html`).
  Actualizarlo es el paso 9 de la rutina.

### 2026-11-03 (más tarde) — red abierta

- Daniel habilitó el acceso completo a la red. Comprobado: vr.ar, la tienda de Chrome y
  las webs de estudios responden.
- **Sitio vivo:** las dos versiones de Quest 3 vs 3S están publicadas con la tabla nueva
  y el CSS `.compare-table`.
- **Extensión:** la ficha muestra la **2.2.1**, ya aprobada (Daniel dice que hace varios
  días), y **20 usuarios**.
- **`www.vr.ar` no existe en el DNS.** Google Public DNS no devuelve ningún registro para
  `www` (vr.ar sí resuelve), así que quien escribe la dirección con "www" ve un error.
  Search Console llegó a registrar una impresión en una URL con www. Arreglarlo es tocar
  Cloudflare: se le propuso a Daniel, con los pasos. Pendiente de él.

### 2026-11-03 — rutina del lunes 2/11, hecha el martes

- **La corrida del lunes 2/11 no terminó** y no dejó nada a medias: `main` seguía igual
  que el 26/10. Se hizo completa el martes 3, cuando Daniel pidió reintentarla.
- **Red cerrada.** El entorno ya no abre vr.ar, la tienda de Chrome ni las webs de los
  estudios: el proxy los rechaza por política. El 26/10 vr.ar y la tienda andaban. Siguen
  funcionando GitHub y las APIs de Google, así que Search Console anda. Sin vr.ar, la
  comprobación en vivo se reemplaza por la ejecución del deploy en GitHub Actions. Se le
  pide a Daniel que vuelva a abrir la red.
- **Números.** 28 días al 31/10: 37 clics, 3.728 impresiones, posición 11,5 (antes 6,
  1.252 y 17,7). Última semana (25 al 31/10): 11 clics y 1.736 impresiones, más del
  doble que la semana anterior (778), posición 10,9. **Octubre completo:** 40 clics,
  3.968 impresiones, posición 11,5. Fila cargada en METRICAS. Usuarios de la extensión:
  19 al 24/10, el último dato que hubo.
- **Limpieza de lentes (cambiada el 26/10):** en 28 días pasó a 938 impresiones y
  posición 10,0. Es pronto para atribuirlo al cambio; se mide el 23/11, como estaba
  previsto.
- **Acción de la semana: Quest 3 vs 3S, EN + ES.**
  - Por qué: 653 impresiones en 28 días en inglés, posición 15, 1 clic. Todas las
    consultas son variantes de "meta quest 3 vs 3s" o "cuál conviene".
  - **Dato que había quedado viejo:** la guía decía que no había un visor nuevo
    confirmado. En la Connect del 23/9 Meta anunció los Meta VR Glasses (unos
    US$1.300, primavera boreal de 2027, menos campo de visión que la Quest 3, sin
    controles). La sección de "¿conviene esperar?" ahora lo dice, con fuente.
  - Precios confirmados sin cambios desde abril: US$349,99 / 449,99 / 599,99.
  - Estructura nueva: la respuesta en la primera línea, una tabla lado a lado (precio,
    lentes, resolución, campo de visión, distancia entre lentes, sensor de profundidad,
    auriculares, batería, chip, juegos), qué paga la diferencia, qué es igual, 128 o
    256 GB, si conviene esperar, y cuál comprar. Se sumaron dos diferencias que la guía
    no tenía: la distancia entre lentes (3 posiciones fijas en la 3S, ajuste continuo de
    58 a 71 mm en la Quest 3) y la entrada para auriculares. Hay enlaces internos a las
    guías de PC y de batería.
  - Los títulos ahora arrancan con "Meta Quest 3 vs 3S", como se busca.
  - **CSS:** la tabla de los hubs tiene un ancho mínimo de 540 px, y en un celular
    escondía la columna de la Quest 3. Se agregó la variante `.compare-table`, sin ese
    mínimo; la tabla entra entera en 390 px. La de cinco columnas no cambió.
  - **Medir el 30/11:** `node tools/gsc.mjs 28 --page /guides/quest-3-vs-quest-3s`.
- **Directorio, fase 0.** Hay 30 candidatos en `data/estudios-xr/candidatos.json`,
  sacados de búsquedas, más una lista de fuentes para seguir buscando (asociaciones,
  festivales, Clutch). **Ninguno está verificado:** el criterio exige revisar la web de
  cada estudio, y la red no lo permite. Muchos aparecen solo en notas de 2016 a 2023.
  Con la red abierta, la verificación es el primer trabajo de la próxima rutina.
- **Para más adelante:** los Meta VR Glasses van a tener búsquedas en español cuando se
  acerque la salida. Es candidato a guía propia hacia febrero o marzo, con la regla de
  "primero la guía, después el quiz".

### 2026-10-26 (más tarde) — respuesta de Daniel

- **El informe va en español a partir de ahora.** El de esta primera rutina salió en
  inglés, sin querer. Quedó en el paso 8 de la rutina y en el texto de la tarea
  programada.
- La 2.2.1 de la extensión **sigue en revisión**: la ficha pública muestra la 2.2.0.
- Daniel habilitó `chromewebstore.google.com`. La ficha marca 19 usuarios, lo mismo que
  su CSV para el 24/10, así que la rutina lee ese número sola y ya no necesita el CSV.
  Según el CSV, los usuarios semanales fueron 10 el 26/9, 14 el 2/10, 16 el 11/10 y 19
  el 24/10.

### 2026-10-26 — primera rutina

- **Números** (28 días al 23/10): 28 clics, 2.432 impresiones, posición 12,0, contra 3,
  874 y 28,6 del período anterior. Última semana (17 a 23/10): 9 clics y 740
  impresiones; contra la semana previa, 27% más impresiones con casi los mismos clics.
- **Sitio vivo:** la home, el sitemap, el catálogo JSON y las guías principales
  responden 200, y las `.html` redirigen.
- **Arreglado en `tools/gsc.mjs`:** `node tools/gsc.mjs 7` devolvía 28 días, porque sin
  `--out` se descartaba el primer argumento. Se agregó `--page`, que muestra las
  consultas de una sola página.
- **Acción de la semana: la guía de limpieza de lentes, EN + ES.**
  - Por qué: es la página con más impresiones (564 en 28 días, posición 10,8), pero sus
    consultas principales ("clean quest 3 lenses", "how to clean meta quest 3 lenses")
    estaban en posición 15 a 20, con 0 clics.
  - **Dato incorrecto corregido.** La guía decía que Meta permite humedecer el paño con
    agua. Las páginas de Meta sobre las lentes de las Quest 3 (configuración, centro de
    seguridad, empañamiento) dicen solo en seco; el agua aparece únicamente en un
    artículo general de limpieza. También decía que el sol quema las pantallas "en
    segundos", cuando Meta dice "menos de un minuto".
  - Se sacaron dos cosas que no se pudieron verificar: echarle el aliento a la lente, y
    sacar la interfaz facial con los botones de ajuste.
  - Estructura nueva: la respuesta en la primera línea, pasos numerados, qué no usar,
    qué hacer con una mancha que no sale, el sol, la interfaz facial y las rayas. Cada
    dato de Meta enlaza a su página. El título en inglés ahora dice "Meta Quest 3",
    como lo busca la gente; el título en español no cambió.
  - meta.com no abre desde el entorno, porque la red lo bloquea. Lo citado sale de los
    extractos de búsqueda de esas páginas, que coinciden entre sí.
  - `guides.css` ahora da estilo a las listas numeradas; ninguna guía las usaba.
  - **Medir el 23/11**, no antes: `node tools/gsc.mjs 28 --page
    /guides/how-to-clean-quest-3-lenses`. Mirar la posición de las consultas de
    limpieza y si aparecen clics.
- **Extensión:** la tienda de Chrome no abre desde el entorno, así que no se pudo ver si
  la 2.2.1 ya está publicada. Se le pregunta a Daniel.
- **Próxima rutina (2/11, primer lunes del mes):** completar la fila de octubre en
  METRICAS (los usuarios de la extensión, de la ficha pública) y arrancar la fase 0 del
  directorio. Candidata SEO:
  Quest 3 vs 3S en inglés (posición 17,9, 249 impresiones, 0 clics).

### 2026-10-24 (más tarde) — catálogo abierto y directorio

- **Arreglado:** `/data/vr-games.json` daba 404 desde agosto. El deploy borraba toda la
  carpeta `data/` y con ella el archivo público, que está enlazado desde `robots.txt`,
  `license.xml`, `llms.txt` y las dos páginas del catálogo. Ahora se publica, y el deploy
  falla si vuelve a faltar. Comprobado en vivo: responde 200, con 90 juegos y licencia
  CC BY 4.0.
- **Decidido por Daniel:** el camino de ingresos es el directorio de estudios XR, no los
  afiliados. El plan, con criterios por fase, está en `docs/DIRECTORIO.md`. La fase 0
  (40 fichas) arranca en noviembre, dentro de las rutinas.
- **Extensión 2.2.1 subida a la tienda por Daniel** (24/10). Trae las tres correcciones
  del catálogo. En la próxima rutina se confirma que la tienda ya muestre la 2.2.1.
- **Search Console conectado.** La variable se carga en base64 (una sola línea), porque
  el campo no acepta el JSON en varias líneas. Se verificó desde una sesión nueva: lee
  `sc-domain:vr.ar` sin errores, y los números coinciden con el export (29 clics y
  2.317 impresiones del 24/9 al 21/10). Con datos reales, las tablas del script pasaron
  a ordenarse por impresiones: por clics, casi todo empataba en 0 y quedaba alfabético.
- Lo que muestra la primera lectura por API: la guía de limpieza de lentes en inglés ya
  está en posición 10,6, con 558 impresiones y 4 clics. Quest 3 vs 3S (EN) está en
  18,1 con 248 impresiones y 0 clics. VR con anteojos (EN) está en 8,5 con 126
  impresiones y 0 clics: ahí el problema es el título o la descripción, no la posición.

### 2026-10-24 — arranque

- Daniel retomó el proyecto después del salto del 22/9 en Search Console (ver
  `docs/METRICAS.md`) y delegó la operación.
- Se armaron este documento, `docs/ESTILO.md` y `tools/gsc.mjs`. Ese último se probó
  contra Google con una clave falsa, y Google rechazó la cuenta como era de esperar:
  la firma, el formato y la red funcionan. Falta la clave real.
- El manual se corrigió: todavía mandaba a agregar AdSense en las guías nuevas.
- Comprobado en el sitio vivo: las URLs `.html` redirigen (308) a la versión limpia. Las
  impresiones que Search Console todavía muestra en `.html` se van a consolidar solas;
  no hay que tocar nada.
- La tienda de Chrome sigue en la 2.2.0. La 2.2.1 del repositorio solo trae las tres
  correcciones del catálogo de agosto (Resident Evil 4, Blade & Sorcery, Arizona
  Sunshine 2). Daniel tiene el zip para subirla.
- Primera rutina: lunes 26/10. Candidatas, por impresiones sin clics: el par Quest 3 vs
  3S (~1.200 impresiones en 3 meses, posición ~26, 0 clics), limpieza de lentes (~1.670,
  posición 16, 5 clics) y batería (~380, posición 18, 0 clics).
