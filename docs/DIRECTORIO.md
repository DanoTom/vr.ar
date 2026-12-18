# Directorio de estudios XR — el plan

> Escrito el 24 de octubre de 2026, cuando Daniel eligió este camino de ingresos sobre
> los afiliados. Igual que en `docs/METRICAS.md`, los criterios de cada fase quedan
> fijados **antes** de tener los números, para no leerlos a conveniencia después.

## La idea

Un directorio en español de los estudios que hacen realidad virtual y aumentada **para
empresas**, en Latinoamérica y España. Va ordenado por país y por uso (eventos,
capacitación, inmobiliarias, educación, salud, industria), con cada ficha verificada a
mano.

Quien lo usa es la persona que, dentro de una empresa, tiene que contratar una
experiencia de VR o AR y no sabe a quién llamar: alguien de marketing, de recursos
humanos, una desarrolladora inmobiliaria. Y cada vez más, el asistente de IA al que esa
persona le pregunta.

## Por qué puede funcionar

Lo que se encontró al investigarlo, el 24/10/2026:

- **No existe un directorio bueno en español.** Clutch tiene listas cortas, de unas diez
  empresas por país, y buena parte son fábricas de software generales que mencionan VR
  de pasada. ensun.io es un listado armado automáticamente. Si se busca "empresas de
  realidad aumentada en Colombia" o "estudios de realidad virtual en Argentina", lo que
  aparece son notas sueltas, no listas.
- **La oferta existe, pero está dispersa.** Solo en España, la asociación INMERSIVA XR
  dice tener más de 100 socios, entre ellos más de 30 empresas. En México, Colombia,
  Argentina y Chile hay estudios activos que aparecen en notas de prensa, en Clutch o en
  sus propias webs, sin nadie que los reúna.
- **Las agencias ya pagan por conseguir clientes.** Sortlist, el marketplace de agencias
  que más fuerte está en España, cobra por oportunidad. Hay agencias que se quejan de
  pagar unos US$ 500 por una reunión que no sirvió: el modelo existe, aunque se use mal.
- **Encaja con la web de agentes.** Si alguien le pide a una IA "un estudio de realidad
  aumentada en Bogotá para un evento", la IA necesita una lista ordenada y confiable de
  dónde sacarlo. Es el mismo razonamiento del catálogo de compatibilidad, aplicado a
  empresas.
- **Cada estudio tiene el perfil de un comprador del dominio.** Ver "Relación con la
  venta", más abajo.

## Por qué puede no funcionar

- **No sabemos cuánta gente busca esto en español.** Es la incógnita principal, y no hay
  forma de despejarla sin publicar: Search Console solo mide páginas que existen. La
  fase 1 está para eso.
- **El problema del huevo y la gallina.** Sin estudios no hay visitas, y sin visitas a los
  estudios no les interesa figurar. Por eso las primeras fichas las armamos y
  verificamos nosotros, sin pedirle nada a nadie.
- **En inglés no hay lugar.** Clutch y GoodFirms dominan ese espacio. Competimos solo en
  español.
- **Hay que mantenerlo.** Los estudios cierran, cambian de nombre o de rubro. Cada ficha
  se revisa al menos dos veces por año, y la fecha de la última revisión se ve.
- **No todos pueden pagar.** Hay estudios chicos que cobran poco y en moneda local (una
  empresa de Córdoba lleva VR a eventos desde $80.000 por dos horas). El negocio, si lo
  hay, está en los que hacen proyectos a medida.

## Cómo es una ficha

- Nombre, país, ciudad y web.
- Qué hace (VR, AR, realidad mixta, 360°, captura volumétrica, eventos, desarrollo a
  medida) y para qué sectores.
- Uno a tres proyectos públicos que se puedan comprobar, con enlace.
- Fecha de la última verificación y de dónde sale cada dato.
- Solo información que la empresa publica. Nada de datos personales.

**Para entrar:** web activa y al menos un proyecto XR público en los últimos 24 meses.
Una fábrica de software que menciona "realidad virtual" en su lista de servicios, sin
nada que mostrar, no entra. Ese filtro es lo que nos diferencia de Clutch.

Los datos se publican también como archivo legible por máquina, como el catálogo.

## Fases

### Fase 0 — semilla (noviembre 2026)

Las primeras 40 fichas verificadas en los cinco mercados más grandes: México, España,
Colombia, Argentina y Chile.

**Corregido el 7/12/2026:** la página principal se publica en diciembre con las fichas
verificadas que haya, sin esperar a las 40, para que el 1/3 se decida con más semanas de
impresiones reales. Cada país tiene página propia recién cuando suma cinco estudios, para
no publicar páginas con uno o dos.

- **Solo en español.** Es una excepción a la regla del par EN/ES de
  `docs/OPERACIONES.md`, porque el público es hispanohablante. Brasil queda afuera por
  ahora: es otro idioma y otro mercado.
  **Corregido el 15/12/2026, a pedido de Daniel:** se publica también en inglés, con las
  mismas fichas, para empresas de EE.UU., Canadá y el Reino Unido que buscan un estudio
  de la región. Siguen sin entrar estudios de países de habla inglesa. Motivo y primera
  página revisada: bitácora del 15/12 en `docs/PILOTO.md`.
  **En línea desde el 17/12/2026** en `/xr-studios/` ("VR and AR development studios in
  Latin America and Spain"), en par con hreflang con `/estudios-xr/`. Las dos páginas
  salen de `data/estudios-xr.json` con `tools/gen-directorio.mjs`; cada ficha nueva
  necesita sus campos `_en` o el script no la publica. Se mide aparte; el criterio de
  1/3 del 1/3/2027 se sigue mirando sobre la página en español.
  **Título en español, 17/12/2026:** pasó de "Estudios de…" a "Empresas de realidad
  virtual y aumentada en Latinoamérica y España". En España, México y Argentina, Google
  lee "estudios de realidad virtual" como cursos e investigación; "empresas de realidad
  virtual" trae estudios, rankings y directorios, que es lo que es la página.
- Las fichas se suman en las rutinas de los lunes, además de la acción SEO de la
  semana. No cuentan para el máximo de dos pares de guías nuevas por mes.

### Fase 1 — medir sin pedir nada (diciembre 2026 a febrero 2027)

Sumar fichas al ritmo que permita verificarlas bien. Se planeaba llegar a unas 100; al
7/12/2026, el ritmo real (tres o cuatro por sesión) apunta a 50 o 60 para marzo. Sumar páginas por uso ("realidad virtual para capacitación",
"realidad aumentada para eventos") solo donde haya al menos cinco estudios que las
justifiquen. No se contacta a nadie para pedirle nada.

**Corregido el 10/12/2026, a pedido de Daniel:** a cada estudio publicado se le avisa
una vez que está en la lista, para que revise su ficha (`docs/correos-directorio.md`).
No se pide enlace ni se ofrece nada pago. Los primeros 11 avisos salen el martes
15/12; después, cada ficha nueva lleva su aviso cuando se publica. Efecto en la
medición: si algún estudio comparte o enlaza la ficha, las impresiones del 1/3 ya lo
incluyen. Por eso se anotan las fechas de envío y cada enlace o publicación que
aparezca, para poder separarlos.

**Sumado el 17/12/2026, con el OK de Daniel:** dos cosas más en esta fase.

- **Consultas de empresas.** Las dos páginas tienen una caja "Ayuda para elegir": quien
  no sabe a qué estudio escribir cuenta qué necesita a dano@vr.ar (el enlace trae el
  asunto "Busco un estudio XR" o "Looking for an XR studio") y le sugerimos dos o tres.
  Es la prueba más barata de que del otro lado hay empresas que quieren contratar: las
  impresiones dicen si nos encuentran, no si alguien compra. Cómo se responde y el
  registro, más abajo en "Consultas de empresas".
- **Preguntas a los que respondieron.** Fyware (en diciembre, después de que ofreció
  ayuda el 17/12) y Studio Soup (el 7/1) reciben dos preguntas (de dónde les llegan los clientes, qué tendría que tener la lista para
  servirles). Es la única excepción a no pedirle nada a nadie, y solo con quien ya está
  en conversación con Daniel. Sus respuestas orientan la fase 3.

**Criterio, el 1/3/2027**, con las impresiones mensuales de las páginas del directorio
en Search Console. Las consultas se informan al lado y, para decidir la fase 3, pesan más
que las impresiones:

- **Más de 1.000:** hay demanda. Se pasa a la fase 2.
- **Entre 300 y 1.000:** hay algo. Se sigue ampliando, todavía sin contactar a nadie, y
  se vuelve a mirar en junio.
- **Menos de 300, con al menos 50 fichas publicadas** (decía 100; corregido el
  7/12/2026, antes de tener ningún dato): la búsqueda no existe en el volumen que
  hace falta. El directorio queda publicado y mantenido, porque igual le sirve al
  dominio y a quien lo encuentre, pero no se invierte más.
- **Menos de 300, con menos de 50 fichas:** no se concluye nada. Se sigue sumando sin
  contactar a nadie y se vuelve a mirar en junio.

### Fase 2 — la relación (marzo a mayo 2027)

Se les escribe a los estudios listados para que revisen su ficha, sin costo. El
asistente redacta los mensajes y Daniel los envía desde una casilla de vr.ar.

**Criterio:** si responde al menos el 15%, hay relación, y se pasa a la fase 3. Si
responde menos, se revisa el mensaje una vez antes de concluir nada.

Antes de esta fase hace falta una casilla en vr.ar. El registro SPF que figura como
pendiente en OPERACIONES (`v=spf1 -all`) impide enviar desde el dominio: hay que
ajustarlo según el servicio que se use.

### Fase 3 — ingresos (desde junio 2027)

Se prueban dos formas, con los estudios que respondieron:

1. **Ficha destacada** por una cuota mensual baja (del orden de US$ 20 a 50).
2. **"Pedí presupuesto":** un formulario que reparte consultas de empresas entre los
   estudios que corresponden. Las primeras consultas, gratis; después, por consulta.
3. **Estudio destacado por país o por rubro** (sumado el 14/12/2026, de una auditoría
   externa): un solo lugar por página de país o de rubro, por mes. Con tres a cinco
   estudios alcanza la meta, en vez de las 15 o 20 fichas pagas que pide la opción 1.
   Solo tiene sentido si esas páginas tienen tráfico propio.

**Meta:** unos cientos de dólares por mes, que es lo que Daniel considera razonable.
Los precios los decide Daniel.

## Consultas de empresas

Desde el 17/12/2026. Cómo se responde:

1. Llega un correo a dano@vr.ar pidiendo un estudio. Daniel pega en la sesión (o en la
   rutina del lunes) lo que pide la empresa: qué quiere hacer, país, plazo y presupuesto
   si lo dice. Los datos de contacto no hacen falta.
2. El asistente elige dos o tres estudios de la lista por el proyecto que muestran
   (parecido a lo que piden), el país o la zona horaria, el idioma y el rubro. Nunca más
   de tres. Si hay empate, va el que menos veces se sugirió. Nadie paga por aparecer en
   una sugerencia.
3. Daniel responde con el borrador de `docs/correos-directorio.md` ("Respuesta a una
   consulta"), idealmente en uno o dos días hábiles.
4. Opcional: a cada estudio sugerido se le avisa en una línea que se lo pasamos a una
   empresa de tal rubro y país, sin nombrarla. Es lo que más muestra lo que vale la
   lista.
5. Se anota abajo, sin nombres de personas.
6. Si quien escribe no es una empresa que busca un estudio (un investigador, alguien que
   busca trabajo o socios), se le aclara qué es vr.ar, se le señalan los estudios que
   le sirvan y no se ofrecen reuniones. Se anota igual, pero no cuenta como demanda de
   empresas para la decisión del 1/3.

| Fecha | Idioma | Empresa (rubro, país) | Qué busca | Sugeridos | Resultado |
|---|---|---|---|---|---|
| 17/12/2026 | es | No es una empresa: un investigador de Buenos Aires que estudia la formación con tecnologías inmersivas (cómo pasa lo aprendido en una simulación al desempeño real) | Primero pidió un WhatsApp. Al responderle por correo, el 18/12, contó que está en una etapa de exploración, sin pedido ni plazo, y pidió información "sobre ustedes y los estudios con los que trabajan": creyó que vr.ar trabaja con los estudios | Studio Soup, Fyware, Ludus (los de la lista con más capacitación) | Respondido el 18/12: se le aclaró qué es vr.ar, se le pasaron los tres y se le pidió que avise si conoce estudios de capacitación que falten. Agradeció y cerró el mismo día: usa Ludus para capacitar desde antes de la pandemia. Cerrada. No cuenta como demanda de empresas |

## Relación con la venta del dominio

- **El directorio vale por sí mismo y no es una excusa.** Una ficha nunca se usa como
  gancho para ofrecer el dominio.
- Si un estudio pregunta por el dominio, o si la relación da para hablarlo, se conversa
  aparte y con transparencia.
- Lo que el directorio aporta a la venta es mostrar el dominio funcionando para la
  industria que más lo querría, y una lista de contactos reales del sector.

## Quién hace qué

- **Asistente:** investigación, verificación, fichas, páginas, medición y borradores de
  mensajes.
- **Daniel:** aprobar el paso de cada fase, enviar los mensajes de la fase 2 y fijar los
  precios de la fase 3.

## Fuentes de la investigación inicial

- Clutch, listas de VR por país: Argentina, Colombia, México, Chile y Latinoamérica.
- TechBehemoths, AR/VR en Argentina.
- ensun.io, búsquedas de AR y VR en México.
- INMERSIVA XR, informe de la industria XR en España, 2025.
- Reseñas de Sortlist en G2 y Trustpilot.
- Infonegocios, sobre una empresa de VR para eventos de Córdoba.
- Enter.co e iProfesional, sobre estudios de Colombia y Argentina.
