#!/usr/bin/env python3
"""Genera los SVG de la marca de vr.ar (docs/marca/) y la fuente del encabezado.

Uso:  python3 tools/gen-marca.py

Necesita fontTools y uharfbuzz (pip install --user fonttools brotli uharfbuzz) y la
fuente Inter Display Bold instalada en el sistema (licencia OFL). Los PNG salen de estos
SVG con tools/gen-marca-png.js (Chromium de Playwright).

Geometría (docs/marca/README.md): unidad u = 1/10 del alto del símbolo.
  Cápsula 19u x 10u, trazo 1u. Lentes de 5u de diámetro, centros a 9u, con 1,5u de aire
  hasta el borde interior por los cuatro lados. Aro con trazo 1u. Puente de 0,65u con un
  nodo de 1,8u en el centro.
Palabra: "vr.ar" en Inter Display Bold, con kerning, espaciado -0,035 em; su altura de x
es 0,58 del alto del símbolo y va centrada sobre él; separación 2,8u.
"""
import os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools import subset
import uharfbuzz as hb

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT = '/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf'
OUT = os.path.join(ROOT, 'docs', 'marca')
NAVY, CYAN, WHITE = '#040711', '#00d4ff', '#ffffff'

H = 100.0           # alto del símbolo
SYM_W = 190.0       # ancho del símbolo
GAP = 28.0          # separación símbolo-palabra (2,8u)
XH_RATIO = 0.58     # altura de x / alto del símbolo
TRACK = -0.035      # espaciado, en em


def symbol(color, dx=0.0, dy=0.0, scale=1.0):
    t = f' transform="translate({dx:g} {dy:g}) scale({scale:g})"' if (dx or dy or scale != 1) else ''
    return (f'<g{t}>'
            f'<rect x="5" y="5" width="180" height="90" rx="45" fill="none" stroke="{color}" stroke-width="10"/>'
            f'<line x1="70" y1="50" x2="120" y2="50" stroke="{color}" stroke-width="6.5"/>'
            f'<circle cx="50" cy="50" r="25" fill="{color}"/>'
            f'<circle cx="95" cy="50" r="9" fill="{color}"/>'
            f'<circle cx="140" cy="50" r="20" fill="none" stroke="{color}" stroke-width="10"/>'
            '</g>')


def wordmark_paths():
    """Devuelve [(glyph_name, path_d, es_punto)] ya ubicados, y el ancho total."""
    tt = TTFont(FONT)
    upm = tt['head'].unitsPerEm
    xh = tt['OS/2'].sxHeight
    size = XH_RATIO * H * upm / xh            # tamaño de fuente en unidades del SVG
    k = size / upm
    baseline = H / 2 + XH_RATIO * H / 2
    blob = hb.Blob.from_file_path(FONT)
    font = hb.Font(hb.Face(blob))
    buf = hb.Buffer()
    buf.add_str('vr.ar')
    buf.guess_segment_properties()
    hb.shape(font, buf, {'kern': True})
    order = tt.getGlyphOrder()
    gs = tt.getGlyphSet()
    x = SYM_W + GAP
    out = []
    infos, poss = buf.glyph_infos, buf.glyph_positions
    for i, (info, pos) in enumerate(zip(infos, poss)):
        name = order[info.codepoint]
        pen = SVGPathPen(gs)
        gs[name].draw(TransformPen(pen, (k, 0, 0, -k, x + pos.x_offset * k, baseline)))
        out.append((name, pen.getCommands(), name == 'period'))
        x += pos.x_advance * k
        if i < len(infos) - 1:
            x += TRACK * size
    return out, x


def svg(w, h, body, bg=None):
    rect = f'<rect width="{w:g}" height="{h:g}" fill="{bg}"/>' if bg else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}">'
            f'{rect}{body}</svg>\n')


def lockup(sym_color, text_color, dot_color):
    glyphs, width = wordmark_paths()
    parts = [symbol(sym_color)]
    for _, d, is_dot in glyphs:
        parts.append(f'<path d="{d}" fill="{dot_color if is_dot else text_color}"/>')
    return ''.join(parts), width


def write(name, content):
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        f.write(content)
    print('escrito', os.path.relpath(os.path.join(OUT, name), ROOT))


def main():
    os.makedirs(OUT, exist_ok=True)
    write('simbolo.svg', svg(SYM_W, H, symbol(CYAN)))
    write('simbolo-oscuro.svg', svg(SYM_W, H, symbol(NAVY)))
    write('simbolo-blanco.svg', svg(SYM_W, H, symbol(WHITE)))
    # Cuadrado: el símbolo ocupa el 76% del ancho; entra también en un recorte circular.
    s = 512 * 0.76 / SYM_W
    write('icono-cuadrado.svg', svg(512, 512, symbol(CYAN, (512 - SYM_W * s) / 2, (512 - H * s) / 2, s), NAVY))
    for name, colors in {
        'logo-horizontal-fondo-oscuro.svg': (CYAN, WHITE, CYAN),
        'logo-horizontal-fondo-claro.svg': (NAVY, NAVY, CYAN),
        'logo-horizontal-blanco.svg': (WHITE, WHITE, WHITE),
        'logo-horizontal-azul.svg': (NAVY, NAVY, NAVY),
    }.items():
        body, width = lockup(*colors)
        write(name, svg(width, H, body))
    # Fuente del encabezado: solo los glifos de "vr.ar" (y mayúsculas por las dudas).
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = ['kern']
    tt = TTFont(FONT)
    sub = subset.Subsetter(opts)
    sub.populate(text='vr.arVRA')
    sub.subset(tt)
    dest = os.path.join(ROOT, 'assets', 'fonts', 'interdisplay-700-vrar.woff2')
    tt.flavor = 'woff2'
    tt.save(dest)
    print('escrito', os.path.relpath(dest, ROOT), os.path.getsize(dest), 'bytes')


if __name__ == '__main__':
    main()
