// Arma las fichas del directorio de estudios XR a partir de data/estudios-xr.json.
//
// Uso:  node tools/gen-directorio.mjs
//
// Reemplaza lo que hay entre los marcadores AUTOGEN de estudios-xr/index.html
// (el JSON-LD del <head> y las secciones por país). El resto de la página
// (la entrada, "Cómo se arma esta lista") se edita a mano.
// Para sumar o corregir un estudio: editar el JSON, correr esto y revisar el diff.
// Si un estudio pide enlaces con parámetros (UTM), van en `web_enlace` y
// `proyecto.url_enlace`: se usan solo en los enlaces visibles. `web` y `proyecto.url`
// quedan limpios para el schema y los datos abiertos.

import { readFileSync, writeFileSync } from 'node:fs';

// Códigos ISO 3166-1 para el schema (Google los prefiere al nombre del país).
const ISO = { 'España': 'ES', 'México': 'MX', 'Argentina': 'AR', 'Chile': 'CL', 'Colombia': 'CO', 'Perú': 'PE', 'Uruguay': 'UY', 'Ecuador': 'EC', 'Costa Rica': 'CR', 'Guatemala': 'GT', 'Bolivia': 'BO', 'Paraguay': 'PY', 'Venezuela': 'VE', 'Panamá': 'PA', 'República Dominicana': 'DO', 'Puerto Rico': 'PR' };

const DATA = 'data/estudios-xr.json';
const PAGE = 'estudios-xr/index.html';
const PAGE_URL = 'https://vr.ar/estudios-xr/';

const data = JSON.parse(readFileSync(DATA, 'utf8'));
const estudios = data.estudios;

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
  'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const dominio = (u) => new URL(u).hostname.replace(/^www\./, '');

const mes = (iso) => {
  const [y, m] = iso.split('-');
  return `${MESES[Number(m) - 1]} de ${y}`;
};

// Validación mínima: que no se publique una ficha a medias.
for (const e of estudios) {
  for (const k of ['id', 'nombre', 'pais', 'web', 'descripcion', 'proyecto', 'verificado_el']) {
    if (!e[k]) throw new Error(`${e.nombre || e.id}: falta "${k}"`);
  }
  for (const k of ['nombre', 'url', 'evidencia']) {
    if (!e.proyecto[k]) throw new Error(`${e.nombre}: falta "proyecto.${k}"`);
  }
}
const ids = estudios.map((e) => e.id);
if (new Set(ids).size !== ids.length) throw new Error('Hay ids repetidos');

// Países: primero los que tienen más estudios; dentro de cada país, orden alfabético.
const porPais = new Map();
for (const e of estudios) {
  if (!porPais.has(e.pais)) porPais.set(e.pais, []);
  porPais.get(e.pais).push(e);
}
const paises = [...porPais.entries()]
  .map(([pais, lista]) => [pais, lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))])
  .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'es'));

const ficha = (e) => {
  const lugar = e.ciudad ? `${esc(e.ciudad)}, ${esc(e.pais)}` : esc(e.pais);
  const p = e.proyecto;
  const fuente = p.fuente && p.fuente !== p.url
    ? ` <a href="${esc(p.fuente)}" target="_blank" rel="noopener">Fuente</a>.` : '';
  const sectores = e.sectores && e.sectores.length
    ? `\n        <p class="studio-tags">${e.sectores.map(esc).join(' · ')}</p>` : '';
  return `      <article class="studio" id="${esc(e.id)}">
        <h3>${esc(e.nombre)}</h3>
        <p class="studio-where">${lugar} · <a href="${esc(e.web_enlace || e.web)}" target="_blank" rel="noopener">${esc(dominio(e.web))}</a></p>
        <p>${esc(e.descripcion)}</p>
        <p><strong>Proyecto:</strong> <a href="${esc(p.url_enlace || p.url)}" target="_blank" rel="noopener">${esc(p.nombre)}</a>. ${esc(p.evidencia)}${fuente}</p>${sectores}
        <p class="studio-date">Verificado en ${mes(e.verificado_el)}</p>
      </article>`;
};

const indice = paises
  .map(([pais, lista]) => `<a href="#${slug(pais)}">${esc(pais)} (${lista.length})</a>`)
  .join(' · ');

const secciones = paises.map(([pais, lista]) => `    <section class="studio-country" id="${slug(pais)}">
      <h2>${esc(pais)}</h2>
${lista.map(ficha).join('\n')}
    </section>`).join('\n\n');

const fichasHtml = `    <p class="studio-index">${indice}</p>

${secciones}`;

const jsonld = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Estudios de realidad virtual y aumentada en Latinoamérica y España',
  url: PAGE_URL,
  inLanguage: 'es',
  dateModified: data.updated,
  isPartOf: { '@type': 'WebSite', name: 'vr.ar', url: 'https://vr.ar/' },
  publisher: {
    '@type': 'Organization', '@id': 'https://vr.ar/#org', name: 'vr.ar', url: 'https://vr.ar/',
    sameAs: ['https://www.linkedin.com/company/vr-ar-guias/'],
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://vr.ar/es/' },
      { '@type': 'ListItem', position: 2, name: 'Estudios XR', item: PAGE_URL },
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
        description: e.descripcion,
        address: {
          '@type': 'PostalAddress',
          ...(e.ciudad ? { addressLocality: e.ciudad } : {}),
          addressCountry: ISO[e.pais] || e.pais,
        },
      },
    })),
  },
};

const jsonldHtml = `<script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
</script>`;

const reemplazar = (html, nombre, contenido) => {
  const re = new RegExp(`(<!-- AUTOGEN:${nombre} -->)[\\s\\S]*?\\n([ \\t]*<!-- /AUTOGEN:${nombre} -->)`);
  if (!re.test(html)) throw new Error(`No encuentro los marcadores AUTOGEN:${nombre} en ${PAGE}`);
  return html.replace(re, (_, a, b) => `${a}\n${contenido}\n${b}`);
};

const [uy, um, ud] = data.updated.split('-').map(Number);
const metaHtml = `    <div class="guide-meta">Actualizado el ${ud} de ${MESES[um - 1]} de ${uy} · ${estudios.length} estudios verificados</div>`;

let html = readFileSync(PAGE, 'utf8');
html = reemplazar(html, 'jsonld', jsonldHtml);
html = reemplazar(html, 'meta', metaHtml);
html = reemplazar(html, 'fichas', fichasHtml);
writeFileSync(PAGE, html);

console.log(`${PAGE}: ${estudios.length} estudios en ${paises.length} países (${paises.map(([p, l]) => `${p} ${l.length}`).join(', ')})`);
