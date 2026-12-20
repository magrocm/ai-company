#!/usr/bin/env python3
"""Guion del vídeo corto de Madrid Territorio WAIQ: HTML + PDF.

    python3 informes/fuente/guion_video.py <carpeta-con-capturas-16x9>

Las capturas (01-portada.png … 10-red.png) se hacen de la web publicada a 1280×720.
Escribe informes/guion-video-madrid-territorio-waiq.html y .pdf.
"""
import base64, io, os, subprocess, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = os.path.join(ROOT, 'site')
OUT = os.path.join(ROOT, 'informes', 'guion-video-madrid-territorio-waiq')
SHOTS = sys.argv[1]
WEB = 'magrocm.github.io/ai-company'


def b64(path):
    with open(path, 'rb') as f:
        return base64.b64encode(f.read()).decode()


def shot(name):
    im = Image.open(os.path.join(SHOTS, name + '.png')).convert('RGB').resize((960, 540), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'JPEG', quality=82, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()


def logo(rel):
    ext = rel.rsplit('.', 1)[1]
    mime = {'svg': 'image/svg+xml', 'webp': 'image/webp', 'png': 'image/png'}[ext]
    return 'data:%s;base64,%s' % (mime, b64(os.path.join(SITE, 'assets', rel)))


# ── Guion de 60 segundos ────────────────────────────────────────────────
SCENES = [
    ('0:00 – 0:06', '01-portada', 'Apertura',
     'Portada de la web: las tres órbitas girando sobre el mapa de la Comunidad de Madrid. Empezar en negro y fundir a la animación.',
     'Protege tu innovación en IA, Web3 y cuántica',
     'La inteligencia artificial, la Web3 y la computación cuántica ya están cambiando las reglas del juego.'),
    ('0:06 – 0:12', '02-tecnologias', 'Tres tecnologías',
     'Bajar despacio: las órbitas se separan en los tres símbolos (cadena de bloques, red neuronal, esfera cuántica).',
     'Web3 · IA · Cuántica',
     'Cada una tiene su propio marco legal, sus plazos y sus oportunidades.'),
    ('0:12 – 0:16', '03-madrid', 'Quiénes somos',
     'Las tres tecnologías vuelven a unirse en el átomo, con el texto «Madrid, territorio WAIQ».',
     'Madrid Territorio WAIQ',
     'Por eso nace Madrid Territorio WAIQ, el nodo de enlace de PONS IP en la Comunidad de Madrid.'),
    ('0:16 – 0:26', '04-asesoramiento', 'Asesoramiento',
     'Sección Asesoramiento: el selector de tecnologías y las tarjetas Consultas, Mentorías e Informes.',
     'Asesoramiento gratuito<br>Consultas · Mentorías · Informes',
     'Asesoramiento gratuito para empresas, startups e investigadores: consultas con expertos, un mentor que te acompaña e informes a medida para proteger tus activos y cumplir la normativa europea.'),
    ('0:26 – 0:31', '05-diagnostico', 'Diagnóstico',
     'Banner azul «¿No sabes qué ayuda te corresponde?». Si se puede, mostrar un clic en «Hacer el diagnóstico».',
     'Diagnóstico en 1 minuto',
     'Empieza con un diagnóstico de un minuto.'),
    ('0:31 – 0:40', '07-sectores', 'Actividades',
     'Actividades: tarjetas de jornadas y las fotos de los encuentros sectoriales; un plano rápido de la formación y del curso de verano.',
     'Jornadas · Formación con certificado<br>Curso de verano en Harvard · Encuentros sectoriales',
     'Participa en jornadas, seminarios con certificado, el curso de verano en Harvard y encuentros sectoriales.'),
    ('0:40 – 0:47', '08-herramientas', 'Herramientas y guías',
     'Herramientas (evaluación ética para el AI Act e identidad descentralizada) y, a continuación, la portada de las Guías tecnológicas.',
     'Herramientas y guías de acceso libre',
     'Usa nuestras herramientas y guías tecnológicas de acceso libre.'),
    ('0:47 – 0:53', '10-red', 'Red WAIQ',
     'Sección Red WAIQ: el titular y los cuatro recuadros (Visibilidad, Contactos, Participación, Proyectos conjuntos).',
     'Únete a la Red WAIQ',
     'Y forma parte de una red que conecta Madrid con la comunidad internacional WAIQ.'),
    ('0:53 – 1:00', None, 'Cierre',
     'Fondo negro con el logo de Madrid Territorio WAIQ, la dirección de la web y, abajo, los logos: PONS IP (Entidad de Enlace de Innovación Tecnológica), Comunidad de Madrid, Unión Europea y Fondos Europeos. Mantener al menos 4 segundos.',
     'Madrid Territorio WAIQ<br>Pide tu asesoramiento gratuito<br>' + WEB,
     'Madrid Territorio WAIQ. Protege tu innovación. Pide ya tu asesoramiento gratuito.'),
]

SHORT = [
    ('0:00 – 0:04', 'Órbitas sobre el mapa de Madrid (portada en el móvil).', 'IA, Web3 y cuántica cambian las reglas', 'La IA, la Web3 y la cuántica están cambiando las reglas.'),
    ('0:04 – 0:10', 'Asesoramiento: tarjetas de Consultas, Mentorías e Informes.', 'Asesoramiento gratuito en propiedad industrial y regulación', 'Te asesoramos gratis para proteger tu innovación y cumplir la normativa europea.'),
    ('0:10 – 0:16', 'Montaje rápido: encuentros sectoriales, formación, herramientas y guías.', 'Jornadas · Formación · Herramientas · Guías', 'Jornadas, formación con certificado, herramientas y guías.'),
    ('0:16 – 0:20', 'Cierre con logos y dirección web.', 'Madrid Territorio WAIQ<br>' + WEB, 'Madrid Territorio WAIQ. Pide tu asesoramiento.'),
]

vo = ' '.join(s[5] for s in SCENES)
words = len(vo.split())
vo_short = ' '.join(s[3] for s in SHORT)


def scene_html(i, s):
    t, img, title, image, text, voice = s
    if img:
        pic = '<img src="%s" alt="">' % shot(img)
    else:
        pic = '''<div class="endcard"><div class="ec__brand"><svg viewBox="0 0 64 64"><use href="#mark"/></svg><span><b class="m">MADRID</b><b class="n">TERRITORIO WAIQ</b><b class="p">by PONS</b></span></div>
        <p class="ec__cta">Pide tu asesoramiento gratuito</p><p class="ec__url">%s</p>
        <div class="ec__logos"><span class="ec__pro"><img src="%s" alt="PONS IP"><small>Entidad de Enlace de Innovación Tecnológica</small></span><img class="cam" src="%s" alt=""><img src="%s" alt=""><img class="fe" src="%s" alt=""></div></div>''' % (
            WEB, logo('partners/pons-ip.svg'), logo('logos/comunidad-madrid.webp'), logo('logos/ue-cofinanciado.webp'), logo('logos/fondos-europeos.webp'))
    return f'''<article class="sc">
  <div class="sc__pic">{pic}<span class="sc__n">{i:02d}</span></div>
  <div class="sc__txt">
    <p class="sc__t"><time>{t}</time><b>{title}</b></p>
    <dl>
      <dt>Imagen</dt><dd>{image}</dd>
      <dt>Texto en pantalla</dt><dd class="ost">{text}</dd>
      <dt>Voz en off</dt><dd class="vo">«{voice}»</dd>
    </dl>
  </div>
</article>'''


def short_rows():
    return ''.join(f'<tr><td><time>{t}</time></td><td>{a}</td><td class="ost">{b}</td><td class="vo">«{c}»</td></tr>' for t, a, b, c in SHORT)


fonts = f'''@font-face{{font-family:Archivo;src:url(data:font/woff2;base64,{b64(os.path.join(SITE, "assets/fonts/archivo.woff2"))}) format("woff2");font-weight:100 900;font-stretch:62% 125%}}
@font-face{{font-family:Geist;src:url(data:font/woff2;base64,{b64(os.path.join(SITE, "assets/fonts/geist.woff2"))}) format("woff2");font-weight:100 900}}'''

css = '''
:root{--night:#070A10;--ink:#0B0F17;--mute:#5B6474;--line:#D9DDE4;--paper:#F3F4F6;--web3:#4CC3E6;--ia:#A190FF;--q:#FF6275;--cta:#2563EB}
*{box-sizing:border-box;margin:0;padding:0}
@page{size:A4;margin:14mm 13mm}
body{font:10.5pt/1.5 Geist,system-ui,sans-serif;color:var(--ink);background:#fff}
h1,h2,h3,.sc__t b,.ec__brand b{font-family:Archivo,sans-serif;letter-spacing:-.01em}
.cover{background:var(--night);color:#EEF1F6;border-radius:18px;padding:34px 34px 30px;position:relative;overflow:hidden}
.cover .orb{position:absolute;right:-40px;top:-30px;width:300px;opacity:.9}
.brand{display:flex;align-items:center;gap:10px}
.brand svg{width:38px;height:38px}
.brand span{display:flex;flex-direction:column;line-height:1.05}
.brand .m{font-size:9px;letter-spacing:.3em;color:#FF6275}.brand .n{font-size:15px}.brand .p{font-size:10px;font-weight:500;color:#c9d2e0}
.kick{margin-top:34px;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:#78AEEA;font-weight:600}
.cover h1{font-size:34px;line-height:1.02;margin-top:8px;max-width:15ch}
.cover .lead{margin-top:12px;max-width:52ch;color:#c9d2e0;font-size:11.5pt}
.facts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:22px}
.facts div{background:#ffffff12;border:1px solid #ffffff22;border-radius:12px;padding:10px 12px}
.facts dt{font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:#9fb0c8}
.facts dd{font-weight:600;font-size:11pt;margin-top:2px}
.techs{display:flex;gap:16px;margin-top:18px;font-size:9.5pt;color:#c9d2e0}
.techs span::before{content:"";display:inline-block;width:18px;height:2px;border-radius:2px;margin-right:7px;vertical-align:middle;background:var(--c);box-shadow:0 0 6px var(--c)}
h2{font-size:19px;margin:26px 0 4px}
.sub{color:var(--mute);margin-bottom:12px;font-size:10pt}
.key{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.key div{background:var(--paper);border-radius:12px;padding:12px 14px;border-top:3px solid var(--cta)}
.key b{display:block;font-family:Archivo,sans-serif;font-size:11.5pt;margin-bottom:3px}
.msg{margin-top:12px;padding:14px 16px;border-radius:12px;background:#EEF3FF;border:1px solid #cdd9fb;font-size:11pt}
.msg b{color:var(--cta)}
.sc{display:grid;grid-template-columns:62mm 1fr;gap:14px;padding:12px 0;border-top:1px solid var(--line);break-inside:avoid}
.sc__pic{position:relative}
.sc__pic>img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:9px;display:block;border:1px solid var(--line)}
.sc__n{position:absolute;left:6px;top:6px;background:#000c;color:#fff;font:700 9px Archivo,sans-serif;padding:2px 6px;border-radius:6px}
.sc__t{display:flex;align-items:baseline;gap:10px;margin-bottom:4px}
.sc__t time{font:700 9.5pt Geist,sans-serif;color:var(--cta);white-space:nowrap}
.sc__t b{font-size:12.5pt}
dl{display:grid;grid-template-columns:27mm 1fr;gap:3px 10px;font-size:9.5pt}
dt{font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);font-weight:700;padding-top:2px}
dd.ost{font-family:Archivo,sans-serif;font-weight:700}
dd.vo,td.vo{font-style:italic;color:#1d2a44}
.endcard{aspect-ratio:16/9;border-radius:9px;background:var(--night);color:#fff;padding:9px 10px;display:flex;flex-direction:column;justify-content:space-between}
.ec__brand{display:flex;gap:6px;align-items:center;margin-left:24px}.ec__brand svg{width:20px;height:20px}.ec__brand span{display:flex;flex-direction:column;line-height:1}
.ec__brand .m{font-size:5px;letter-spacing:.3em;color:#FF6275}.ec__brand .n{font-size:9px}.ec__brand .p{font-size:6px;font-weight:500}
.ec__cta{font:800 10px Archivo,sans-serif}.ec__url{font-size:6.5px;color:#9fb0c8;margin-top:-6px}
.ec__logos{background:#fff;border-radius:5px;padding:3px 5px;display:flex;align-items:center;gap:5px}
.ec__logos img{height:15px}.ec__logos .cam{height:18px}.ec__logos .fe{height:7px}
.ec__pro{display:flex;flex-direction:column}.ec__pro img{height:7px}.ec__pro small{font-size:3.6px;color:#333;white-space:nowrap}
table{width:100%;border-collapse:collapse;font-size:9.5pt;margin-top:8px}
th{text-align:left;font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);padding:6px 8px;border-bottom:2px solid var(--ink)}
td{padding:8px;border-bottom:1px solid var(--line);vertical-align:top}
td time{font-weight:700;color:var(--cta);white-space:nowrap}
td.ost{font-family:Archivo,sans-serif;font-weight:700}
.prod{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.prod div{border:1px solid var(--line);border-radius:12px;padding:12px 14px;break-inside:avoid}
.prod h3{font-size:11.5pt;margin-bottom:5px}
.prod ul,.check ul{padding-left:16px}.prod li,.check li{margin:2px 0;font-size:9.5pt}
.sw{display:inline-block;width:10px;height:10px;border-radius:3px;vertical-align:-1px;margin-right:4px}
.voice{background:var(--night);color:#EEF1F6;border-radius:14px;padding:18px 20px;font-size:12pt;line-height:1.7;break-inside:avoid}
.voice p+p{margin-top:8px}.voice .meta{font-size:9pt;color:#9fb0c8;margin-top:10px}
.check{columns:2;column-gap:20px}.check li{list-style:none;position:relative;padding-left:4px;break-inside:avoid}
.check li::before{content:"☐";position:absolute;left:-16px}
.page{break-before:page}
.fine{margin-top:16px;font-size:8.5pt;color:var(--mute)}
'''

sprite = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="mark" viewBox="0 0 64 64"><g fill="none" stroke-width="2.6"><ellipse cx="32" cy="32" rx="28" ry="10" stroke="#4CC3E6"/><ellipse cx="32" cy="32" rx="28" ry="10" stroke="#A190FF" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="28" ry="10" stroke="#FF6275" transform="rotate(-60 32 32)"/></g><circle cx="32" cy="32" r="5.5" fill="#78AEEA"/></symbol></svg>'''

html = f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Guion del vídeo · Madrid Territorio WAIQ</title><meta name="robots" content="noindex"><style>{fonts}{css}</style></head><body>{sprite}
<header class="cover">
  <svg class="orb" viewBox="-40 -40 80 80" aria-hidden="true"><g fill="none" stroke-width=".8"><ellipse rx="30" ry="11" stroke="#4CC3E6"/><ellipse rx="30" ry="11" stroke="#A190FF" transform="rotate(60)"/><ellipse rx="30" ry="11" stroke="#FF6275" transform="rotate(-60)"/></g><circle r="3" fill="#78AEEA"/></svg>
  <div class="brand"><svg viewBox="0 0 64 64"><use href="#mark"/></svg><span><b class="m">MADRID</b><b class="n">TERRITORIO WAIQ</b><b class="p">by PONS</b></span></div>
  <p class="kick">Guion de vídeo · Presentación del programa</p>
  <h1>Protege tu innovación en IA, Web3 y cuántica</h1>
  <p class="lead">Vídeo corto para presentar Madrid Territorio WAIQ en la web y en redes sociales. Se graba casi todo a partir de la propia web, así que no hace falta rodaje.</p>
  <dl class="facts">
    <div><dt>Duración</dt><dd>60 s (+ versión de 20 s)</dd></div>
    <div><dt>Formato</dt><dd>16:9 y 9:16</dd></div>
    <div><dt>Voz en off</dt><dd>{words} palabras</dd></div>
    <div><dt>Idioma</dt><dd>Español (subtítulos)</dd></div>
  </dl>
  <p class="techs"><span style="--c:#4CC3E6">Web3</span><span style="--c:#A190FF">IA</span><span style="--c:#FF6275">Cuántica</span></p>
</header>

<h2>Objetivo y mensaje</h2>
<div class="key">
  <div><b>Para quién</b>Empresas, startups e investigadores de la Comunidad de Madrid que trabajan con IA, Web3 o cuántica.</div>
  <div><b>Qué queremos que hagan</b>Entrar en la web y pedir asesoramiento gratuito (o hacer el diagnóstico de un minuto).</div>
  <div><b>Tono</b>Cercano, seguro y tecnológico. Frases cortas, sin tecnicismos jurídicos.</div>
  <div><b>Dónde se usa</b>Portada de la web, YouTube, LinkedIn, X e Instagram, y en las presentaciones de las jornadas.</div>
</div>
<p class="msg"><b>Mensaje clave:</b> en Madrid Territorio WAIQ te ayudamos gratis a proteger lo que has creado en IA, Web3 y cuántica, a cumplir la normativa europea y a sacarle partido.</p>
<p class="fine">Madrid Territorio WAIQ, un proyecto de PONS IP, Entidad de Enlace de Innovación Tecnológica, cofinanciado por la Comunidad de Madrid y la Unión Europea. Imágenes de referencia tomadas de {WEB}. Diciembre 2026.</p>

<h2 class="page">Guion · versión de 60 segundos</h2>
<p class="sub">Cada escena indica qué se ve (con la imagen de referencia de la web), el texto que aparece en pantalla y lo que dice la voz en off.</p>
{''.join(scene_html(i + 1, s) for i, s in enumerate(SCENES))}

<h2 class="page">Versión corta · 20 segundos</h2>
<p class="sub">Para Reels, Shorts, Stories y LinkedIn en vertical (9:16). Se monta con los mismos planos, grabados en la vista móvil de la web.</p>
<table><thead><tr><th>Tiempo</th><th>Imagen</th><th>Texto en pantalla</th><th>Voz en off</th></tr></thead><tbody>{short_rows()}</tbody></table>

<h2>Cómo producirlo</h2>
<div class="prod">
  <div><h3>Grabar la web</h3><ul>
    <li>Abrir {WEB} en Chrome a pantalla completa (1920 × 1080) y grabar con OBS, Loom o la grabación de pantalla del ordenador.</li>
    <li>Desplazarse despacio, sección a sección, y esperar 2–3 segundos en cada una: las animaciones se mueven solas.</li>
    <li>Ocultar el cursor y las barras del navegador. Para la versión vertical, grabar la web en el móvil.</li>
    <li>Orden de las secciones: Portada → Tecnologías → Asesoramiento → Diagnóstico → Actividades → Herramientas → Guías → Red WAIQ.</li></ul></div>
  <div><h3>Voz, música y subtítulos</h3><ul>
    <li>Voz en off de un locutor o una locutora, ritmo tranquilo (unos 60 segundos para el texto completo).</li>
    <li>Música electrónica suave o ambiental de una biblioteca libre de derechos, siempre por debajo de la voz.</li>
    <li>Subtítulos quemados en el vídeo: en redes muchos lo verán sin sonido.</li>
    <li>Se puede hacer una versión en inglés con la web en inglés (selector ES | EN) y subtítulos en inglés.</li></ul></div>
  <div><h3>Estilo visual</h3><ul>
    <li>Fondo noche <span class="sw" style="background:#070A10"></span>#070A10; botón y llamada a la acción en azul <span class="sw" style="background:#2563EB"></span>#2563EB.</li>
    <li>Colores de las tecnologías: Web3 <span class="sw" style="background:#4CC3E6"></span>cian, IA <span class="sw" style="background:#A190FF"></span>violeta y Cuántica <span class="sw" style="background:#FF6275"></span>rojo.</li>
    <li>Tipografías de la web: Archivo para los titulares y Geist para el resto.</li>
    <li>Transiciones suaves (fundidos), sin efectos llamativos.</li></ul></div>
  <div><h3>Logos y textos obligatorios</h3><ul>
    <li>En el cierre: PONS IP («Entidad de Enlace de Innovación Tecnológica») y «Proyecto cofinanciado por» con los logos de la Comunidad de Madrid, la Unión Europea y Fondos Europeos, como en la portada de la web.</li>
    <li>Confirmar con el responsable del programa las normas de publicidad de la cofinanciación antes de publicar.</li>
    <li>No decir «0 €» ni que el curso de Harvard es gratuito.</li>
    <li>Contacto, si se añade: fundacion@pons.es.</li></ul></div>
</div>

<h2 class="page">Texto completo de la voz en off</h2>
<p class="sub">Para el locutor o la locutora: se lee seguido, con una pequeña pausa entre párrafos.</p>
<div class="voice">{''.join('<p>' + s[5] + '</p>' for s in SCENES)}
<p class="meta">{words} palabras · unos 60 segundos</p></div>
<h2>Versión de 20 segundos</h2>
<div class="voice"><p>{vo_short}</p><p class="meta">{len(vo_short.split())} palabras · unos 20 segundos</p></div>

<h2>Lista de comprobación antes de publicar</h2>
<div class="check"><ul>
  <li>La voz y los subtítulos dicen lo mismo y no hay erratas.</li>
  <li>La dirección web del cierre es la definitiva.</li>
  <li>Aparecen los logos de PONS IP y de cofinanciación al final, al menos 4 segundos.</li>
  <li>No aparece «0 €» ni «Harvard gratuito».</li>
  <li>La música tiene licencia para uso comercial.</li>
  <li>Exportado en 1920 × 1080 (16:9) y 1080 × 1920 (9:16), en MP4.</li>
  <li>Miniatura: la portada con las órbitas sobre Madrid.</li>
  <li>Texto para la publicación en redes con el enlace a la web.</li>
</ul></div>
</body></html>'''

with open(OUT + '.html', 'w', encoding='utf-8') as f:
    f.write(html)
js = f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://{OUT}.html',{{waitUntil:'networkidle'}});await p.pdf({{path:'{OUT}.pdf',format:'A4',printBackground:true,preferCSSPageSize:true}});await b.close()}})();"""
subprocess.run(['node', '-e', js], check=True)
print(OUT + '.pdf', words, 'palabras')
