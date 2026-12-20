#!/usr/bin/env python3
"""One self-contained HTML file with the whole website, in Spanish and English.

    python3 tools/offline/build.py [output.html]     # default: descargas/madrid-territorio-waiq.html

Everything is embedded (styles, scripts, images, fonts, the three.js library), so the file
opens from disk on any computer, without a server or an internet connection. The ES/EN switch
reloads the same file with ?lang=es / ?lang=en and remembers the choice.

Run `python3 tools/i18n/i18n.py build` first so the English page is up to date.
"""
import base64, json, mimetypes, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = os.path.join(ROOT, 'site')
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'descargas', 'madrid-territorio-waiq.html')
LIVE = 'https://magrocm.github.io/ai-company/'

ASSET = re.compile(r'(?:\.\./)?(assets/[\w./-]+?\.(?:png|jpe?g|webp|svg|gif|woff2))(?:\?v=\d+)?')
assets, index = [], {}


def data_uri(rel):
    path = os.path.join(SITE, rel)
    mime = {'.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp'}.get(
        os.path.splitext(rel)[1]) or mimetypes.guess_type(rel)[0] or 'application/octet-stream'
    with open(path, 'rb') as f:
        return 'data:%s;base64,%s' % (mime, base64.b64encode(f.read()).decode())


def ph(m):
    """Placeholder for an asset path: each file is embedded once and shared by both languages."""
    rel = m.group(1)
    if not os.path.exists(os.path.join(SITE, rel)):
        return m.group(0)
    if rel not in index:
        index[rel] = len(assets)
        assets.append(data_uri(rel))
    return '__A%d__' % index[rel]


def read(*p):
    with open(os.path.join(SITE, *p), encoding='utf-8') as f:
        return f.read()


def inline_js(src):
    return src.replace('</script', '<\\/script')


def page(lang):
    html = read('index.html') if lang == 'es' else read('en', 'index.html')
    jsdir = ('js',) if lang == 'es' else ('en', 'js')
    html = re.sub(r'<!DOCTYPE html>\s*', '', html, flags=re.I)
    # Online-only bits: language redirect, <base>, font preloads
    html = re.sub(r'<script>\(function\(\)\{try\{.*?</script>\n?', '', html, count=1, flags=re.S)
    html = html.replace('<base href="../">\n', '')
    html = re.sub(r'<link rel="preload"[^>]*>\n?', '', html)
    # Styles
    css = read('css', 'site.css')
    html = re.sub(r'<link rel="stylesheet" href="css/site\.css[^"]*">', lambda m: '<style>\n' + css + '\n</style>', html)
    # Scripts
    def script(m):
        name = m.group(2)
        src = read(*jsdir, name + '.js')
        if m.group(1):  # the 3D hero: run as a classic script, three.js is already on window.THREE
            src = re.sub(r"import \* as THREE from '[^']*three\.module\.min\.js';", 'const THREE = window.THREE;', src)
            return "<script>\n(function () {\n'use strict';\nif (!window.THREE) return;\n" + inline_js(src) + '\n})();\n</script>'
        return '<script>\n' + inline_js(src) + '\n</script>'
    html = re.sub(r'<script( type="module")? src="(?:en/)?js/(\w+)\.js[^"]*"[^>]*></script>', script, html)
    # Language switch: same file, other language
    html = html.replace('href="en/" hreflang="en"', 'href="?lang=en" hreflang="en"')
    html = html.replace('href="./" hreflang="es"', 'href="?lang=es" hreflang="es"')
    # Relative links to other pages of the site → the published site
    html = re.sub(r'href="(version-manana/[^"]*)"', lambda m: 'href="%s%s"' % (LIVE, m.group(1)), html)
    # Links shared from the file (invitations, form) point to the published site
    html = html.replace("location.href.split('#')[0]", "'%s'" % LIVE)
    # Sector photos are chosen at run time ('assets/sectors/${ph}.jpg')
    html = html.replace('assets/sectors/${ph}.jpg', '${window.__SEC[ph]}')
    return ASSET.sub(ph, html)


def main():
    pages = {'es': page('es'), 'en': page('en')}
    sectors = {}
    for f in sorted(os.listdir(os.path.join(SITE, 'assets', 'sectors'))):
        if f.endswith('.jpg'):
            ph(re.match(r'(.*)', 'assets/sectors/' + f))
            sectors[f[:-4]] = index['assets/sectors/' + f]
    left = re.findall(r'(?:src|href)="(?!https?:|#|mailto:|tel:|data:|\?lang|__A)[^"]+"', pages['es'] + pages['en'])
    if left:
        print('Relative references left:', sorted(set(left))[:20], file=sys.stderr)
    # three.js as a classic script that sets window.THREE: module scripts and data: imports are
    # blocked by many phone viewers when the file is opened from disk.
    with open(os.path.join(SITE, 'vendor', 'three.module.min.js'), encoding='utf-8') as f:
        three = f.read()
    exp = re.search(r'export\s*\{([^}]*)\};?\s*$', three)
    pairs = [x.strip().split(' as ') for x in exp.group(1).split(',') if x.strip()]
    three = three[:exp.start()] + 'window.THREE = {' + ','.join('%s:%s' % (b if len(b) else a, a) for a, *b in pairs for b in [b[0] if b else a]) + '};'
    assert not re.search(r'(^|[;}\s])import[\s{*]', three[:2000]) and 'import.meta' not in three
    three = "(function () {\n'use strict';\n" + inline_js(three) + '\n})();'

    def js(v):
        return json.dumps(v, ensure_ascii=False).replace('</', '<\\/')

    boot = '''<!DOCTYPE html>
<meta charset="utf-8">
<script>
%s
</script>
<script>
var A = %s;
var P = %s;
window.__SEC = {}; (function (s) { for (var k in s) window.__SEC[k] = A[s[k]]; })(%s);
(function () {
  // Language: ?lang=, then this tab (window.name, survives a reload anywhere), then the saved choice
  var l = null, m = /(?:^|;)waiq-lang=(en|es)/.exec(window.name || '');
  try { l = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (l !== 'en' && l !== 'es') l = m ? m[1] : null;
  if (!l) try { l = localStorage.getItem('waiq-lang'); } catch (e) {}
  if (l !== 'en') l = 'es';
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-lang-to]');
    if (!a) return;
    var to = a.getAttribute('data-lang-to');
    try { localStorage.setItem('waiq-lang', to); } catch (x) {}
    window.name = (window.name || '').replace(/(?:^|;)waiq-lang=(en|es)/, '') + ';waiq-lang=' + to;
    if (!/[?&]lang=/.test(location.search)) { e.preventDefault(); location.reload(); }
  });
  document.write(P[l].replace(/__A(\\d+)__/g, function (m, i) { return A[i]; }));
})();
</script>
''' % (three, js(assets), js(pages), js(sectors))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(boot)
    print('%s  (%.1f MB, %d embedded files)' % (OUT, os.path.getsize(OUT) / 1e6, len(assets)))


if __name__ == '__main__':
    main()
