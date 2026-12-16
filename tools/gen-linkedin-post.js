// Renderiza la imagen de un post de LinkedIn a partir de su HTML en docs/linkedin/.
//
// Uso:  node tools/gen-linkedin-post.js docs/linkedin/post-01-directorio.html
//
// Levanta un servidor local en la raíz del repo (para que el HTML use las fuentes del
// sitio y el logo de docs/marca/) y saca una captura de 1200 x 1200 al doble de
// resolución. Deja un .jpg con el mismo nombre al lado del HTML.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const src = process.argv[2];
if (!src) { console.error('Falta el HTML. Ej.: node tools/gen-linkedin-post.js docs/linkedin/post-01-directorio.html'); process.exit(1); }
const rel = path.relative(ROOT, path.resolve(src)).split(path.sep).join('/');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };

const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

server.listen(0, async () => {
  const port = server.address().port;
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 2 });
  await page.goto(`http://localhost:${port}/${rel}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('body *').forEach(e => { const r = e.getBoundingClientRect(); if (r.bottom > 1200.5 || r.right > 1200.5) out.push(e.tagName + '.' + e.className); });
    return out;
  });
  if (over.length) console.warn('Ojo, se sale del cuadro:', over.slice(0, 5).join(', '));
  const out = path.resolve(src).replace(/\.html$/, '.jpg');
  await page.screenshot({ path: out, type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: 1200, height: 1200 } });
  await b.close();
  server.close();
  console.log('escrito', path.relative(ROOT, out), fs.statSync(out).size, 'bytes');
});
