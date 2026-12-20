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
  const TECH = { web3: 'Web3', ia: 'AI', q: 'Quantum', all: 'Several' };

  /* ── Content ─────────────────────────────────────── */
  const EVENTS = window.WAIQ_EVENTS || [];
  const LOOKS = window.WAIQ_LOOKS || {};
  const KIND = { seminario: 'Training', jornada: 'Event', sector: 'Sector meeting', piloto: 'Pilot', guia: 'Guide' };

  const READS = [
    { t: ['q'], cat: 'Quantum computing', date: 'December 2026', title: 'Quantum already matters: why your company cannot wait', excerpt: 'You do not need a quantum computer for quantum to affect your business. Security, patents and talent: what you should know today.', body: ['Quantum computing works with qubits, which can combine states and become entangled with each other. For certain problems, such as simulating molecules and materials, optimising routes or portfolios, or factoring very large numbers, it promises results that no classical computer could reach in a reasonable time.', 'Its first impact on companies will not come from computing power but from security. Much of today\'s encryption, such as RSA or elliptic-curve cryptography, relies on problems that a sufficiently large quantum computer could solve. That is why the "harvest now, decrypt later" strategy is a concern: data stolen today may be exposed in a few years.', 'The answer already exists. In August 2024 the US NIST published the first post-quantum cryptography standards (FIPS 203, 204 and 205), and the European Union has agreed a roadmap for Member States to begin the transition and protect critical infrastructure by around 2030.', 'It is also an intellectual property race. Quantum technology patent applications grow every year and Europe competes with the United States and China. Protecting hardware, software and know-how, with patents or as trade secrets, will decide who can commercially exploit these technologies.', 'What to do now: identify which data and systems depend on vulnerable cryptography, ask your suppliers about their post-quantum plan, monitor patents in your sector and train your team. WAIQ supports you with technology watch, intellectual property advice and the seminar on quantum assets.'] },
    { t: ['web3', 'ia', 'q'], cat: 'Liaison entity', date: 'September 2026', title: 'What Territorio WAIQ is and who it helps', excerpt: 'A PONS IP programme to bring intellectual property to companies working with emerging technologies in Madrid.', body: ['Territorio WAIQ is a PONS IP programme recognised as a Technology Innovation Liaison Entity of the Community of Madrid. Its goal is to bring intellectual property closer to companies, researchers and startups working with emerging technologies.', 'The programme combines one-to-one advice, specialised training, sector meetings, pilots and open guides, around three technologies: Web3 and digital identity, artificial intelligence and quantum computing.', 'If your organisation has an invention, software or a development it has not yet protected, WAIQ is the first step to understand what you can protect, how and by when.'] },
    { t: ['ia'], cat: 'Artificial intelligence', date: 'August 2026', title: 'AI Act: where to start if you are an SME', excerpt: 'Inventory, risk classification and documentation. Three steps so you are not late for the European regulation.', body: ['The European artificial intelligence regulation sets obligations that apply in stages. SMEs that develop or use AI systems need to know which affect them before the deadlines arrive.', 'The first step is to make an inventory of the AI systems you use or develop, including those embedded in third-party software. Then classify them by risk level.', 'The third step is to document. Keeping traceability of data, design decisions and human oversight measures is one of the most demanded obligations. Always check the official application timeline.'] },
    { t: ['q'], cat: 'Quantum security', date: 'July 2026', title: 'Post-quantum cryptography: the risk that arrives first', excerpt: 'Why data encrypted today may be exposed tomorrow, and what it means for your patents and your information.', body: ['Sufficiently powerful quantum computing could break part of today\'s cryptography. Although that computer does not exist yet, the risk is already real: data stolen today can be stored and decrypted in the future.', 'For intellectual property, this affects confidential documents, industrial secrets and records that depend on long-term electronic signatures.', 'The recommendation of the reference bodies is to start now taking stock of which encrypted systems your organisation uses and which will need to migrate to quantum-resistant algorithms.'] },
    { t: ['web3'], cat: 'Digital identity', date: 'June 2026', title: 'Decentralised identity and eIDAS 2.0', excerpt: 'Credentials you control. What DIDs and VCs are, and how they fit into the European digital identity framework.', body: ['Decentralised identifiers (DIDs) allow a person or organisation to identify themselves without relying on a central provider. Verifiable credentials (VCs) are signed digital certificates you can present when asked.', 'The European eIDAS 2.0 framework promotes digital identity wallets for citizens and businesses, and opens the door to using these technologies with legal safeguards.', 'For a company, the key question is which part of its verification process can move to a decentralised model and which digital assets it needs to protect with its IP strategy.'] }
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
  const tagsOf = e => e.t.length === 3 ? `<span class="t c-all">Web3 · AI · Quantum</span>` : e.t.map(t => `<span class="t c-${t}">${TECH[t]}</span>`).join('');
  const acts = (i, cls, extra = '') => `<div class="${cls}"><button class="btn btn--solid btn--sm" type="button" data-inv="${i}">See invitation</button><button class="btn btn--line btn--sm" type="button" data-signup="${i}">Register</button>${extra}</div>`;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  /* Each jornada and encuentro shows its video once it has been held (add `video: 'https://…'` to the event) */
  const vidOf = e => e.video ? `<a class="ev-vid" href="${esc(e.video)}" target="_blank" rel="noopener">${PLAY}<span>Watch the video</span></a>` : `<p class="ev-vid is-soon">${PLAY}<span>Video available after the event</span></p>`;
  /* Seminars: attendance certificate (add `cert: 'certificados/…pdf'` to the event once issued) */
  const certOf = (e, i) => e.cert ? `<a class="btn btn--line btn--sm crs__cert" href="${esc(e.cert)}" download>${DL}Download certificate</a>` : `<button class="btn btn--line btn--sm crs__cert" type="button" data-cert="${i}">${DL}Download certificate</button>`;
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
      <p class="crs__when"><b>${esc(e.when.replace(/\s*\d{4}$/, ''))}</b><span>${esc(yrOf(e))}</span></p> <div class="crs__body"><p class="crs__k">Seminar · ${esc(e.where)}</p><h4>${esc(e.title)}</h4><p>${esc(e.desc)}</p><div class="ev__meta">${tagsOf(e)}</div></div>
      ${acts(i, 'crs__act', certOf(e, i))}
    </article>`;
  }).join('');
  /* Jornadas: big feature cards along the year */
  const LBL = e => e.intl ? 'International meeting' : e.pilots ? 'Pilots event' : e.closing ? 'Closing event' : 'Launch event';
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
  const SECTOR_PHOTO = { 'Technology and startups': 'tecnologico', 'Industry and manufacturing': 'industrial', 'Services and consulting': 'servicios', 'Health and biotechnology': 'salud', 'Regulation': 'regulacion', 'Funding': 'financiacion', 'Commercialisation': 'comercializacion', 'Transfer': 'transferencia' };
  $('#days-list').innerHTML = EVENTS.map((e, i) => {
    if (e.k !== 'sector') return '';
    const ph = SECTOR_PHOTO[e.sector];
    return `<article class="evc sct tone-${tone(e)}" id="ev-${e.id}" data-k="sector" data-t="${e.t.join(' ')}" data-y="${yrOf(e)}">
      <div class="sct__ph">${ph ? `<img src="../assets/sectors/${ph}.jpg" alt="" loading="lazy" width="800" height="500">` : ''}<span class="sct__date"><b>${esc(monOf(e.when))}</b>${esc(yrOf(e))}</span><h4 class="sct__name">${esc((t => t.charAt(0).toUpperCase() + t.slice(1))(e.title.replace('Sector meeting: ', '')))}</h4></div>
      <div class="sct__main"><p>${esc(e.desc)}</p><div class="ev__meta">${tagsOf(e)}<span class="sct__where">${esc(e.where)}</span></div>${vidOf(e)}${acts(i, 'sct__act')}</div>
    </article>`;
  }).join('');

  /* Invitations: one per event, linkable as #invitacion/<slug> */
  const PROG = {
    seminario: ['Welcome and programme presentation', 'Expert talks on industrial property and regulation', 'Case studies and debate', 'Questions and certificate of attendance'],
    jornada: ['Institutional welcome', 'Expert panels and success stories', 'Presentation of WAIQ services', 'Networking with companies, centres and investors']
  };
  const inv = $('#inv');
  let invEv = null;
  const invURL = e => location.href.split('#')[0] + '#invitacion/' + e.id;
  const invKind = e => e.summer ? 'Summer course' : e.k === 'sector' ? 'Sector meeting' : e.k === 'jornada' ? (e.intl ? 'Annual meeting' : e.pilots ? 'Event' : e.closing ? 'Closing' : 'Introduction') : 'Training';
  const invKick = e => e.summer ? 'You are invited to the summer course' : e.k === 'sector' ? 'You are invited to the sector meeting' : e.k === 'jornada' ? (e.intl ? 'You are invited to the international meeting' : e.pilots ? 'You are invited to the presentation of the pilots' : e.closing ? 'You are invited to the closing event' : 'You are invited to the launch event') : 'You are invited to the seminar';
  const li = a => (a || []).map(x => `<li>${esc(x)}</li>`).join('');
  const openInv = (e, push) => {
    invEv = e;
    const L = LOOKS[e.look] || LOOKS.launch || { layout: 'poster', dark: true, art: '' };
    const card = $('#inv-card');
    card.className = `inv__card ivc ivc--${L.layout} lk-${e.look || 'launch'} ${L.dark ? 'is-dark' : 'is-light'}`;
    card.innerHTML = `
      <div class="ivc__art" aria-hidden="true">${L.art}</div>
      <div class="ivc__stub" aria-hidden="true"><span>${esc(invKind(e))}</span><b>${esc(monOf(e.when))}</b><small>${esc(yrOf(e))}</small></div> <div class="ivc__main"> <p class="ivc__brand"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#mark"/></svg><span><b>MADRID TERRITORIO WAIQ</b><small>by PONS · Liaison hub</small></span></p> <p class="ivc__kick">${esc(invKick(e))}${e.sector ? ' · ' + esc(e.sector) : ''}</p>
        <h2 id="inv-t">${esc(e.title)}</h2>
        <p class="ivc__intro">${esc(e.intro || e.desc)}</p> <dl class="ivc__facts"> <div><dt>Date</dt><dd>${esc(e.when)}<small>${e.summer ? 'Dates to be confirmed' : 'Day and time to be confirmed'}</small></dd></div> <div><dt>Venue</dt><dd>${esc(e.where)}</dd></div> <div><dt>Format</dt><dd>${esc(e.fmt || KIND[e.k])}</dd></div> <div><dt>Registration</dt><dd>${e.summer ? 'Pre-registration open' : 'Free'}<small>${e.summer ? esc(e.price || '') : 'Limited places · registration required'}</small></dd></div> </dl> <div class="ivc__cols"> <div><p class="ivc__h">Aimed at</p><ul>${li(e.who)}</ul></div> <div><p class="ivc__h">You take away</p><ul>${li(e.take)}</ul></div>
        </div>
        <div class="ivc__prog"><p class="ivc__h">${e.summer ? 'Programme' : 'Provisional programme'}</p>
          <ol>${(e.prog || PROG[e.k] || []).map(x => Array.isArray(x) ? `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>` : `<li><b></b><span>${esc(x)}</span></li>`).join('')}</ol></div>
        <div class="ev__meta ivc__tech">${tagsOf(e)}</div> <div class="cofin cofin--inv" role="group" aria-label="Co-funded project"> <span class="cofin__t">Project co-funded by</span> <img src="../assets/logos/comunidad-madrid.webp" width="268" height="360" alt="Community of Madrid"> <img src="../assets/logos/ue-cofinanciado.webp" width="360" height="358" alt="Co-funded by the European Union"> <img class="cofin__fe" src="../assets/logos/fondos-europeos.webp" width="360" height="88" alt="European Funds"> </div> </div>`;
    $('#inv-ok').textContent = '';
    $('#inv-go').textContent = e.summer ? 'Pre-register' : 'Book my place';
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
      if (navigator.share) { await navigator.share({ title: invEv.title, text: 'Invitation · Madrid Territorio WAIQ', url }); return; }
      await navigator.clipboard.writeText(url); ok.textContent = 'Link copied. Paste it into an email or message.';
    } catch (err) { if (err && err.name === 'AbortError') return; ok.textContent = 'Copy this link: ' + url; }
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
      const o = $(out); if (o) o.textContent = `${n} ${n === 1 ? one : many}${f !== 'all' ? ' in ' + TECH[f] : ''}`;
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
    asesoramiento: ['Request your advice.', 'Send request', 'Advice request'],
    curso: ['Sign up for the training.', 'Send registration', 'Training registration'],
    jornada: ['Book your place.', 'Send registration', 'Event registration']
  };
  const fillActs = () => {
    const tipo = form.tipo.value;
    const want = tipo === 'curso' ? ['seminario'] : tipo === 'jornada' ? ['jornada', 'sector'] : ['seminario', 'jornada', 'sector'];
    const keep = actSel.value;
    actSel.innerHTML = '<option value="">None in particular</option>' + EVENTS.filter(e => want.includes(e.k))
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
    goForm(ev.k === 'seminario' ? 'curso' : 'jornada', ev.title, null, `${ev.summer ? 'Pre-registration' : 'Registration'} · ${ev.title} · ${ev.when}`, 'act');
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
      goForm('asesoramiento', '', 'I would like my organisation to join the Territorio WAIQ liaison network' + (cat ? ', in the category "' + cat + '»' : '') + '.\nEntidad: ',
        'Joining the liaison network' + (cat ? ' · ' + cat : ''), 'join');
      return;
    }
    const n = e.target.closest('[data-notify]');
    if (n) { e.preventDefault(); goForm('curso', '', 'I would like to receive the guide "' + n.dataset.notify + '" when it is published.', 'Publication notice · ' + n.dataset.notify, 'notify'); }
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
      'Tipo: ' + { asesoramiento: 'Advice', curso: 'Training', jornada: 'Event' }[tipo],
      actTxt ? 'Actividad: ' + actTxt : null,
      origin ? 'Origen: ' + origin : null,
      'Full name: ' + v('f-name'),
      'Company or organisation: ' + v('f-org'),
      'Email: ' + v('f-mail'),
      v('f-role') ? 'Cargo: ' + v('f-role') : null,
      'Technology: ' + $('#f-tech').selectedOptions[0].textContent,
      msg ? '\nMensaje:\n' + msg : null,
      '', 'I accept the privacy policy and the processing of my data to handle this request.',
      'Sent from ' + location.href.split('#')[0]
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
    try { await navigator.clipboard.writeText(text); out.textContent = 'Copied. Paste it into an email to ' + mailTo + '.'; }
    catch (err) { out.textContent = 'It could not be copied automatically. Write to ' + mailTo + ' with these details.'; }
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
      else { $('#msg-warn').textContent = 'It could not be sent. Please try again in a few minutes.'; $('#msg-warn').classList.add('is-on'); }
    } finally { btn.disabled = false; }
  });

  /* ── Diagnostic ──────────────────────────────────── */
  const dForm = $('#diag-form');
  const PROF = [['A', 'Queries platform'], ['B', 'Queries and reports'], ['C', 'Mentoring and reports']];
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
    const tx = { web3: 'Web3', ia: 'la IA', q: 'quantum', all: 'your technologies' }[t];
    const items = [];
    if (v.need === 'protect') items.push(lvl === 2 ? ['Intangible assets report', ' and protection strategy for ' + tx + '.'] : ['Assessment of your IP portfolio', ': what you can protect in ' + tx + ', how and by when.']);
    if (v.need === 'comply') items.push({ web3: ['Regulatory fit', ': GDPR on blockchain, MiCA and eIDAS 2.0.'], ia: ['AI Act roadmap', ' and ethics assessment tool (pilot 01).'], q: ['Post-quantum readiness', ': inventory of encrypted systems and migration plan.'], all: ['Regulatory roadmap', ' for Web3, AI and quantum.'] }[t]);
    if (v.need === 'fund') items.push(['Report on funding options', ' and contact with investors at the events.']);
    const sem = EVENTS.find(e => e.k === 'seminario' && (t === 'all' ? e.t.length === 3 : e.t.length === 1 && e.t[0] === t)) || EVENTS.find(e => e.k === 'seminario' && e.t.includes(t));
    if (sem) items.push(['Seminario: ' + sem.title, ' (' + sem.when + ').']);
    if (v.need === 'learn' || v.stage === 'idea') items.push(['Summer course at Harvard', ', June 2027, at the Real Colegio Complutense (Cambridge, USA).']);
    if (v.who === 'inv') items.push(['University–industry transfer', ' and liaison committee with industry.']);
    if (t !== 'q' && (v.need === 'comply' || v.need === 'protect')) items.push([t === 'web3' ? 'DID/VC identity pilot' : 'AI Act ethics assessment pilot', ', November 2027.']);
    const who = { startup: 'Startup', pyme: 'SME', empresa: 'Growing company', inv: 'Researcher or university' }[v.who];
    $('#r-prof').textContent = 'Profile ' + PROF[lvl][0];
    $('#r-prof-t').textContent = PROF[lvl][1];
    $('#r-title').textContent = `Your route: ${who.toLowerCase()} en ${tx}.`;
    $('#r-list').innerHTML = items.slice(0, 4).map(([b, r]) => `<li><b>${esc(b)}</b>${esc(r)}</li>`).join('');
    route = { tipo: v.need === 'learn' && sem ? 'curso' : 'asesoramiento', act: sem ? sem.title : '', tech: t, prof: PROF[lvl][0],
      msg: `Profile ${PROF[lvl][0]} · ${who} · ${TECH[t]} · ${dForm.querySelector('input[name="stage"]:checked').dataset.long} · ${dForm.querySelector('input[name="need"]:checked').dataset.long}` };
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
    goForm(route.tipo, route.act, route.msg, `Assessment route · Profile ${route.prof} · ${TECH[route.tech]}`, 'route');
    $('#f-tech').value = route.tech;
  });

  /* ── Legal texts (provisional, pending legal review) ── */
  const LEGAL = {
    aviso: ['Legal notice', ['Site owner: PONS IP, S.A., registered office at Glorieta de Rubén Darío 4, 28010 Madrid.', 'Madrid Territorio WAIQ is an activity of PONS IP as Technology Innovation Liaison Entity of the Community of Madrid, co-funded by the Community of Madrid and the European Regional Development Fund (ERDF).', 'The content of this website is for information only and does not constitute legal advice. Programme dates and figures are forecasts and may change.', 'The trademarks and logos of the organisations mentioned belong to their owners.']],
    privacidad: ['Privacy policy', ['Controller: PONS IP, S.A., Glorieta de Rubén Darío 4, 28010 Madrid.', 'Purpose: to handle your request for advice, training or participation in events, and to send you information about the Madrid Territorio WAIQ programme.', 'Legal basis: your consent, which you can withdraw at any time.', 'Recipients: data are not shared with third parties, except with the Community of Madrid and the bodies managing ERDF funds, for the purpose of justifying the grant, and where there is a legal obligation.', 'Retention: for the duration of the programme and, afterwards, for the legal periods required to justify the grant.', 'Rights: you can exercise your rights of access, rectification, erasure, objection, restriction and portability by contacting the controller, and lodge a complaint with the Spanish Data Protection Agency (aepd.es).', 'The assessment on this website is calculated in your browser: your answers are neither sent nor stored.']],
    cookies: ['Cookies', ['This website does not use tracking, analytics or advertising cookies.', 'It only stores in your browser the technology you choose (Web3, AI or quantum) to show you the page adapted on your next visit. You can delete it from your browser settings.']],
  };
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-cert]'); if (!c) return;
    const ev = EVENTS[+c.dataset.cert]; if (!ev) return;
    $('#dlg-m').textContent = 'Training · Certificate of attendance';
    $('#dlg-t').textContent = ev.title;
    $('#dlg-b').innerHTML = ['The certificate of attendance can be downloaded here once the seminar is over (' + ev.when + ').', 'It is issued to registered participants who attend the full session, in person or online. If you cannot find it, write to us at fundacion@pons.es.'].map(p => `<p>${esc(p)}</p>`).join('');
    if (dlg.showModal) dlg.showModal();
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-legal]'); if (!a) return;
    e.preventDefault();
    const [t, body] = LEGAL[a.dataset.legal];
    $('#dlg-m').textContent = 'Legal information · Provisional version';
    $('#dlg-t').textContent = t;
    $('#dlg-b').innerHTML = body.map(p => `<p>${esc(p)}</p>`).join('');
    if (dlg.showModal) dlg.showModal();
  });
  $('#year').textContent = Math.max(2026, new Date().getFullYear());

  /* ── Agenda: programme news ───────────────────────── */
  const NEWS = [
    { when: 'January 2027', where: 'Fundación PONS · Madrid and online', title: 'Official launch of Madrid Territorio WAIQ', text: 'The programme starts. We present the free advice services, the 2027 calendar of seminars and events, the two pilots and the network of partner organisations.', tag: 'Date to be confirmed', act: 'Official launch of Madrid Territorio WAIQ' },
    { when: 'January 2027', title: 'Advice requests now open', text: 'Companies, startups and researchers can request free advice on intellectual property, ethics and regulation of Web3, AI and quantum.', href: '#diagnostico', cta: 'Take your assessment' },
    { when: 'June 2027', title: 'WAIQ summer course at Harvard', text: 'Three days at the Real Colegio Complutense at Harvard on Web3, AI and quantum computing, from technical, legal and ethical angles.', href: '#verano', cta: 'See the course' },
    { when: 'November 2027', title: 'Presentation of the WAIQ pilots', text: 'Decentralised identity DID/VC and ethics assessment for the AI Act, presented to companies and published in open access.', href: '#pilotos', cta: 'See the pilots' },
    { when: 'November 2027', title: 'First governance guide: ethical AI and risk assessment', text: 'Audit protocol for SMEs, case studies and an AI Act compliance checklist, free to download.', href: '#guias', cta: 'See guides' },
    { when: 'January 2028', title: 'The second year of Madrid Territorio WAIQ begins', text: 'New calendar of seminars and sector meetings, validation of the pilots with companies and two new technology guides.', href: '#eventos', cta: 'See the 2028 programme' },
    { when: 'June 2028', title: 'Guide 2: decentralised identity and responsible Web3', text: 'DID/VC in practice, GDPR on blockchain, MiCA and DAO governance, openly available.', href: '#guias', cta: 'See guides' },
    { when: 'June 2028', title: 'WAIQ summer course at Harvard 2028', text: 'New edition at the Real Colegio Complutense at Harvard on Web3, AI and quantum computing.', href: '#verano-2028', cta: 'See the course' },
    { when: 'September 2028', lead: true, where: 'Madrid · hybrid', title: 'WAIQ-Madrid International Meeting 2028', text: 'The network\'s annual meeting: international speakers, European and global AI, Web3 and quantum hubs, and the Madrid ecosystem.', tag: 'Date to be confirmed', act: 'WAIQ-Madrid International Meeting 2028' },
    { when: 'November 2028', title: 'Guide 3: quantum technologies in the Community of Madrid', text: 'Quantum patents, trade secrets and university–industry transfer.', href: '#guias', cta: 'See guides' },
    { when: 'December 2028', title: 'Programme closing event', text: 'Review of results 2027–2028: advice, training, pilots, guides and liaison network.', href: '#jornadas', cta: 'See the conferences' },
  ];
  NEWS.forEach(n => { n.y = (n.when.match(/\d{4}/) || [''])[0]; });
  if (!NEWS.some(n => n.lead && n.y === '2027')) NEWS[0].lead = true;
  let lead = NEWS[0];
  const renderNews = y => {
    const items = NEWS.filter(n => n.y === y);
    lead = items.find(n => n.lead) || items[0];
    const rest = items.filter(n => n !== lead);
    $('#news').innerHTML = `<article class="news__lead spot"> <svg class="news__orb" viewBox="-40 -40 80 80" aria-hidden="true"><g fill="none" stroke-width="1.4"><ellipse rx="30" ry="11" stroke="#4CC3E6"/><ellipse rx="30" ry="11" stroke="#A190FF" transform="rotate(60)"/><ellipse rx="30" ry="11" stroke="#FF6275" transform="rotate(-60)"/></g><circle r="5" fill="#78AEEA"/></svg> <p class="news__meta"><span class="news__live">Coming soon</span>${esc(lead.when)} · ${esc(lead.where || '')}</p>
      <h3>${esc(lead.title)}</h3><p>${esc(lead.text)}</p> <div class="news__act"><button class="btn btn--solid btn--lift" type="button" id="news-go">Book your place</button><small>${esc(lead.tag || '')}</small></div>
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
      txt.nodeValue = m[1] + v.toLocaleString('en-GB').replace(/\u00a0/g, '.') + m[3];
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
  if (sysReduce) { mb.textContent = 'Animations: reduced by your device'; mb.disabled = true; mb.setAttribute('aria-pressed', 'true'); }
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
