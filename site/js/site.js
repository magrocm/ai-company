/* MADRID TERRITORIO WAIQ · page interactions (no dependencies) */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const root = document.documentElement;
  const sysReduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let userOff = false; try { userOff = localStorage.getItem('waiq-motion') === 'off'; } catch (e) {}
  const reduce = sysReduce || userOff;
  if (reduce) document.documentElement.dataset.motion = 'off';
  const TECH = { web3: 'Web3', ia: 'IA', q: 'Cuántica', all: 'Varias' };

  /* ── Content ─────────────────────────────────────── */
  const EVENTS = window.WAIQ_EVENTS || [];
  const LOOKS = window.WAIQ_LOOKS || {};
  const KIND = { seminario: 'Formación', jornada: 'Jornada', sector: 'Encuentro sectorial', piloto: 'Piloto', guia: 'Guía' };

  const READS = [
    { t: ['q'], cat: 'Computación cuántica', date: 'Diciembre 2026', title: 'La cuántica ya importa: por qué tu empresa no puede esperar', excerpt: 'No hace falta tener un ordenador cuántico para que la cuántica afecte a tu negocio. Seguridad, patentes y talento: lo que conviene saber hoy.', body: ['La computación cuántica trabaja con cúbits, que pueden combinar estados y entrelazarse entre sí. Para ciertos problemas, como simular moléculas y materiales, optimizar rutas o carteras, o factorizar números muy grandes, promete resultados que ningún ordenador clásico alcanzaría en un tiempo razonable.', 'Su primer impacto en las empresas no llegará por la potencia de cálculo, sino por la seguridad. Buena parte del cifrado actual, como RSA o la criptografía de curva elíptica, se apoya en problemas que un ordenador cuántico suficientemente grande podría resolver. Por eso preocupa la estrategia de «almacenar ahora, descifrar después»: datos robados hoy pueden quedar expuestos dentro de unos años.', 'La respuesta ya existe. En agosto de 2024 el NIST de Estados Unidos publicó los primeros estándares de criptografía post-cuántica (FIPS 203, 204 y 205), y la Unión Europea ha acordado una hoja de ruta para que los Estados miembros empiecen la transición y protejan las infraestructuras críticas hacia 2030.', 'También es una carrera de propiedad intelectual. Las solicitudes de patentes en tecnologías cuánticas crecen cada año y Europa compite con Estados Unidos y China. Proteger el hardware, el software y el conocimiento, con patentes o como secreto empresarial, decidirá quién podrá explotar comercialmente estas tecnologías.', 'Qué hacer ahora: identificar qué datos y sistemas dependen de criptografía vulnerable, preguntar a tus proveedores por su plan post-cuántico, vigilar las patentes de tu sector y formar a tu equipo. WAIQ te acompaña con vigilancia tecnológica, asesoramiento en propiedad intelectual y el seminario sobre activos cuánticos.'] },
    { t: ['web3', 'ia', 'q'], cat: 'Entidad de enlace', date: 'Septiembre 2026', title: 'Qué es Territorio WAIQ y a quién ayuda', excerpt: 'Un programa de PONS IP para llevar la propiedad intelectual a las empresas que trabajan con tecnologías emergentes en Madrid.', body: ['Territorio WAIQ es un programa de PONS IP reconocido como Entidad de Enlace de la Innovación Tecnológica de la Comunidad de Madrid. Su objetivo es acercar la propiedad intelectual a empresas, investigadores y startups que trabajan con tecnologías emergentes.', 'El programa combina asesoramiento individualizado, formación especializada, encuentros sectoriales, pilotos y guías abiertas, en torno a tres tecnologías: Web3 e identidad digital, inteligencia artificial y computación cuántica.', 'Si tu organización tiene una invención, un software o un desarrollo que todavía no ha protegido, WAIQ es el primer paso para entender qué puedes proteger, cómo y en qué plazos.'] },
    { t: ['ia'], cat: 'Inteligencia artificial', date: 'Agosto 2026', title: 'AI Act: por dónde empezar si eres una pyme', excerpt: 'Inventario, clasificación por riesgo y documentación. Tres pasos para no llegar tarde al reglamento europeo.', body: ['El reglamento europeo de inteligencia artificial establece obligaciones que se aplican de forma escalonada. Las pymes que desarrollan o usan sistemas de IA deben saber cuáles les afectan antes de que lleguen los plazos.', 'El primer paso es hacer un inventario de los sistemas de IA que usas o desarrollas, incluidos los que llegan integrados en software de terceros. Después, clasifícalos por nivel de riesgo.', 'El tercer paso es documentar. Conservar la trazabilidad de los datos, las decisiones de diseño y las medidas de supervisión humana es una de las obligaciones más exigidas. Consulta siempre el calendario oficial de aplicación.'] },
    { t: ['q'], cat: 'Seguridad cuántica', date: 'Julio 2026', title: 'Criptografía post-cuántica: el riesgo que llega antes', excerpt: 'Por qué los datos cifrados hoy pueden quedar expuestos mañana, y qué significa para tus patentes y tu información.', body: ['La computación cuántica suficientemente potente podría romper parte de la criptografía actual. Aunque ese ordenador todavía no existe, el riesgo ya es real: los datos robados hoy pueden almacenarse y descifrarse en el futuro.', 'Para la propiedad intelectual, esto afecta a los documentos confidenciales, a los secretos industriales y a los registros que dependen de firmas electrónicas a largo plazo.', 'La recomendación de los organismos de referencia es empezar ya a inventariar qué sistemas cifrados usa tu organización y cuáles deberán migrar a algoritmos resistentes a la computación cuántica.'] },
    { t: ['web3'], cat: 'Identidad digital', date: 'Junio 2026', title: 'Identidad descentralizada y eIDAS 2.0', excerpt: 'Credenciales que controlas tú. Qué son DID y VC, y cómo encajan en el marco europeo de identidad digital.', body: ['Las identidades descentralizadas (DID) permiten a una persona u organización identificarse sin depender de un proveedor central. Las credenciales verificables (VC) son certificados digitales firmados que puedes presentar cuando te los pidan.', 'El marco europeo eIDAS 2.0 impulsa carteras de identidad digital para ciudadanos y empresas, y abre la puerta a usar estas tecnologías con garantías jurídicas.', 'Para una empresa, la pregunta clave es qué parte de su proceso de verificación puede pasar a un modelo descentralizado y qué activos digitales necesita proteger con su estrategia de PI.'] }
  ];

  /* ── Tracks: segmented controls with a sliding thumb ── */
  const tracks = $$('[data-track]');
  function syncTrack(tr) {
    const on = tr.querySelector('input:checked') || tr.querySelector('[aria-pressed="true"]');
    const th = tr.querySelector('.track__thumb');
    if (!th) return;
    const item = on && (on.closest('label') || on);
    tr.classList.toggle('has-sel', !!item);
    tr.dataset.sel = on ? (on.value || on.dataset.f || on.dataset.k || '') : '';
    if (!item || !item.offsetWidth) return;
    th.style.width = item.offsetWidth + 'px';
    th.style.transform = `translateX(${item.offsetLeft}px)`;
  }
  function syncTracks() { tracks.forEach(syncTrack); }
  tracks.forEach(tr => {
    const th = document.createElement('i'); th.className = 'track__thumb'; th.setAttribute('aria-hidden', 'true');
    tr.prepend(th); tr.classList.add('is-live');
    tr.addEventListener('change', () => syncTrack(tr));
    tr.addEventListener('click', () => requestAnimationFrame(() => syncTrack(tr)));
    if ('ResizeObserver' in window) new ResizeObserver(() => syncTrack(tr)).observe(tr);
  });
  if (document.fonts) document.fonts.ready.then(syncTracks);

  /* ── Agenda ──────────────────────────────────────── */
  const evBox = $('#eventos');
  const slug = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  EVENTS.forEach(e => { e.id = slug(e.title); });
  const tone = e => e.t.length === 1 ? e.t[0] : 'all';
  const monOf = w => w.replace(/\s*\d{4}$/, '').split('–').map(x => x.trim().slice(0, 3).toUpperCase()).join('–');
  const yrOf = e => (e.when.match(/\d{4}/) || [''])[0];
  const tagsOf = e => e.t.length === 3 ? `<span class="t c-all">Web3 · IA · Cuántica</span>` : e.t.map(t => `<span class="t c-${t}">${TECH[t]}</span>`).join('');
  const acts = (i, cls, extra = '') => `<div class="${cls}"><button class="btn btn--solid btn--sm" type="button" data-inv="${i}">Ver invitación</button><button class="btn btn--line btn--sm" type="button" data-signup="${i}">Inscribirme</button>${extra}</div>`;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  /* Each jornada and encuentro shows its video once it has been held (add `video: 'https://…'` to the event) */
  const vidOf = e => e.video ? `<a class="ev-vid" href="${esc(e.video)}" target="_blank" rel="noopener">${PLAY}<span>Ver el vídeo</span></a>` : `<p class="ev-vid is-soon">${PLAY}<span>Vídeo disponible después del acto</span></p>`;
  /* Seminars: attendance certificate (add `cert: 'certificados/…pdf'` to the event once issued) */
  const certOf = (e, i) => e.cert ? `<a class="btn btn--line btn--sm crs__cert" href="${esc(e.cert)}" download>${DL}Descargar certificado</a>` : `<button class="btn btn--line btn--sm crs__cert" type="button" data-cert="${i}">${DL}Descargar certificado</button>`;
  const DL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>';
  $$('.sum[data-y]').forEach(a => {
    const i = EVENTS.findIndex(e => e.summer && yrOf(e) === a.dataset.y);
    $$('[data-inv]', a).forEach(b => { b.dataset.inv = i; });
    $$('[data-signup]', a).forEach(b => { b.dataset.signup = i; });
  });
  const nTrain = {};
  /* Formación: a numbered catalogue */
  $('#train-list').innerHTML = EVENTS.map((e, i) => {
    if (e.k !== 'seminario' || e.summer) return '';
    const y = yrOf(e); nTrain[y] = (nTrain[y] || 0) + 1;
    return `<article class="evc crs tone-${tone(e)}" id="ev-${e.id}" data-k="seminario" data-t="${e.t.join(' ')}" data-y="${yrOf(e)}">
      <span class="crs__n" aria-hidden="true">${String(nTrain[yrOf(e)]).padStart(2, '0')}</span>
      <p class="crs__when"><b>${esc(e.when.replace(/\s*\d{4}$/, ''))}</b><span>${esc(yrOf(e))}</span></p>
      <div class="crs__body"><p class="crs__k">Seminario · ${esc(e.where)}</p><h4>${esc(e.title)}</h4><p>${esc(e.desc)}</p><div class="ev__meta">${tagsOf(e)}</div></div>
      ${acts(i, 'crs__act', certOf(e, i))}
    </article>`;
  }).join('');
  /* Jornadas: big feature cards along the year */
  const LBL = e => e.intl ? 'Encuentro internacional' : e.pilots ? 'Jornada de pilotos' : e.closing ? 'Jornada de clausura' : 'Acto de presentación';
  $('#jor-list').innerHTML = EVENTS.map((e, i) => {
    if (e.k !== 'jornada') return '';
    return `<article class="evc jor lk-${e.look}" id="ev-${e.id}" data-k="jornada" data-t="${e.t.join(' ')}" data-y="${yrOf(e)}">
      <div class="jor__art" aria-hidden="true">${(LOOKS[e.look] || {}).art || ''}</div>
      <p class="jor__when"><b>${esc(e.when.replace(/\s*\d{4}$/, ''))}</b> ${esc(yrOf(e))}</p>
      <p class="jor__k">${esc(LBL(e))}</p>
      <h4>${esc(e.title)}</h4><p class="jor__d">${esc(e.desc)}</p>
      <p class="jor__where">${esc(e.where)}</p>
      ${vidOf(e)}
      ${acts(i, 'jor__act')}
    </article>`;
  }).join('');
  /* Encuentros sectoriales: photo cards, one picture per sector */
  const SECTOR_PHOTO = { 'Tecnológico y startups': 'tecnologico', 'Industrial y manufacturero': 'industrial', 'Servicios y consultoría': 'servicios', 'Salud y biotecnología': 'salud', 'Regulación': 'regulacion', 'Financiación': 'financiacion', 'Comercialización': 'comercializacion', 'Transferencia': 'transferencia' };
  $('#days-list').innerHTML = EVENTS.map((e, i) => {
    if (e.k !== 'sector') return '';
    const ph = SECTOR_PHOTO[e.sector];
    return `<article class="evc sct tone-${tone(e)}" id="ev-${e.id}" data-k="sector" data-t="${e.t.join(' ')}" data-y="${yrOf(e)}">
      <div class="sct__ph">${ph ? `<img src="assets/sectors/${ph}.jpg" alt="" loading="lazy" width="800" height="500">` : ''}<span class="sct__date"><b>${esc(monOf(e.when))}</b>${esc(yrOf(e))}</span><h4 class="sct__name">${esc((t => t.charAt(0).toUpperCase() + t.slice(1))(e.title.replace('Encuentro sectorial: ', '')))}</h4></div>
      <div class="sct__main"><p>${esc(e.desc)}</p><div class="ev__meta">${tagsOf(e)}<span class="sct__where">${esc(e.where)}</span></div>${vidOf(e)}${acts(i, 'sct__act')}</div>
    </article>`;
  }).join('');

  /* Invitations: one per event, linkable as #invitacion/<slug> */
  const PROG = {
    seminario: ['Bienvenida y presentación del programa', 'Ponencias de expertos en propiedad industrial y regulación', 'Casos prácticos y debate', 'Preguntas y certificado de asistencia'],
    jornada: ['Bienvenida institucional', 'Mesas de expertos y casos de éxito', 'Presentación de los servicios WAIQ', 'Networking con empresas, centros e inversores']
  };
  const inv = $('#inv');
  let invEv = null;
  const invURL = e => location.href.split('#')[0] + '#invitacion/' + e.id;
  const invKind = e => e.summer ? 'Curso de verano' : e.k === 'sector' ? 'Encuentro sectorial' : e.k === 'jornada' ? (e.intl ? 'Encuentro anual' : e.pilots ? 'Jornada' : e.closing ? 'Clausura' : 'Presentación') : 'Formación';
  const invKick = e => e.summer ? 'Te invitamos al curso de verano' : e.k === 'sector' ? 'Te invitamos al encuentro sectorial' : e.k === 'jornada' ? (e.intl ? 'Te invitamos al encuentro internacional' : e.pilots ? 'Te invitamos a la presentación de los pilotos' : e.closing ? 'Te invitamos a la jornada de clausura' : 'Te invitamos al acto de presentación') : 'Te invitamos al seminario';
  const li = a => (a || []).map(x => `<li>${esc(x)}</li>`).join('');
  const openInv = (e, push) => {
    invEv = e;
    const L = LOOKS[e.look] || LOOKS.launch || { layout: 'poster', dark: true, art: '' };
    const card = $('#inv-card');
    card.className = `inv__card ivc ivc--${L.layout} lk-${e.look || 'launch'} ${L.dark ? 'is-dark' : 'is-light'}`;
    card.innerHTML = `
      <div class="ivc__art" aria-hidden="true">${L.art}</div>
      <div class="ivc__stub" aria-hidden="true"><span>${esc(invKind(e))}</span><b>${esc(monOf(e.when))}</b><small>${esc(yrOf(e))}</small></div>
      <div class="ivc__main">
        <p class="ivc__brand"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#mark"/></svg><span><b>MADRID TERRITORIO WAIQ</b><small>by PONS · Nodo de enlace</small></span></p>
        <p class="ivc__kick">${esc(invKick(e))}${e.sector ? ' · ' + esc(e.sector) : ''}</p>
        <h2 id="inv-t">${esc(e.title)}</h2>
        <p class="ivc__intro">${esc(e.intro || e.desc)}</p>
        <dl class="ivc__facts">
          <div><dt>Fecha</dt><dd>${esc(e.when)}<small>${e.summer ? 'Fechas por confirmar' : 'Día y hora por confirmar'}</small></dd></div>
          <div><dt>Lugar</dt><dd>${esc(e.where)}</dd></div>
          <div><dt>Formato</dt><dd>${esc(e.fmt || KIND[e.k])}</dd></div>
          <div><dt>Inscripción</dt><dd>${e.summer ? 'Preinscripción abierta' : 'Gratuita'}<small>${e.summer ? esc(e.price || '') : 'Plazas limitadas · previa inscripción'}</small></dd></div>
        </dl>
        <div class="ivc__cols">
          <div><p class="ivc__h">Dirigido a</p><ul>${li(e.who)}</ul></div>
          <div><p class="ivc__h">Te llevas</p><ul>${li(e.take)}</ul></div>
        </div>
        <div class="ivc__prog"><p class="ivc__h">${e.summer ? 'Programa' : 'Programa provisional'}</p>
          <ol>${(e.prog || PROG[e.k] || []).map(x => Array.isArray(x) ? `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>` : `<li><b></b><span>${esc(x)}</span></li>`).join('')}</ol></div>
        <div class="ev__meta ivc__tech">${tagsOf(e)}</div>
        <div class="cofin cofin--inv" role="group" aria-label="Proyecto cofinanciado">
          <span class="cofin__t">Proyecto cofinanciado por</span>
          <img src="assets/logos/comunidad-madrid.webp" width="268" height="360" alt="Comunidad de Madrid">
          <img src="assets/logos/ue-cofinanciado.webp" width="360" height="358" alt="Cofinanciado por la Unión Europea">
          <img class="cofin__fe" src="assets/logos/fondos-europeos.webp" width="360" height="88" alt="Fondos Europeos">
        </div>
      </div>`;
    $('#inv-ok').textContent = '';
    $('#inv-go').textContent = e.summer ? 'Preinscribirme' : 'Reservar mi plaza';
    if (push) history.replaceState(null, '', '#invitacion/' + e.id);
    if (inv.showModal && !inv.open) inv.showModal();
    inv.scrollTop = 0;
  };
  const closeInv = () => { if (inv.open) inv.close(); };
  inv.addEventListener('close', () => { if (location.hash.indexOf('#invitacion/') === 0) history.replaceState(null, '', location.pathname + location.search + '#eventos'); });
  inv.addEventListener('click', e => { if (e.target === inv) closeInv(); });
  $('#inv-x').addEventListener('click', closeInv);
  $('#inv-share').addEventListener('click', async () => {
    if (!invEv) return;
    const url = invURL(invEv), ok = $('#inv-ok');
    try {
      if (navigator.share) { await navigator.share({ title: invEv.title, text: 'Invitación · Madrid Territorio WAIQ', url }); return; }
      await navigator.clipboard.writeText(url); ok.textContent = 'Enlace copiado. Pégalo en un correo o mensaje.';
    } catch (err) { if (err && err.name === 'AbortError') return; ok.textContent = 'Copia este enlace: ' + url; }
  });
  const fromHash = () => {
    const m = location.hash.match(/^#invitacion\/([\w-]+)/); if (!m) return;
    const e = EVENTS.find(x => x.id === m[1]); if (e) openInv(e, false);
  };
  window.addEventListener('hashchange', fromHash);
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-inv]'); if (!b) return;
    const ev = EVENTS[+b.dataset.inv]; if (ev) openInv(ev, true);
  });

  const applyAgenda = () => {
    const f = root.dataset.focus, yr = $('#eventos').dataset.year || '2027';
    const count = (list, empty, out, one, many) => {
      let n = 0;
      $$('.evc', $(list)).forEach(el => { const ok = el.dataset.y === yr && (f === 'all' || el.dataset.t.split(' ').includes(f)); el.hidden = !ok; if (ok) n++; });
      $(empty).hidden = n > 0;
      const o = $(out); if (o) o.textContent = `${n} ${n === 1 ? one : many}${f !== 'all' ? ' de ' + TECH[f] : ''}`;
    };
    count('#train-list', '#train-empty', '#train-count', 'seminario', 'seminarios');
    count('#days-list', '#days-empty', '#days-count', 'encuentro', 'encuentros');
    count('#jor-list', '#jor-empty', '#jor-count', 'jornada', 'jornadas');
  };

  /* ── Articles ────────────────────────────────────── */
  const readBox = $('#reads');
  const ART = `<svg class="read__art" viewBox="-60 -60 120 120" aria-hidden="true"><g fill="none" stroke-width=".8"><circle r="46" stroke="rgba(255,255,255,.28)"/><ellipse rx="46" ry="14" stroke="#FF6275"/><ellipse rx="14" ry="46" stroke="rgba(255,98,117,.45)"/><g class="read__spin"><ellipse rx="46" ry="30" stroke="#A190FF" transform="rotate(35)"/></g></g><line x1="0" y1="0" x2="26" y2="-34" stroke="#fff" stroke-width="1.4"/><circle cx="26" cy="-34" r="3.2" fill="#FF6275"/><circle r="2.4" fill="#fff"/></svg>`;
  readBox.innerHTML = READS.map((a, i) => `<button type="button" class="read${i === 0 ? ' read--big' : ''}" data-read="${i}" data-t="${a.t.join(' ')}">${i === 0 ? ART : ''}
    <small>${esc(a.cat)} · ${esc(a.date)}</small><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p></button>`).join('');
  const dlg = $('#dlg');
  readBox.addEventListener('click', e => {
    const b = e.target.closest('[data-read]'); if (!b) return;
    const a = READS[+b.dataset.read];
    $('#dlg-m').textContent = `${a.cat} · ${a.date}`;
    $('#dlg-t').textContent = a.title;
    $('#dlg-b').innerHTML = a.body.map(p => `<p>${esc(p)}</p>`).join('');
    if (dlg.showModal) dlg.showModal();
  });
  $('#dlg-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  const applyReads = () => {
    const f = root.dataset.focus;
    $$('.read', readBox).forEach(el => { el.hidden = false; });
  };

  /* ── Focus: one control re-grades the whole page ─── */
  const setFocus = (f, opts = {}) => {
    if (!TECH[f]) f = 'all';
    root.dataset.focus = f;
    $$('.focus button, .tpick button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
    $$('.tech').forEach(t => t.classList.toggle('is-sel', t.dataset.t === f));
    $$('.line__list[data-t]').forEach(l => { l.hidden = l.dataset.t !== f; });
    applyAgenda(); applyReads(); syncTracks();
    if (!opts.keepForm) $('#f-tech').value = f;
    try { localStorage.setItem('waiq-focus', f); } catch (e) {}
    window.dispatchEvent(new CustomEvent('waiq:focus', { detail: f }));
  };
  $$('.focus button, .tpick button').forEach(b => b.addEventListener('click', () => setFocus(b.dataset.f)));
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
    setFocus(b.dataset.pick);
    if (b.dataset.go) $('#' + b.dataset.go).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));
  $$('.tag').forEach(b => b.addEventListener('click', () => {
    setFocus(b.dataset.f);
    $('#tecnologias').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));
  setFocus('all', { keepForm: true });

  /* ── Form ────────────────────────────────────────
     Every "Inscribirme / Reservar / Inscribe tu entidad / Avísame" button on the page lands here,
     pre-filled. Delivery: POST to data-endpoint when IT sets one; otherwise a ready-written email to
     data-mailto opens in the visitor's mail app (nothing is lost while the endpoint is pending). */
  const form = $('#join-form');
  const actSel = $('#f-act');
  const chip = $('#route-chip');
  const KIND_UI = {
    asesoramiento: ['Solicita tu asesoramiento.', 'Enviar solicitud', 'Solicitud de asesoramiento'],
    curso: ['Inscríbete en la formación.', 'Enviar inscripción', 'Inscripción en formación'],
    jornada: ['Reserva tu plaza.', 'Enviar inscripción', 'Inscripción en jornada']
  };
  const fillActs = () => {
    const tipo = form.tipo.value;
    const want = tipo === 'curso' ? ['seminario'] : tipo === 'jornada' ? ['jornada', 'sector'] : ['seminario', 'jornada', 'sector'];
    const keep = actSel.value;
    actSel.innerHTML = '<option value="">Ninguna en concreto</option>' + EVENTS.filter(e => want.includes(e.k))
      .map(e => `<option value="${esc(e.title)}">${esc(e.title)} · ${esc(e.when)}</option>`).join('');
    if ([...actSel.options].some(o => o.value === keep)) actSel.value = keep;
    const ui = KIND_UI[tipo] || KIND_UI.asesoramiento;
    const h = $('#join-t'); if (h) h.textContent = ui[0];
    form.querySelector('button[type="submit"]').textContent = ui[1];
  };
  const setChip = (text, kind) => {
    chip.textContent = text || ''; chip.hidden = !text;
    if (kind) chip.dataset.kind = kind; else delete chip.dataset.kind;
  };
  const userChange = () => { if (chip.dataset.kind === 'act') setChip(''); };
  $$('input[name="tipo"]', form).forEach(r => r.addEventListener('change', () => { fillActs(); userChange(); }));
  actSel.addEventListener('change', userChange);
  fillActs();

  /* Scroll to the form itself: on phones the intro sits above it and hid the fields. */
  const goForm = (tipo, act, msg, chipText, chipKind) => {
    const r = form.querySelector(`input[name="tipo"][value="${tipo}"]`); if (r) r.checked = true;
    fillActs();
    actSel.value = act || '';
    if (msg != null) $('#f-msg').value = msg;
    setChip(chipText, chipKind);
    $('#msg-ok').classList.remove('is-on'); $('#msg-warn').classList.remove('is-on'); $('#msg-mail').classList.remove('is-on');
    syncTracks();
    const target = matchMedia('(max-width: 900px)').matches ? form : $('#inscripcion');
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => $('#f-name').focus({ preventScroll: true }), reduce ? 0 : 700);
  };
  const signupEvent = ev => {
    if (!ev) return;
    goForm(ev.k === 'seminario' ? 'curso' : 'jornada', ev.title, null, `${ev.summer ? 'Preinscripción' : 'Inscripción'} · ${ev.title} · ${ev.when}`, 'act');
    $('#f-tech').value = ev.t.length === 1 ? ev.t[0] : 'all';
  };
  window.WAIQ_FORM = { go: goForm };
  /* One delegated listener, so buttons added or moved later (red de enlace, agenda…) keep working. */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-signup],[data-join],[data-notify]');
    const d = t && t.closest('dialog'); if (d && d.open) d.close();  /* e.g. "Inscribe tu entidad" inside a red de enlace dialog */
    const s = e.target.closest('[data-signup]');
    if (s) { e.preventDefault(); signupEvent(EVENTS[+s.dataset.signup]); return; }
    const j = e.target.closest('[data-join]');
    if (j) {
      e.preventDefault();
      const cat = j.dataset.join;
      goForm('asesoramiento', '', 'Quiero que mi entidad forme parte de la red de enlace Territorio WAIQ' + (cat ? ', en la categoría «' + cat + '»' : '') + '.\nEntidad: ',
        'Alta en la red de enlace' + (cat ? ' · ' + cat : ''), 'join');
      return;
    }
    const n = e.target.closest('[data-notify]');
    if (n) { e.preventDefault(); goForm('curso', '', 'Quiero recibir la guía «' + n.dataset.notify + '» cuando se publique.', 'Aviso de publicación · ' + n.dataset.notify, 'notify'); }
  });
  $('#inv-go').addEventListener('click', () => { const e = invEv; closeInv(); signupEvent(e); });
  fromHash();

  function showErr(el, on) {
    const err = $('#e-' + el.id); if (!err) return;
    err.hidden = !on; el.setAttribute('aria-invalid', String(on));
    if (on) el.setAttribute('aria-describedby', err.id); else el.removeAttribute('aria-describedby');
    el.closest('.field, .check')?.classList.toggle('is-bad', on);
  }
  ['f-name', 'f-org', 'f-mail', 'f-ok'].forEach(id => { const el = $('#' + id); el.addEventListener(id === 'f-ok' ? 'change' : 'input', () => { if (el.getAttribute('aria-invalid') === 'true') showErr(el, false); }); });

  /* The request as plain text: used for the email and for "copy" when no mail app opens. */
  const mailTo = (form.dataset.mailto || '').trim();
  const composeMail = () => {
    const v = id => $('#' + id).value.trim();
    const tipo = form.tipo.value, ui = KIND_UI[tipo] || KIND_UI.asesoramiento;
    const actTxt = actSel.value ? actSel.selectedOptions[0].textContent : '';
    const msg = v('f-msg').slice(0, 1200);
    const origin = !chip.hidden && chip.dataset.kind !== 'act' ? chip.textContent : '';
    const lines = [
      ui[2] + ' · Madrid Territorio WAIQ', '',
      'Tipo: ' + { asesoramiento: 'Asesoramiento', curso: 'Formación', jornada: 'Jornada' }[tipo],
      actTxt ? 'Actividad: ' + actTxt : null,
      origin ? 'Origen: ' + origin : null,
      'Nombre y apellidos: ' + v('f-name'),
      'Empresa o entidad: ' + v('f-org'),
      'Correo electrónico: ' + v('f-mail'),
      v('f-role') ? 'Cargo: ' + v('f-role') : null,
      'Tecnología: ' + $('#f-tech').selectedOptions[0].textContent,
      msg ? '\nMensaje:\n' + msg : null,
      '', 'Acepto la política de privacidad y el tratamiento de mis datos para gestionar esta solicitud.',
      'Enviado desde ' + location.href.split('#')[0]
    ];
    const subject = `WAIQ · ${ui[2]} · ${actSel.value || v('f-org')}`;
    const body = lines.filter(x => x !== null).join('\n');
    return { subject, body, href: `mailto:${mailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}` };
  };
  const mailBox = $('#msg-mail');
  if (mailTo) {
    $('#mail-to').textContent = mailTo; $('#mail-to2').textContent = mailTo;
    $('#mail-hint').hidden = false; $('#mail-hint-to').textContent = mailTo;
  }
  $('#mail-copy').addEventListener('click', async () => {
    const m = composeMail(), out = $('#mail-copied');
    const text = `Para: ${mailTo}\nAsunto: ${m.subject}\n\n${m.body}`;
    try { await navigator.clipboard.writeText(text); out.textContent = 'Copiada. Pégala en un correo a ' + mailTo + '.'; }
    catch (err) { out.textContent = 'No se ha podido copiar automáticamente. Escribe a ' + mailTo + ' con estos datos.'; }
  });
  const openMail = href => { const a = document.createElement('a'); a.href = href; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    $('#msg-ok').classList.remove('is-on'); $('#msg-warn').classList.remove('is-on'); mailBox.classList.remove('is-on');
    const bad = [['f-name', el => el.value.trim()], ['f-org', el => el.value.trim()], ['f-mail', el => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())], ['f-ok', el => el.checked]]
      .filter(([id, ok]) => { const el = $('#' + id), good = ok(el); showErr(el, !good); return !good; });
    if (bad.length) { $('#' + bad[0][0]).focus(); return; }
    if ($('#f-web').value) { $('#msg-ok').classList.add('is-on'); form.reset(); return; }
    const endpoint = (form.dataset.endpoint || '').trim();
    const viaMail = () => {
      const m = composeMail();
      $('#mail-again').href = m.href; $('#mail-copied').textContent = '';
      mailBox.classList.add('is-on');
      openMail(m.href);
      mailBox.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    };
    if (!endpoint) {
      if (mailTo) return viaMail();
      $('#msg-warn').classList.add('is-on'); return;
    }
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      $('#msg-ok').classList.add('is-on'); form.reset(); setChip(''); fillActs(); syncTracks();
      $('#msg-ok').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    } catch (err) {
      if (mailTo) viaMail();
      else { $('#msg-warn').textContent = 'No se ha podido enviar. Inténtalo de nuevo en unos minutos.'; $('#msg-warn').classList.add('is-on'); }
    } finally { btn.disabled = false; }
  });

  /* ── Diagnostic ──────────────────────────────────── */
  const dForm = $('#diag-form');
  const PROF = [['A', 'Plataforma de consultas'], ['B', 'Consultas e informes'], ['C', 'Mentoría e informes']];
  let route = null;
  const diagnose = () => {
    const v = Object.fromEntries(new FormData(dForm));
    const n = ['who', 'tech', 'stage', 'need'].filter(k => v[k]).length;
    $$('.result .meter span').forEach((s, i) => s.classList.toggle('on', i < n));
    if (n < 4) { route = null; return; }
    let lvl = { idea: 0, dev: 1, market: 2 }[v.stage];
    if (v.who === 'empresa' || v.need === 'fund') lvl = Math.max(lvl, 1);
    if (v.who === 'empresa' && v.stage === 'market') lvl = 2;
    if (v.who === 'inv' && v.need === 'learn') lvl = 0;
    const t = v.tech;
    const tx = { web3: 'Web3', ia: 'la IA', q: 'la cuántica', all: 'tus tecnologías' }[t];
    const items = [];
    if (v.need === 'protect') items.push(lvl === 2 ? ['Informe de activos intangibles', ' y estrategia de protección para ' + tx + '.'] : ['Diagnóstico de tu cartera de PI', ': qué puedes proteger en ' + tx + ', cómo y en qué plazos.']);
    if (v.need === 'comply') items.push({ web3: ['Encaje regulatorio', ': RGPD en blockchain, MiCA y eIDAS 2.0.'], ia: ['Hoja de ruta AI Act', ' y herramienta de evaluación ética (piloto 01).'], q: ['Preparación post-cuántica', ': inventario de sistemas cifrados y plan de migración.'], all: ['Hoja de ruta regulatoria', ' para Web3, IA y cuántica.'] }[t]);
    if (v.need === 'fund') items.push(['Informe sobre posibilidades de financiación', ' y contacto con inversores en las jornadas.']);
    const sem = EVENTS.find(e => e.k === 'seminario' && (t === 'all' ? e.t.length === 3 : e.t.length === 1 && e.t[0] === t)) || EVENTS.find(e => e.k === 'seminario' && e.t.includes(t));
    if (sem) items.push(['Seminario: ' + sem.title, ' (' + sem.when + ').']);
    if (v.need === 'learn' || v.stage === 'idea') items.push(['Curso de verano en Harvard', ', junio de 2027, en el Real Colegio Complutense (Cambridge, EE. UU.).']);
    if (v.who === 'inv') items.push(['Transferencia universidad-empresa', ' y comité de enlace con la industria.']);
    if (t !== 'q' && (v.need === 'comply' || v.need === 'protect')) items.push([t === 'web3' ? 'Piloto de identidad DID/VC' : 'Piloto de evaluación ética para el AI Act', ', noviembre de 2027.']);
    const who = { startup: 'Startup', pyme: 'Pyme', empresa: 'Empresa en crecimiento', inv: 'Investigador o universidad' }[v.who];
    $('#r-prof').textContent = 'Perfil ' + PROF[lvl][0];
    $('#r-prof-t').textContent = PROF[lvl][1];
    $('#r-title').textContent = `Tu ruta: ${who.toLowerCase()} en ${tx}.`;
    $('#r-list').innerHTML = items.slice(0, 4).map(([b, r]) => `<li><b>${esc(b)}</b>${esc(r)}</li>`).join('');
    route = { tipo: v.need === 'learn' && sem ? 'curso' : 'asesoramiento', act: sem ? sem.title : '', tech: t, prof: PROF[lvl][0],
      msg: `Perfil ${PROF[lvl][0]} · ${who} · ${TECH[t]} · ${dForm.querySelector('input[name="stage"]:checked').dataset.long} · ${dForm.querySelector('input[name="need"]:checked').dataset.long}` };
    if (t !== root.dataset.focus) setFocus(t);
  };
  dForm.addEventListener('change', () => {
    const had = !!route;
    diagnose();
    if (!had && route && matchMedia('(max-width: 900px)').matches) {
      setTimeout(() => $('#result').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), reduce ? 0 : 260);
    }
  });
  $('#r-go').addEventListener('click', e => {
    if (!route) return;
    e.preventDefault();
    goForm(route.tipo, route.act, route.msg, `Ruta del diagnóstico · Perfil ${route.prof} · ${TECH[route.tech]}`, 'route');
    $('#f-tech').value = route.tech;
  });

  /* ── Legal texts (provisional, pending legal review) ── */
  const LEGAL = {
    aviso: ['Aviso legal', ['Titular del sitio: PONS IP, S.A., con domicilio en Glorieta de Rubén Darío 4, 28010 Madrid.', 'Madrid Territorio WAIQ es una actividad de PONS IP como Entidad de Enlace de la Innovación Tecnológica de la Comunidad de Madrid, cofinanciada por la Comunidad de Madrid y por el Fondo Europeo de Desarrollo Regional (FEDER).', 'Los contenidos de esta web tienen carácter informativo y no constituyen asesoramiento jurídico. Las fechas y cifras del programa son previsiones y pueden cambiar.', 'Las marcas y logotipos de las entidades citadas pertenecen a sus titulares.']],
    privacidad: ['Política de privacidad', ['Responsable: PONS IP, S.A., Glorieta de Rubén Darío 4, 28010 Madrid.', 'Finalidad: gestionar tu solicitud de asesoramiento, formación o participación en jornadas, y comunicarte información sobre el programa Madrid Territorio WAIQ.', 'Legitimación: tu consentimiento, que puedes retirar en cualquier momento.', 'Destinatarios: no se ceden datos a terceros, salvo a la Comunidad de Madrid y a los organismos que gestionan los fondos FEDER, a efectos de justificación de la ayuda, y cuando exista una obligación legal.', 'Conservación: mientras dure el programa y, después, durante los plazos legales de justificación de la ayuda.', 'Derechos: puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad dirigiéndote al responsable, y reclamar ante la Agencia Española de Protección de Datos (aepd.es).', 'El diagnóstico de esta web se calcula en tu navegador: tus respuestas no se envían ni se guardan.']],
    cookies: ['Cookies', ['Esta web no utiliza cookies de seguimiento, analítica ni publicidad.', 'Solo guarda en tu navegador la tecnología que eliges (Web3, IA o cuántica) para mostrarte la página adaptada en tu próxima visita. Puedes borrarla desde la configuración de tu navegador.']],
  };
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-cert]'); if (!c) return;
    const ev = EVENTS[+c.dataset.cert]; if (!ev) return;
    $('#dlg-m').textContent = 'Formación · Certificado de asistencia';
    $('#dlg-t').textContent = ev.title;
    $('#dlg-b').innerHTML = ['El certificado de asistencia se podrá descargar aquí cuando termine el seminario (' + ev.when + ').', 'Lo reciben las personas inscritas que asistan a la sesión completa, presencial o en línea. Si no lo encuentras, escríbenos a fundacion@pons.es.'].map(p => `<p>${esc(p)}</p>`).join('');
    if (dlg.showModal) dlg.showModal();
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-legal]'); if (!a) return;
    e.preventDefault();
    const [t, body] = LEGAL[a.dataset.legal];
    $('#dlg-m').textContent = 'Información legal · Versión provisional';
    $('#dlg-t').textContent = t;
    $('#dlg-b').innerHTML = body.map(p => `<p>${esc(p)}</p>`).join('');
    if (dlg.showModal) dlg.showModal();
  });
  $('#year').textContent = Math.max(2026, new Date().getFullYear());

  /* ── Agenda: programme news ───────────────────────── */
  const NEWS = [
    { when: 'Enero 2027', where: 'Fundación PONS · Madrid y en línea', title: 'Presentación oficial de Madrid Territorio WAIQ', text: 'Arranca el programa. Presentamos los servicios gratuitos de asesoramiento, el calendario de seminarios y jornadas de 2027, los dos pilotos y la red de entidades colaboradoras.', tag: 'Fecha por confirmar', act: 'Presentación oficial de Madrid Territorio WAIQ' },
    { when: 'Enero 2027', title: 'Abiertas las solicitudes de asesoramiento', text: 'Empresas, startups e investigadores pueden pedir asesoramiento gratuito en propiedad intelectual, ética y regulación de Web3, IA y cuántica.', href: '#diagnostico', cta: 'Haz tu diagnóstico' },
    { when: 'Junio 2027', title: 'Curso de verano WAIQ en Harvard', text: 'Tres días en el Real Colegio Complutense de Harvard sobre Web3, IA y computación cuántica, desde las dimensiones técnica, legal y ética.', href: '#verano', cta: 'Ver el curso' },
    { when: 'Noviembre 2027', title: 'Presentación de los pilotos WAIQ', text: 'Identidad descentralizada DID/VC y evaluación ética para el AI Act, presentadas a empresas y publicadas en acceso abierto.', href: '#pilotos', cta: 'Ver pilotos' },
    { when: 'Noviembre 2027', title: 'Primera guía de gobernanza: IA ética y evaluación de riesgos', text: 'Protocolo de auditoría para pymes, casos prácticos y lista de comprobación de conformidad con el AI Act, de descarga libre.', href: '#guias', cta: 'Ver guías' },
    { when: 'Enero 2028', title: 'Arranca el segundo año de Madrid Territorio WAIQ', text: 'Nuevo calendario de seminarios y encuentros sectoriales, validación de los pilotos con empresas y dos nuevas guías tecnológicas.', href: '#eventos', cta: 'Ver el programa 2028' },
    { when: 'Junio 2028', title: 'Guía 2: identidad descentralizada y Web3 responsable', text: 'DID/VC en la práctica, RGPD en blockchain, MiCA y gobernanza de DAOs, de acceso libre.', href: '#guias', cta: 'Ver guías' },
    { when: 'Junio 2028', title: 'Curso de verano WAIQ en Harvard 2028', text: 'Nueva edición en el Real Colegio Complutense de Harvard sobre Web3, IA y computación cuántica.', href: '#verano-2028', cta: 'Ver el curso' },
    { when: 'Septiembre 2028', lead: true, where: 'Madrid · híbrido', title: 'Encuentro Internacional WAIQ-Madrid 2028', text: 'El encuentro anual de la red: ponentes internacionales, hubs europeos y globales de IA, Web3 y cuántica y el ecosistema madrileño.', tag: 'Fecha por confirmar', act: 'Encuentro Internacional WAIQ-Madrid 2028' },
    { when: 'Noviembre 2028', title: 'Guía 3: tecnologías cuánticas en la Comunidad de Madrid', text: 'Patentes cuánticas, secretos empresariales y transferencia universidad–empresa.', href: '#guias', cta: 'Ver guías' },
    { when: 'Diciembre 2028', title: 'Jornada de clausura del programa', text: 'Balance de resultados 2027–2028: asesoramiento, formación, pilotos, guías y red de enlace.', href: '#jornadas', cta: 'Ver jornadas' },
  ];
  NEWS.forEach(n => { n.y = (n.when.match(/\d{4}/) || [''])[0]; });
  if (!NEWS.some(n => n.lead && n.y === '2027')) NEWS[0].lead = true;
  let lead = NEWS[0];
  const renderNews = y => {
    const items = NEWS.filter(n => n.y === y);
    lead = items.find(n => n.lead) || items[0];
    const rest = items.filter(n => n !== lead);
    $('#news').innerHTML = `<article class="news__lead spot">
      <svg class="news__orb" viewBox="-40 -40 80 80" aria-hidden="true"><g fill="none" stroke-width="1.4"><ellipse rx="30" ry="11" stroke="#4CC3E6"/><ellipse rx="30" ry="11" stroke="#A190FF" transform="rotate(60)"/><ellipse rx="30" ry="11" stroke="#FF6275" transform="rotate(-60)"/></g><circle r="5" fill="#78AEEA"/></svg>
      <p class="news__meta"><span class="news__live">Próximamente</span>${esc(lead.when)} · ${esc(lead.where || '')}</p>
      <h3>${esc(lead.title)}</h3><p>${esc(lead.text)}</p>
      <div class="news__act"><button class="btn btn--solid btn--lift" type="button" id="news-go">Reserva tu plaza</button><small>${esc(lead.tag || '')}</small></div>
    </article>
    <ol class="news__list">${rest.map(n => `<li class="spot"><p class="news__meta">${esc(n.when)}</p><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p><a href="${n.href}">${esc(n.cta)} <span aria-hidden="true">→</span></a></li>`).join('')}</ol>`;
  };
  $('#news').addEventListener('click', e => { if (!e.target.closest('#news-go')) return; const ev = EVENTS.find(x => x.title === lead.act); if (ev) signupEvent(ev); else goForm('jornada', lead.act); });

  /* ── One programme year for the whole page (2027 / 2028), remembered in the browser ── */
  const setYear = y => {
    if (y !== '2027' && y !== '2028') y = '2027';
    root.dataset.year = y;
    try { localStorage.setItem('waiq-year', y); } catch (e) {}
    $$('.yrs button[data-y]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.y === y)));
    $$('[data-y]:not(button):not(.evc)').forEach(el => { el.hidden = el.dataset.y !== y; });
    $$('[data-yr-label]').forEach(el => { el.textContent = y; });
    $('#eventos').dataset.year = y;
    applyAgenda(); renderNews(y); syncTracks();
  };
  $$('.yrs').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button[data-y]'); if (b) setYear(b.dataset.y); }));
  let savedYear = '2027';
  try { savedYear = localStorage.getItem('waiq-year') || '2027'; } catch (e) {}
  setYear(savedYear);

  /* ── Red de enlace: each agent opens its own panel with the member entities ── */
  const openAgent = (k, push) => {
    const d = $('#agd-' + k); if (!d) return;
    if (d.showModal && !d.open) d.showModal();
    if (push) history.replaceState(null, '', '#red-' + k);
  };
  $$('[data-agent]').forEach(b => b.addEventListener('click', () => openAgent(b.dataset.agent, true)));
  $$('.agd').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { if (location.hash.indexOf('#red-') === 0) history.replaceState(null, '', location.pathname + location.search + '#red'); });
  });
  $$('.agd [data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
  const agentFromHash = () => { const m = location.hash.match(/^#red-(\w+)$/); if (m) openAgent(m[1], false); };
  window.addEventListener('hashchange', agentFromHash); agentFromHash();

  /* ── Effects: scroll progress, card spotlight, count-up ── */
  const prog = $('#progress');
  addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? (scrollY / h).toFixed(4) : 0})`;
  }, { passive: true });
  $$('.line, .read, .pilot, .ev, .tech').forEach(el => el.classList.add('spot'));
  if (!reduce && matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.spot'); if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }
  const countUp = el => {
    const txt = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild : null; if (!txt) return;
    const m = txt.nodeValue.match(/^(\D*)([\d.]+)(.*)$/); if (!m) return;
    const end = parseInt(m[2].replace(/\./g, ''), 10), t0 = performance.now(), dur = 1400;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      txt.nodeValue = m[1] + v.toLocaleString('es-ES').replace(/\u00a0/g, '.') + m[3];
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!reduce) {
    const cio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); } }), { threshold: .6 });
    $$('.goal b, .line__n, .hero-stats b').forEach(el => cio.observe(el));
  }

  /* ── Motion switch: respects the device setting, and lets anyone turn animations off ── */
  const mb = $('#motion-btn');
  if (sysReduce) { mb.textContent = 'Animaciones: reducidas por tu dispositivo'; mb.disabled = true; mb.setAttribute('aria-pressed', 'true'); }
  else {
    mb.textContent = userOff ? 'Animaciones: desactivadas' : 'Animaciones: activadas';
    mb.setAttribute('aria-pressed', String(userOff));
    mb.addEventListener('click', () => { try { localStorage.setItem('waiq-motion', userOff ? 'on' : 'off'); } catch (e) {} location.reload(); });
  }

  /* ── Header, menu, reveals ───────────────────────── */
  const bar = $('#bar'), stage = $('#stage');
  const menuBtn = $('#menu-btn'), nav = $('#nav');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open) bar.classList.add('is-light'); else onScroll();
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); } });

  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ── Stage progress: drives beats; hero3d.js reads window.WAIQ.p ── */
  window.WAIQ = { p: 0, reduce };
  const beats = $$('.beat').map(el => ({ el, w: el.dataset.win.split(' ').map(Number) }));
  const rail = $$('.stage-rail span');
  function onScroll() {
    const r = stage.getBoundingClientRect();
    const travel = stage.offsetHeight - innerHeight;
    const p = reduce || travel <= 0 ? 0 : Math.min(1, Math.max(0, -r.top / travel));
    window.WAIQ.p = p;
    if (!reduce) beats.forEach(b => b.el.classList.toggle('is-on', p >= b.w[0] && p < b.w[1]));
    rail.forEach((s, i) => s.style.setProperty('--v', Math.min(1, Math.max(0, p * 4 - i)).toFixed(3)));
    if (!nav.classList.contains('is-open')) bar.classList.toggle('is-light', r.bottom < 80);
  }
  const mcta = $('#mcta');
  if (mcta) new IntersectionObserver(es => mcta.classList.toggle('is-off', es[0].isIntersecting), { threshold: 0.05 }).observe($('#inscripcion'));
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
}
