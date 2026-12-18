# Página de LinkedIn de vr.ar

Acordado con Daniel el 15/12/2026. Es una página de empresa chica, de apoyo al
directorio de estudios XR: les da a los estudios algo para etiquetar, le da al sitio un
perfil oficial que no es personal, y sirve para difundir el informe de abril. No se
espera tráfico propio. Se evalúa el 1/3/2027, junto con el directorio.

La crea y la usa Daniel. Los textos los prepara el asistente; ningún post se publica
sin que Daniel lo lea.

## 1. Crear la página (una sola vez, unos 30 minutos)

Completado el 16/12/2026 con todos los campos que pide LinkedIn, en el orden en que los
pide. Hace falta una cuenta personal para crearla; quienes administran la página no se
muestran en público. Si algún campo aparece distinto, Daniel avisa y se ajusta.

### Paso 1: el formulario de creación

En LinkedIn: menú **Para empresas** → **Crear una página de empresa** → **Empresa**.

| Campo | Qué poner |
|---|---|
| Nombre | `vr.ar` |
| URL pública de LinkedIn | `vr-ar` estaba tomada: quedó **`linkedin.com/company/vr-ar-guias`** (creada el 16/12/2026). |
| Sitio web | `https://vr.ar` |
| Sector | Tecnología, información e internet |
| Tamaño de la organización | 0-1 empleados |
| Tipo de organización | Empresa individual. (Antes decía "Autónomo"; en la página se lee como "freelancer", y vr.ar es un sitio con marca propia.) |
| Logo | `logo-400.png` (esta carpeta) |
| Eslogan | el de abajo, en español |
| Casilla de verificación | marcarla (confirma que sos el representante de vr.ar) |

### Paso 2: Editar página, ya creada

| Sección | Campo | Qué poner |
|---|---|---|
| Encabezado | Imagen de portada | `banner-2256x382.jpg`. Si la rechaza, `banner-1128x191.jpg`. |
| Encabezado | Botón personalizado | Activarlo. Texto: **Visitar sitio web**. URL: `https://vr.ar/estudios-xr/` (la página existe por el directorio, así que el botón lleva ahí). |
| Información | Descripción | la de abajo, en español |
| Información | Sitio web | `https://vr.ar` |
| Información | Teléfono | vacío |
| Información | Año de fundación | 2026 (o el año en que arrancó el sitio, si fue antes) |
| Información | Especialidades | las de abajo, una por una |
| Ubicaciones | Ubicación | Opcional. Si la pide: país Argentina y la ciudad, sin dirección. |
| Idiomas | Agregar idioma | Inglés: nombre `vr.ar`, más el eslogan y la descripción en inglés. LinkedIn muestra cada versión según el idioma de quien mira. |
| El resto | Compromisos, formularios, páginas de producto, boletín | nada |

### Paso 3: antes del primer post

- Si LinkedIn ofrece verificar la página, hacerlo con un correo `@vr.ar`.
- Si deja seguir otras páginas como vr.ar, seguir a los 11 estudios de la tabla de abajo:
  ven el seguimiento y etiquetarlos después funciona mejor.
- Invitar a seguir la página solo a contactos del sector (tecnología, XR, educación,
  empresas). A la familia y amigos no: no suman y LinkedIn da pocas invitaciones por mes.
- No publicar nada hasta el jueves 17.

Creada por Daniel el 16/12/2026: https://www.linkedin.com/company/vr-ar-guias/ (logo,
portada, eslogan en los dos idiomas, descripción, especialidades; fundación 2025). Ese
mismo día se sumó al sitio: `sameAs` de la organización en la home (EN y ES), en
`about.html` y en el `publisher` de la página del directorio (`gen-directorio.mjs`), más
un enlace visible en "Cómo se arma esta lista" del directorio. La versión en inglés del
directorio tiene que llevar el mismo `publisher`.

### Eslogan (máximo 120 caracteres)

Es la línea que aparece debajo del nombre. Ahora nombra el directorio, que es la razón de
la página.

Español (96 caracteres):

> Guías de realidad virtual y aumentada, y un directorio de estudios XR de Latinoamérica y España.

Inglés (90 caracteres):

> Plain-language VR and AR guides, and a directory of XR studios in Latin America and Spain.

### Descripción (Acerca de, máximo 2.000 caracteres)

Google muestra las primeras líneas de la descripción cuando alguien busca la página, así
que la primera oración dice qué es vr.ar y nombra el directorio.

Español:

> vr.ar es un sitio independiente y gratuito sobre realidad virtual y aumentada, en
> español y en inglés, con un directorio de estudios XR de Latinoamérica y España.
>
> Tiene cuatro partes:
>
> • El VR Finder, un test de 7 preguntas que recomienda un visor según cómo lo vas a usar.
> • Guías en lenguaje simple: qué visor comprar, cómo conectarlo a la PC, qué hacer si
> marea, qué son los anteojos inteligentes.
> • Un catálogo de compatibilidad de 90 juegos de VR, revisado tienda por tienda y
> publicado como datos abiertos.
> • El directorio de estudios de realidad virtual y aumentada. Para entrar, cada estudio
> necesita un proyecto reciente que se pueda ver, y figurar no tiene costo.
>
> El sitio no tiene publicidad y ninguna marca paga por una recomendación.
>
> Contacto: dano@vr.ar

Inglés:

> vr.ar is an independent, free site about virtual and augmented reality, in English and
> Spanish, with a directory of XR studios in Latin America and Spain.
>
> It has four parts:
>
> • The VR Finder, a 7-question quiz that recommends a headset based on how you'll
> actually use it.
> • Plain-language guides: which headset to buy, how to connect it to a PC, what to do
> about motion sickness, what smart glasses are.
> • A compatibility catalogue of 90 VR games, checked store by store and published as
> open data.
> • The directory of VR and AR studios. To be listed, each studio needs a recent project
> anyone can see, and listing is free.
>
> The site carries no advertising, and no brand pays for a recommendation.
>
> Contact: dano@vr.ar

### Especialidades (hasta 20)

No cambian con el idioma, así que van en los dos:

Realidad virtual, Realidad aumentada, Realidad mixta, Visores de VR, Anteojos
inteligentes, Estudios XR, Datos abiertos, Virtual reality, Augmented reality, VR
headsets, Smart glasses, XR studios

## 2. Primer post: jueves 17/12 a la mañana

Decidido el 16/12: el primer post va solo en español y no espera a la versión en inglés
del directorio. La versión en inglés tiene su propio post, en inglés, cuando esté en
línea (sección 3).

Va con imagen, no con video: no hay nada que mostrar en movimiento, y la lista de
estudios se lee de un vistazo. Imagen: `post-01-directorio.jpg` (1200 × 1200, al doble
de resolución). Sale de `post-01-directorio.html` con
`node tools/gen-linkedin-post.js docs/linkedin/post-01-directorio.html`.

Cómo publicarlo:

1. Entrar a la página como administrador y elegir **Crear** → **Empezar una publicación**.
   Tiene que decir "vr.ar" arriba, no el nombre personal.
2. Pegar el texto de abajo. En cada @, borrar el nombre, escribir @ y las primeras
   letras, y elegir la página que coincide con la de la tabla.
3. Agregar la imagen y, en "Texto alternativo", pegar el de abajo.
4. Publicar. El enlace queda en el texto; LinkedIn no arma la vista previa cuando hay
   imagen, y está bien así.

Texto:

> Publicamos un directorio de estudios de realidad virtual y aumentada de Latinoamérica
> y España: https://vr.ar/estudios-xr/
>
> Para entrar, cada estudio necesita un proyecto XR reciente que se pueda ver. De los 26
> que revisamos, quedaron 11. Las fichas se arman solo con lo que cada estudio publica, y
> figurar no tiene costo.
>
> Los primeros 11: @DeuSens, @Futura Space, @Imascono, @Iralta, @KARTeX Realities,
> @Ludus y @Virtual Zone, de España; @Fyware e @Inmersys, de México; @Studio Soup, de
> Argentina, y @osoBorroso, de Chile.
>
> Vamos a sumar más todos los meses. Si conocés un estudio que debería estar, escribinos
> a dano@vr.ar.
>
> #realidadvirtual #realidadaumentada #XR

Texto alternativo de la imagen:

> Directorio de vr.ar: 11 estudios de realidad virtual y aumentada en 4 países. España:
> DeuSens, Futura Space, Imascono, Iralta, KarteX, Ludus y Virtual Zone. México: Fyware e
> Inmersys. Argentina: Studio Soup. Chile: osoBorroso.

Después de publicarlo:

- Si a Daniel no le molesta que se vea que está detrás de vr.ar, compartirlo desde su
  perfil personal con una línea propia. Una página nueva casi no tiene alcance; el
  perfil personal sí.
- Recién ahí, invitar contactos a seguir la página (ver sección 1, paso 3).

| Estudio | Página de LinkedIn |
|---|---|
| DeuSens | linkedin.com/company/deusens |
| Futura Space | linkedin.com/company/futura-space |
| Imascono | linkedin.com/company/imascono |
| Iralta | linkedin.com/company/iralta-vr |
| KARTeX Realities | linkedin.com/company/gokartex |
| Ludus | linkedin.com/company/ludus-hse-training-with-vr |
| Virtual Zone | linkedin.com/company/virtualzone |
| Fyware | linkedin.com/company/fyware |
| Inmersys | linkedin.com/company/inmersys |
| Studio Soup | linkedin.com/company/studiosoup (hay otra vieja, "estudio-soup": no es esa) |
| osoBorroso | linkedin.com/company/osoborrosodgtl |

Sacadas el 15/12/2026 de la web de cada estudio; las de Imascono, KARTeX y la de Studio
Soup que está activa, de la primera página de Google.

## 3. Segundo post: el directorio en inglés

Listo el 17/12/2026, el día que salió `/xr-studios/`. En inglés, para empresas de EE.UU.,
Canadá y el Reino Unido. **Cuándo:** la primera semana de enero (por ejemplo, el martes
5/1), cuando vuelven de las fiestas; en la semana de Navidad casi nadie mira LinkedIn por
trabajo. A media mañana en EE.UU. es mediodía en Argentina.

**Sin etiquetas esta vez:** a los 11 primeros se los etiquetó en el primer post y a CamOn en el suyo, y
etiquetarlos de nuevo a las pocas semanas se siente insistente. Los nombres van escritos,
sin @.

Imagen: `post-02-xr-studios-en.jpg` (sale de `post-02-xr-studios-en.html`).

Texto:

> We've published an English version of our directory of VR and AR development studios
> in Latin America and Spain: https://vr.ar/xr-studios/
>
> It's for companies in the US, Canada and the UK looking for an XR studio. The studios
> in Mexico work on or near US Central time, the ones in Argentina and Chile are at most
> two hours ahead of New York, and the ones in Spain are one hour ahead of London.
>
> To be listed, each studio needs a recent XR project anyone can see. Of the 27 we
> reviewed, 12 made it. Every entry is built only from what the studio publishes, and
> no one pays to be listed.
>
> Spain: DeuSens, Futura Space, Imascono, Iralta, KarteX, Ludus and Virtual Zone.
> Mexico: Fyware and Inmersys. Argentina: CamOn and Studio Soup. Chile: osoBorroso.
>
> We add new studios every month. If you know one that should be here, write to
> dano@vr.ar.
>
> #virtualreality #augmentedreality #XR

Texto alternativo de la imagen:

> vr.ar directory: 12 VR and AR development studios in 4 countries. Spain: DeuSens,
> Futura Space, Imascono, Iralta, KarteX, Ludus and Virtual Zone. Mexico: Fyware and
> Inmersys. Argentina: CamOn and Studio Soup. Chile: osoBorroso.

Actualizado el 17/12 con CamOn (12 estudios). Si para entonces entró algún estudio nuevo, se actualizan el número, la lista y la
imagen antes de publicar.

## 4. Después

- **Un post por mes**, más los hitos: estudios nuevos del directorio, el test de
  anteojos (enero), el informe de estudios XR (abril). El asistente deja el texto en la
  rutina del lunes que corresponda; Daniel lo publica.
- **Cada estudio nuevo** se etiqueta en el post del mes en que entra.
- **El enlace va en el texto**, al final, como en el primer post. LinkedIn deja poner
  imagen y enlace juntos: con imagen no arma la vista previa, pero el enlace queda escrito
  y se puede tocar. Se dice que LinkedIn muestra menos los posts con enlaces y que
  ponerlo en el primer comentario lo evita; nadie de afuera lo sabe con certeza, y en el
  celular casi nadie abre los comentarios. Para una página chica pesa más que el enlace
  se vea. (Decidido el 18/12.)
- **No:** publicar todos los días, anuncios pagos, newsletter de LinkedIn.
- **Prueba de Premium de página (un mes gratis):** LinkedIn se la ofreció a Daniel el
  17/12. Lo que trae que sirve acá: invita sola a seguir la página a quien reacciona o
  comenta un post, y suma datos de visitantes y un botón propio. Sirve solo si hay posts
  que generen movimiento, así que conviene activarla el mismo día del segundo post
  (primera semana de enero), para que el mes cubra ese post y el del test de anteojos.
  Pide tarjeta y se renueva sola: Daniel la cancela antes de que termine el mes (se
  agenda el día que la active). La activa y la cancela él, desde su cuenta.
- **Evaluación, 1/3/2027:** seguidores del sector, estudios que etiquetaron o
  compartieron, y si alguno llegó al directorio por ahí. Si no movió nada, la página
  queda quieta, sin costo.

## 5. Imagen "Estudio verificado" para cada estudio

Desde el 17/12/2026, cada estudio nuevo recibe con su aviso de inclusión una imagen de
1200 x 1200 con su ficha, para que la publique si quiere. Los estudios tienen justo el
público que le interesa al directorio (empresas que contratan XR), así que cada vez que
uno la comparte, la lista llega a quien la puede usar.

- **Molde:** `estudio-verificado.html`. Toma los datos de `data/estudios-xr.json` (nombre,
  ciudad, país, proyecto, fecha de verificación y los totales de estudios y países), en
  español o en inglés. El nombre se achica solo para entrar en una línea. Sin logos de
  los estudios.
- **Generar:**

  ```
  node tools/gen-linkedin-post.js "docs/linkedin/estudio-verificado.html?id={id}&lang=es" docs/linkedin/estudios/{id}-es.jpg
  node tools/gen-linkedin-post.js "docs/linkedin/estudio-verificado.html?id={id}&lang=en" docs/linkedin/estudios/{id}-en.jpg
  ```

  La `-en` solo si el estudio tiene web en inglés (`web_en`). Si el `id` no existe o falta
  el país en inglés, no se genera nada y avisa.
- **Cuándo:** el mismo jueves que se publica la ficha, junto con el borrador del aviso.
  Daniel la adjunta al correo. Si el estudio la publica y menciona a vr.ar, Daniel la
  comparte desde la página.
- **Lo que no:** un sello con enlace para la web del estudio. Eso es pedir un link, y en
  la fase 1 no se pide (`docs/DIRECTORIO.md`). Se reconsidera en la fase 2.
- Las imágenes de Fyware y Studio Soup ya están en `estudios/` para el correo de enero.

## 6. Post corto: se suma CamOn (publicado el viernes 18/12/2026)

El primer estudio que pidió entrar después de ver un post. La página del directorio dice
que cada estudio nuevo se anuncia en LinkedIn, así que va un post corto, después de que
Daniel le responda a CamOn. Imagen: `estudios/camon-es.jpg`. Etiquetar a CamOn (su
página es linkedin.com/company/camonapp).

> Se suma @CamOn al directorio de estudios de realidad virtual y aumentada de vr.ar.
>
> Son de Buenos Aires, con oficinas en Madrid y Ciudad de México. El proyecto que
> mostramos es el portal de realidad aumentada que se abre desde el envase de Pringles
> para el lanzamiento de Stranger Things, hecho con Netflix y la agencia Creata.
>
> Llegaron por el post de esta semana: lo vieron y nos escribieron. Los revisamos con el
> mismo criterio que al resto, un proyecto reciente que se pueda ver, y entraron.
>
> Ya son 12 estudios en 4 países. Nadie paga por figurar.
> https://vr.ar/estudios-xr/#camon

Texto alternativo de la imagen:

> vr.ar, estudio XR verificado: CamOn, de Buenos Aires, con oficinas en Madrid y Ciudad de
> México. Proyecto comprobado: Pringles y Netflix, el envase abre un portal de realidad
> aumentada de Stranger Things.
