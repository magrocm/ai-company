#!/usr/bin/env python3
"""English version of the site, generated from the Spanish one.

    python3 tools/i18n/i18n.py missing   # list Spanish texts that have no translation yet
    python3 tools/i18n/i18n.py build     # write site/en/ (index.html + js/) from site/ and en.json

Every visible Spanish text (HTML text and attributes, JavaScript strings) is looked up
in tools/i18n/en.json ({"spanish": "english"}). Run `build` after every change to the
Spanish page; it stops and lists what is missing, so the English page never falls behind.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = os.path.join(ROOT, 'site')
DICT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'en.json')
JS_FILES = ['events.js', 'site.js', 'did.js', 'aid.js', 'hero3d.js']

SPANISH = re.compile(r'[a-záéíóúñü]', re.I)


def wants(s):
    """True for strings a reader sees (not code such as class names or selectors)."""
    t = re.sub(r'<[^>]*>|\$\{[^}]*\}|&[a-z]+;', ' ', s).strip()
    if not SPANISH.search(t):
        return False
    if re.search(r'[áéíóúñü¿¡ÁÉÍÓÚÑ]', t):
        return True
    if ' ' in t.strip():
        return not re.fullmatch(r'[\w\-#.:\[\]="\' >,*()/]+', t) or bool(re.search(r'[A-Za-z]{2,} [a-z]', t))
    return bool(re.fullmatch(r'[A-ZÁÉÍÓÚ][a-záéíóúñü]+\.?(?: \d{4})?', t))


# ── HTML ────────────────────────────────────────────────────────────────
INLINE = {'b', 'strong', 'em', 'i', 'br'}
SVG_TEXT = {'40.4168° N · 3.7038° O': '40.4168° N · 3.7038° W', 'Limitado · Alto': 'Limited · High', 'Titular': 'Holder',
            'Verificador': 'Verifier', 'Inaceptable': 'Unacceptable', 'Mínimo': 'Minimal', 'Emisor': 'Issuer'}
MONTHS = dict(zip('Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split(),
                  'January February March April May June July August September October November December'.split()))
JS_FIX = {
    ' de 8 puntos</span>': ' of 8 points</span>',
    ' de 24 puntos (cumplimiento ${r.gob.pil[1]}, gobernanza ${r.gob.pil[2]}, activos ${r.gob.pil[3]})': ' of 24 points (compliance ${r.gob.pil[1]}, governance ${r.gob.pil[2]}, assets ${r.gob.pil[3]})',
    "' de ' + TECH[f]": "' in ' + TECH[f]",
    '">Inscribirme</button>': '">Register</button>',
    "ia: 'IA'": "ia: 'AI'",
    "'Encuentro Internacional WAIQ-Madrid": "'WAIQ-Madrid International Meeting",
}
LANG_ES_HEAD = "<script>(function(){try{var q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='es')localStorage.setItem('waiq-lang',q);if(localStorage.getItem('waiq-lang')==='en')location.replace('en/'+location.hash);}catch(e){}document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-lang-to]');if(a)try{localStorage.setItem('waiq-lang',a.getAttribute('data-lang-to'));}catch(x){}});})();</script>"
LANG_EN_HEAD = "<base href=\"../\">\n<script>(function(){try{localStorage.setItem('waiq-lang','en');}catch(e){}history.replaceState(null,'',location.pathname.replace(/en\\/(index\\.html)?$/,'')+location.hash);document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-lang-to]');if(a)try{localStorage.setItem('waiq-lang',a.getAttribute('data-lang-to'));}catch(x){}});})();</script>"
LANG_ES_SWITCH = '<span class="lang__on" lang="es" aria-current="true">ES</span><a data-lang-switch data-lang-to="en" href="en/" hreflang="en" lang="en">EN</a>'
LANG_EN_SWITCH = '<a data-lang-switch data-lang-to="es" href="./" hreflang="es" lang="es">ES</a><span class="lang__on" lang="en" aria-current="true">EN</span>'
ATTRS = ('alt', 'aria-label', 'title', 'placeholder', 'content', 'data-long', 'data-join', 'data-mailto-subject', 'data-notify')
RAW = ('script', 'style', 'svg')


def html_units(doc):
    """Yield (start, end, text) for every translatable piece of the document."""
    toks = list(re.finditer(r'<!--.*?-->|<[^>]+>|[^<]+', doc, re.S))
    i = 0
    seg_start = seg_end = None
    out = []

    def close():
        nonlocal seg_start, seg_end
        if seg_start is not None:
            raw = doc[seg_start:seg_end]
            lead = len(raw) - len(raw.lstrip()); trail = len(raw) - len(raw.rstrip())
            core = raw.strip()
            if core and SPANISH.search(re.sub(r'<[^>]*>', '', core)):
                out.append((seg_start + lead, seg_end - trail, core))
        seg_start = seg_end = None

    while i < len(toks):
        m = toks[i]; t = m.group(0)
        if t.startswith('<!--'):
            close(); i += 1; continue
        if t.startswith('<'):
            name = re.match(r'</?\s*([a-zA-Z0-9-]+)', t)
            name = name.group(1).lower() if name else ''
            if not t.startswith('</') and name in RAW:
                close()
                end = re.compile(r'</%s\s*>' % name, re.I).search(doc, m.end())
                while i < len(toks) and toks[i].start() < (end.end() if end else len(doc)):
                    i += 1
                continue
            for am in re.finditer(r'\s(%s)="([^"]*)"' % '|'.join(ATTRS), t):
                v = am.group(2)
                if wants(v) and not (am.group(1) == 'content' and not re.search(r'\s', v)):
                    out.append((m.start() + am.start(2), m.start() + am.end(2), v))
            if name in INLINE:
                if seg_start is None:
                    seg_start = m.start()
                seg_end = m.end()
            else:
                close()
            i += 1; continue
        if seg_start is None:
            seg_start = m.start()
        seg_end = m.end()
        i += 1
    close()
    return sorted(out)


# ── JavaScript ──────────────────────────────────────────────────────────
def js_units(src):
    """Yield (start, end, text) for string literals and the static parts of template literals."""
    out = []
    i, n = 0, len(src)
    stack = []  # template nesting: brace depth per open `${`

    def template(i):
        """i points after the opening backtick; returns index after the closing one."""
        start = i
        while i < n:
            c = src[i]
            if c == '\\':
                i += 2; continue
            if c == '`':
                out.append((start, i, src[start:i], '`')); return i + 1
            if c == '$' and src[i + 1:i + 2] == '{':
                out.append((start, i, src[start:i], '`'))
                i = code(i + 2, True)
                start = i
                continue
            i += 1
        return i

    def code(i, in_tpl):
        depth = 0
        prev = ''
        while i < n:
            c = src[i]
            if c in '"\'':
                j = i + 1
                while j < n and src[j] != c:
                    j += 2 if src[j] == '\\' else 1
                out.append((i + 1, j, src[i + 1:j], c))
                i = j + 1; prev = 'x'; continue
            if c == '`':
                i = template(i + 1); prev = 'x'; continue
            if src.startswith('//', i):
                i = src.find('\n', i); i = n if i < 0 else i; continue
            if src.startswith('/*', i):
                i = src.find('*/', i) + 2; continue
            if c == '/' and prev in ('', '(', ',', '=', ':', '[', '!', '&', '|', '?', '{', '}', ';', 'return'):
                j = i + 1; cls = False
                while j < n:
                    if src[j] == '\\': j += 2; continue
                    if src[j] == '[': cls = True
                    elif src[j] == ']': cls = False
                    elif src[j] == '/' and not cls: break
                    elif src[j] == '\n': break
                    j += 1
                i = j + 1; prev = 'x'; continue
            if c == '{':
                depth += 1
            elif c == '}':
                if in_tpl and depth == 0:
                    return i + 1
                depth -= 1
            if not c.isspace():
                if re.match(r'return\b', src[i:i + 7]):
                    prev = 'return'; i += 6; continue
                prev = c if not (c.isalnum() or c in '_$)]') else 'x'
            i += 1
        return i

    code(0, False)
    return [u for u in out if wants(u[2])]


# ── Build ───────────────────────────────────────────────────────────────
def load():
    with open(DICT, encoding='utf-8') as f:
        return json.load(f)


def norm(s):
    return re.sub(r'\s+', ' ', s).strip()


def translate(text, units, d, missing, where):
    parts, last = [], 0
    for a, b, s, *q in units:
        k = norm(s)
        if k in d and d[k] == k:
            continue  # kept as is (code, names): leave the original untouched
        if k in d:
            lead = s[:len(s) - len(s.lstrip())]; trail = s[len(s.rstrip()):]
            v = d[k]
            if q:  # inside a JavaScript string: escape its quote character
                v = v.replace(q[0], '\\' + q[0])
            parts.append(text[last:a]); parts.append(lead + v + trail); last = b
        else:
            missing.setdefault(k, where)
    parts.append(text[last:])
    return ''.join(parts)


def run(build):
    d = {norm(k): v for k, v in load().items()} if os.path.exists(DICT) else {}
    missing = {}
    html = open(os.path.join(SITE, 'index.html'), encoding='utf-8').read()
    en_html = translate(html, html_units(html), d, missing, 'index.html')
    js = {}
    for f in JS_FILES:
        src = open(os.path.join(SITE, 'js', f), encoding='utf-8').read()
        js[f] = translate(src, js_units(src), d, missing, f)
    if missing:
        print(f'{len(missing)} texts without translation:', file=sys.stderr)
        if not build:
            json.dump(missing, sys.stdout, ensure_ascii=False, indent=1)
        else:
            for k, w in list(missing.items())[:40]:
                print(f'  [{w}] {k[:110]}', file=sys.stderr)
            sys.exit(1)
    if not build:
        return
    # Paths: the English page lives in site/en/
    en_html = en_html.replace('<html lang="es"', '<html lang="en"')
    # Text inside decorative SVGs (not extracted)
    for a, b in SVG_TEXT.items():
        en_html = en_html.replace('>%s</text>' % a, '>%s</text>' % b)
    en_html = en_html.replace('<span class="hm-leg__ia">IA</span>', '<span class="hm-leg__ia">AI</span>')
    # One address for both languages: the English page is served from site/en/ but, before
    # anything else loads, it moves the address bar back to the site root (history.replaceState).
    # From then on relative URLs resolve against the root, so paths stay as in the Spanish page.
    en_html = en_html.replace(LANG_ES_HEAD, LANG_EN_HEAD)
    en_html = re.sub(r'src="js/(events|site|did|aid|hero3d)\.js', r'src="en/js/\1.js', en_html)
    en_html = en_html.replace(LANG_ES_SWITCH, LANG_EN_SWITCH)
    os.makedirs(os.path.join(SITE, 'en', 'js'), exist_ok=True)
    with open(os.path.join(SITE, 'en', 'index.html'), 'w', encoding='utf-8') as f:
        f.write(en_html)
    for name, src in js.items():
        src = src.replace("toLocaleString('es-ES')", "toLocaleString('en-GB')")
        # Month names in data strings ('Junio 2027') and template pieces with ${...}
        src = re.sub(r"(['\"`])(%s)( \d{4}['\"`])" % '|'.join(MONTHS), lambda m: m[1] + MONTHS[m[2]] + m[3], src)
        for a, b in JS_FIX.items():
            src = src.replace(a, b)
        src = src.replace("import('./", "import('../../js/") if name == 'hero3d.js' else src
        src = re.sub(r"from '\./", "from '../../js/", src)
        src = src.replace("from '../vendor/", "from '../../vendor/")
        with open(os.path.join(SITE, 'en', 'js', name), 'w', encoding='utf-8') as f:
            f.write(src)
    print('site/en/ written')


if __name__ == '__main__':
    run(len(sys.argv) > 1 and sys.argv[1] == 'build')
