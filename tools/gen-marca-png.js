// Genera los PNG de la marca a partir de los SVG de docs/marca/ (ver tools/gen-marca.py).
//
// Uso:  node tools/gen-marca-png.js
//
// Usa el Chromium de Playwright: abre cada SVG con la ventana del tamaño buscado y saca
// una captura (con fondo transparente cuando el SVG no tiene fondo).
// favicon.ico, favicon.svg, favicon-48.png y favicon-96.png NO salen de acá: son la
// versión dibujada para 16 px (docs/marca/favicon-16.svg) y se generaron aparte.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const M = path.join(ROOT, 'docs', 'marca');
const KIT = path.join(M, 'kit');
const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'marca-'));
const NAVY = '#040711', WHITE = '#ffffff';

function read(name) { return fs.readFileSync(path.join(M, name), 'utf8'); }
function box(svg) { const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number); return { w, h }; }
function inner(svg) { return svg.slice(svg.indexOf('>') + 1, svg.lastIndexOf('</svg>')); }
// Agrega aire alrededor (en unidades del SVG) y, si se pide, un fondo.
function pad(svg, p, bg) {
  const { w, h } = box(svg);
  const rect = bg ? `<rect x="${-p}" y="${-p}" width="${w + 2 * p}" height="${h + 2 * p}" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-p} ${-p} ${w + 2 * p} ${h + 2 * p}">${rect}${inner(svg)}</svg>`;
}

const jobs = [];
function job(svg, width, out) { jobs.push({ svg, width, out }); }

const cuadrado = read('icono-cuadrado.svg');
job(cuadrado, 180, path.join(ROOT, 'apple-touch-icon.png'));
job(cuadrado, 512, path.join(ROOT, 'assets', 'img', 'logo-512.png'));
job(cuadrado, 400, path.join(ROOT, 'docs', 'linkedin', 'logo-400.png'));
job(cuadrado, 400, path.join(KIT, 'perfil-400.png'));
job(cuadrado, 1080, path.join(KIT, 'perfil-1080.png'));

// Logo horizontal: con fondo lleva medio alto de símbolo de aire (50 unidades).
job(pad(read('logo-horizontal-fondo-oscuro.svg'), 50, NAVY), 2000, path.join(KIT, 'logo-horizontal-fondo-oscuro.png'));
job(pad(read('logo-horizontal-fondo-claro.svg'), 50, WHITE), 2000, path.join(KIT, 'logo-horizontal-fondo-claro.png'));
job(read('logo-horizontal-fondo-oscuro.svg'), 2000, path.join(KIT, 'logo-horizontal-transparente-para-fondo-oscuro.png'));
job(read('logo-horizontal-fondo-claro.svg'), 2000, path.join(KIT, 'logo-horizontal-transparente-para-fondo-claro.png'));
job(read('logo-horizontal-blanco.svg'), 2000, path.join(KIT, 'logo-horizontal-blanco.png'));
job(read('logo-horizontal-azul.svg'), 2000, path.join(KIT, 'logo-horizontal-azul.png'));
// Firma de correo: fondo blanco, 600 px de ancho (se muestra a unos 200).
job(pad(read('logo-horizontal-fondo-claro.svg'), 12, WHITE), 600, path.join(KIT, 'firma-correo.png'));
job(read('simbolo.svg'), 1000, path.join(KIT, 'simbolo-cian.png'));
job(read('simbolo-blanco.svg'), 1000, path.join(KIT, 'simbolo-blanco.png'));
job(read('simbolo-oscuro.svg'), 1000, path.join(KIT, 'simbolo-azul.png'));

(async () => {
  fs.mkdirSync(KIT, { recursive: true });
  const b = await chromium.launch();
  for (const [i, j] of jobs.entries()) {
    const { w, h } = box(j.svg);
    const height = Math.round(j.width * h / w);
    const file = path.join(TMP, `${i}.svg`);
    fs.writeFileSync(file, j.svg);
    const p = await b.newPage({ viewport: { width: j.width, height }, deviceScaleFactor: 1 });
    await p.goto('file://' + file);
    await p.waitForTimeout(80);
    await p.screenshot({ path: j.out, omitBackground: true, clip: { x: 0, y: 0, width: j.width, height } });
    await p.close();
    console.log('escrito', path.relative(ROOT, j.out), `${j.width}x${height}`);
  }
  await b.close();
  fs.rmSync(TMP, { recursive: true, force: true });
})();
