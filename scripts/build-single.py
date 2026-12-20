#!/usr/bin/env python3
"""Build one self-contained HTML file from site/ (CSS, JS, Three.js, fonts and logos inlined).
Usage: python3 scripts/build-single.py [output.html]   (default: territorio-waiq.html)"""
import base64, os, re, sys
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site')
out = sys.argv[1] if len(sys.argv) > 1 else 'territorio-waiq.html'
rd = lambda p: open(os.path.join(root, p), encoding='utf-8').read()
def b64(p, m): return f"data:{m};base64," + base64.b64encode(open(os.path.join(root, p), 'rb').read()).decode()
h, css = rd('index.html'), rd('css/site.css')
h = re.sub(r'\?v=\d+"', '"', h)
for f in ('archivo', 'geist'):
    css = css.replace(f'url("../assets/fonts/{f}.woff2")', 'url("' + b64(f'assets/fonts/{f}.woff2', 'font/woff2') + '")')
h = re.sub(r'<link rel="preload"[^>]*>\n', '', h)
h = h.replace('<link rel="stylesheet" href="css/site.css">', '<style>\n' + css + '\n</style>')
h = h.replace('href="assets/favicon.svg"', 'href="' + b64('assets/favicon.svg', 'image/svg+xml') + '"')
MIME = {'svg': 'image/svg+xml', 'png': 'image/png', 'webp': 'image/webp'}
for n, ext in set(re.findall(r'"assets/partners/([\w-]+)\.(svg|png|webp)"', h)):
    h = h.replace(f'"assets/partners/{n}.{ext}"', '"' + b64(f'assets/partners/{n}.{ext}', MIME[ext]) + '"')
for n in re.findall(r'"assets/logos/([\w-]+)\.webp"', h):
    h = h.replace(f'"assets/logos/{n}.webp"', '"' + b64(f'assets/logos/{n}.webp', 'image/webp') + '"')
three = rd('vendor/three.module.min.js')
m = re.search(r'export\{([^}]*)\};?\s*$', three)
pairs = [x.strip().split(' as ') for x in m.group(1).split(',')]
three = three[:m.start()] + 'return {' + ','.join(f'{p[1]}:{p[0]}' if len(p) == 2 else f'{p[0]}:{p[0]}' for p in pairs) + '};'
hero = rd('js/hero3d.js').replace("import * as THREE from '../vendor/three.module.min.js';", '')
gl = '(function(){"use strict";\nconst THREE=(function(){\n' + three + '\n})();\n' + hero + '\n})();'
assert '</script' not in gl
for name in ('events', 'site', 'did', 'aid'):  # same order as the page; events.js must run before site.js
    js = rd(f'js/{name}.js'); assert '</script' not in js
    tag = f'<script src="js/{name}.js" defer></script>'
    assert tag in h, tag
    h = h.replace(tag, '<script>\n' + js + '\n</script>')
h = h.replace('<script type="module" src="js/hero3d.js"></script>', '<script>\n' + gl + '\n</script>')
for n in set(re.findall(r'"assets/logos/([\w-]+)\.webp"', h)):  # logos used inside the scripts (invitations)
    h = h.replace(f'"assets/logos/{n}.webp"', '"' + b64(f'assets/logos/{n}.webp', 'image/webp') + '"')
assert 'src="js/' not in h and 'assets/fonts' not in h and 'assets/logos' not in h
open(out, 'w', encoding='utf-8').write(h)
print(out, len(h) // 1024, 'KB')
