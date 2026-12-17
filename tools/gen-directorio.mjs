// Arma las fichas del directorio de estudios XR a partir de data/estudios-xr.json,
// en español (estudios-xr/) y en inglés (xr-studios/).
//
// Uso:  node tools/gen-directorio.mjs
//
// En cada página reemplaza lo que hay entre los marcadores AUTOGEN (el JSON-LD del
// <head>, la línea de fecha y las secciones por país). El resto (la entrada, "Cómo se
// arma esta lista", el <head>) se edita a mano en las dos páginas.
// Para sumar o corregir un estudio: editar el JSON, correr esto y revisar el diff.
//
// Cada ficha va en los dos idiomas (desde el 17/12/2026). Campos en inglés, al lado de
// los de español: `descripcion_en`, `proyecto.nombre_en` y `proyecto.evidencia_en`
// (obligatorios); `ciudad_en` (solo si cambia); `web_en` y `proyecto.url_en` (la versión
// en inglés de la web o del proyecto; si falta, la página en inglés marca el enlace
// como "in Spanish").
// Si un estudio pide enlaces con parámetros (UTM), van en `web_enlace` y
// `proyecto.url_enlace` (y `web_enlace_en`, `proyecto.url_enlace_en`): se usan solo en
// los enlaces visibles. `web` y `proyecto.url` quedan limpios para el schema y los datos
// abiertos.

import { readFileSync, writeFileSync } from 'node:fs';

// Códigos ISO 3166-1 para el schema (Google los prefiere al nombre del país).
const ISO = { 'España': 'ES', 'México': 'MX', 'Argentina': 'AR', 'Chile': 'CL', 'Colombia': 'CO', 'Perú': 'PE', 'Uruguay': 'UY', 'Ecuador': 'EC', 'Costa Rica': 'CR', 'Guatemala': 'GT', 'Bolivia': 'BO', 'Paraguay': 'PY', 'Venezuela': 'VE', 'Panamá': 'PA', 'República Dominicana': 'DO', 'Puerto Rico': 'PR' };
const PAIS_EN = { 'España': 'Spain', 'México': 'Mexico', 'Argentina': 'Argentina', 'Chile': 'Chile', 'Colombia': 'Colombia', 'Perú': 'Peru', 'Uruguay': 'Uruguay', 'Ecuador': 'Ecuador', 'Costa Rica': 'Costa Rica', 'Guatemala': 'Guatemala', 'Bolivia': 'Bolivia', 'Paraguay': 'Paraguay', 'Venezuela': 'Venezuela', 'Panamá': 'Panama', 'República Dominicana': 'Dominican Republic', 'Puerto Rico': 'Puerto Rico' };
// Rubros: si aparece uno nuevo en el JSON, hay que sumarlo acá (el script avisa).
const SECTOR_EN = {
  'marcas': 'brands', 'instalaciones': 'installations', 'proyectos sociales': 'social impact',
  'experiencias en sala': 'location-based experiences', 'turismo': 'tourism', 'industria': 'industry',
  'formación': 'training', 'capacitación': 'training', 'comercio': 'retail',
  'entretenimiento': 'entertainment', 'producción virtual': 'virtual production',
  'ocio en sala': 'location-based entertainment', 'educación': 'education', 'eventos': 'events',
  'cultura': 'culture', 'salud': 'health', 'inmobiliarias': 'real estate', 'marketing': 'marketing',
  'museos': 'museums', 'energía': 'energy',
};

const DATA = 'data/estudios-xr.json';
const LINKEDIN = 'https://www.linkedin.com/company/vr-ar-guias/';

const data = JSON.parse(readFileSync(DATA, 'utf8'));
const estudios = data.estudios;

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
  'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const dominio = (u) => new URL(u).hostname.replace(/^www\./, '');

// Validación mínima: que no se publique una ficha a medias, en ninguno de los dos idiomas.
for (const e of estudios) {
  for (const k of ['id', 'nombre', 'pais', 'web', 'descripcion', 'descripcion_en', 'proyecto', 'verificado_el']) {
    if (!e[k]) throw new Error(`${e.nombre || e.id}: falta "${k}"`);
  }
  for (const k of ['nombre', 'nombre_en', 'url', 'evidencia', 'evidencia_en']) {
    if (!e.proyecto[k]) throw new Error(`${e.nombre}: falta "proyecto.${k}"`);
  }
  if (!PAIS_EN[e.pais]) throw new Error(`${e.nombre}: falta el país "${e.pais}" en PAIS_EN`);
  for (const s of e.sectores || []) {
    if (!SECTOR_EN[s]) throw new Error(`${e.nombre}: falta el rubro "${s}" en SECTOR_EN`);
  }
}
const ids = estudios.map((e) => e.id);
if (new Set(ids).size !== ids.length) throw new Error('Hay ids repetidos');

// Lo que cambia entre las dos páginas.
const LANGS = {
  es: {
    page: 'estudios-xr/index.html',
    url: 'https://vr.ar/estudios-xr/',
    name: 'Empresas de realidad virtual y aumentada en Latinoamérica y España',
    home: 'https://vr.ar/es/', homeName: 'Inicio', crumbName: 'Estudios XR',
    collator: 'es',
    pais: (p) => p,
    ciudad: (e) => e.ciudad,
    descripcion: (e) => e.descripcion,
    sector: (s) => s,
    web: (e) => e.web_enlace || e.web,
    proyectoUrl: (p) => p.url_enlace || p.url,
    proyectoNombre: (p) => p.nombre,
    evidencia: (p) => p.evidencia,
    enEspanol: () => false,
    proyecto: 'Proyecto', fuente: 'Fuente',
    verificado: (iso) => { const [y, m] = iso.split('-'); return `Verificado en ${MESES[Number(m) - 1]} de ${y}`; },
    meta: (y, m, d, n) => `Actualizado el ${d} de ${MESES[m - 1]} de ${y} · ${n} estudios verificados`,
  },
  en: {
    page: 'xr-studios/index.html',
    url: 'https://vr.ar/xr-studios/',
    name: 'VR and AR development studios in Latin America and Spain',
    home: 'https://vr.ar/', homeName: 'Home', crumbName: 'XR studios',
    collator: 'en',
    pais: (p) => PAIS_EN[p],
    ciudad: (e) => e.ciudad_en || e.ciudad,
    descripcion: (e) => e.descripcion_en,
    sector: (s) => SECTOR_EN[s],
    web: (e) => e.web_enlace_en || e.web_en || e.web,
    proyectoUrl: (p) => p.url_enlace_en || p.url_en || p.url,
    proyectoNombre: (p) => p.nombre_en,
    evidencia: (p) => p.evidencia_en,
    // Enlaces que solo existen en español: se avisa al lado.
    enEspanol: (e, cual) => (cual === 'web' ? !e.web_en : !e.proyecto.url_en),
    proyecto: 'Project', fuente: 'Source',
    verificado: (iso) => { const [y, m] = iso.split('-'); return `Verified ${MONTHS[Number(m) - 1]} ${y}`; },
    meta: (y, m, d, n) => `Updated ${MONTHS[m - 1]} ${d}, ${y} · ${n} verified studios`,
  },
};

const [uy, um, ud] = data.updated.split('-').map(Number);

const reemplazar = (html, nombre, contenido, page) => {
  const re = new RegExp(`(<!-- AUTOGEN:${nombre} -->)[\\s\\S]*?\\n([ \\t]*<!-- /AUTOGEN:${nombre} -->)`);
  if (!re.test(html)) throw new Error(`No encuentro los marcadores AUTOGEN:${nombre} en ${page}`);
  return html.replace(re, (_, a, b) => `${a}\n${contenido}\n${b}`);
};

for (const L of Object.values(LANGS)) {
  // Países: primero los que tienen más estudios; dentro de cada país, orden alfabético.
  const porPais = new Map();
  for (const e of estudios) {
    if (!porPais.has(e.pais)) porPais.set(e.pais, []);
    porPais.get(e.pais).push(e);
  }
  const paises = [...porPais.entries()]
    .map(([pais, lista]) => [pais, [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, L.collator))])
    .sort((a, b) => b[1].length - a[1].length || L.pais(a[0]).localeCompare(L.pais(b[0]), L.collator));

  const marca = (sí) => (sí ? ' (in Spanish)' : '');

  const ficha = (e) => {
    const ciudad = L.ciudad(e);
    const lugar = ciudad ? `${esc(ciudad)}, ${esc(L.pais(e.pais))}` : esc(L.pais(e.pais));
    const p = e.proyecto;
    const fuente = p.fuente && p.fuente !== p.url
      ? ` <a href="${esc(p.fuente)}" target="_blank" rel="noopener">${L.fuente}</a>.` : '';
    const sectores = e.sectores && e.sectores.length
      ? `\n        <p class="studio-tags">${[...new Set(e.sectores.map(L.sector))].map(esc).join(' · ')}</p>` : '';
    return `      <article class="studio" id="${esc(e.id)}">
        <h3>${esc(e.nombre)}</h3>
        <p class="studio-where">${lugar} · <a href="${esc(L.web(e))}" target="_blank" rel="noopener">${esc(dominio(e.web))}</a>${marca(L.enEspanol(e, 'web'))}</p>
        <p>${esc(L.descripcion(e))}</p>
        <p><strong>${L.proyecto}:</strong> <a href="${esc(L.proyectoUrl(p))}" target="_blank" rel="noopener">${esc(L.proyectoNombre(p))}</a>${marca(L.enEspanol(e, 'proyecto'))}. ${esc(L.evidencia(p))}${fuente}</p>${sectores}
        <p class="studio-date">${L.verificado(e.verificado_el)}</p>
      </article>`;
  };

  const indice = paises
    .map(([pais, lista]) => `<a href="#${slug(L.pais(pais))}">${esc(L.pais(pais))} (${lista.length})</a>`)
    .join(' · ');

  const secciones = paises.map(([pais, lista]) => `    <section class="studio-country" id="${slug(L.pais(pais))}">
      <h2>${esc(L.pais(pais))}</h2>
${lista.map(ficha).join('\n')}
    </section>`).join('\n\n');

  const fichasHtml = `    <p class="studio-index">${indice}</p>

${secciones}`;

  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: L.name,
    url: L.url,
    inLanguage: L === LANGS.es ? 'es' : 'en',
    dateModified: data.updated,
    isPartOf: { '@type': 'WebSite', name: 'vr.ar', url: 'https://vr.ar/' },
    publisher: {
      '@type': 'Organization', '@id': 'https://vr.ar/#org', name: 'vr.ar', url: 'https://vr.ar/',
      sameAs: [LINKEDIN],
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: L.homeName, item: L.home },
        { '@type': 'ListItem', position: 2, name: L.crumbName, item: L.url },
      ],
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: estudios.length,
      itemListElement: paises.flatMap(([, lista]) => lista).map((e, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Organization',
          name: e.nombre,
          url: e.web,
          description: L.descripcion(e),
          address: {
            '@type': 'PostalAddress',
            ...(L.ciudad(e) ? { addressLocality: L.ciudad(e) } : {}),
            addressCountry: ISO[e.pais] || e.pais,
          },
        },
      })),
    },
  };

  const jsonldHtml = `<script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
</script>`;

  const metaHtml = `    <div class="guide-meta">${L.meta(uy, um, ud, estudios.length)}</div>`;

  let html = readFileSync(L.page, 'utf8');
  html = reemplazar(html, 'jsonld', jsonldHtml, L.page);
  html = reemplazar(html, 'meta', metaHtml, L.page);
  html = reemplazar(html, 'fichas', fichasHtml, L.page);
  writeFileSync(L.page, html);

  console.log(`${L.page}: ${estudios.length} estudios en ${paises.length} países (${paises.map(([p, l]) => `${L.pais(p)} ${l.length}`).join(', ')})`);
}
