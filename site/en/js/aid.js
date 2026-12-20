/* Piloto 02 · Evaluación ética para el AI Act (autodiagnóstico de IA).
   Basado en el Autodiagnóstico RIA de PONS IP, adaptado a Territorio WAIQ.
   Envío de leads: configurar data-webhook / data-formato / data-campana en #aid
   (vacío = no se envía nada y se muestra el resultado sin pedir datos). */
(() => {
  'use strict';
  const root = document.getElementById('aid');
  if (!root) return;
  const $ = id => document.getElementById(id);
  const qa = s => [...root.querySelectorAll(s)];
  const marcadas = s => qa(s).map((c, i) => c.checked ? i : -1).filter(i => i >= 0);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const scroller = $('aid-scroll');

  const CONFIG = {
    webhook: root.dataset.webhook || '',
    formato: root.dataset.formato || 'json',
    camposExtra: {},
    campana: root.dataset.campana || 'territorio-waiq'
  };
  CONFIG.captura = !!CONFIG.webhook;
  const CAMPANA = (new URLSearchParams(location.search).get('c') || CONFIG.campana).replace(/[^\w-]/g, '').slice(0, 40);
  const CLAVE = 'waiq_piloto_ia_v1';

  /* ===== Gobernanza ===== */
  const GQ = [
    { id: 'g1', pil: 1, q: 'Do you keep an inventory of the AI tools used in the organisation, including those that staff subscribe to or try on their own?', why: 'Without an inventory there is no control: the Regulation applies to every system in use, not only those bought by management.' },
    { id: 'g2', pil: 1, q: 'Have staff received training on the use of AI, and is there a documented record of it?', why: 'This is the AI literacy obligation of Article 4, required of every company that uses AI since February 2025.' },
    { id: 'g3', pil: 1, q: 'Do you label as AI-generated the content that requires it, towards customers and the public?', why: 'Since 2 August 2026 Article 50 requires marking synthetic content and disclosing when people are talking to an AI. It is the most visible obligation for any company using generative AI.' },
    { id: 'g4', pil: 1, q: 'Before adopting a new AI tool or use, does someone assess its risk level and the obligations it brings?', why: 'The same provider can offer minimal-risk and high-risk uses: classification is done by use, not by tool.' },
    { id: 'g5', pil: 2, q: 'Is there a responsible AI use guide or policy, approved by management and known to staff?', why: 'It is the document that turns individual judgement into company policy: what can be done, with which tools and within which limits.' },
    { id: 'g6', pil: 2, q: 'Is there a person or body with assigned responsibility for AI in the organisation?', why: 'Without someone in charge, nobody updates the policy, handles incidents or answers to a customer or an authority.' },
    { id: 'g7', pil: 2, q: 'Are there clear rules on what information can be entered into AI tools: customer data, code, technical documentation, personal data?', why: 'What is typed into an AI tool can leave the company\'s control. It is the most common confidentiality risk.' },
    { id: 'g8', pil: 2, q: 'Does a person review AI-generated content and decisions before using them or delivering them to the customer?', why: 'Human oversight prevents errors, bias and inappropriate content bearing the company\'s name, and it is the measure customers value most.' },
    { id: 'g9', pil: 3, q: 'Have you checked what AI providers do with your data and who owns the outputs, according to their terms of use?', why: 'The terms of many tools allow what is entered to be used to train their models, and they do not always assign the rights to what is generated.' },
    { id: 'g10', pil: 3, q: 'Do you check that generated content, code and designs do not reproduce third-party works, trademarks or data, and do you know which part of the output can be protected?', why: 'AI output can infringe the rights of others and, moreover, may not be protectable by copyright without enough human input. It is worth knowing what can be registered, patented or kept as a secret.' },
    { id: 'g11', pil: 3, q: 'Do you inform your customers about the use of AI in the products and services you deliver, and do you include it in contracts?', why: 'More and more customers ask for it or require it. Putting it in writing avoids disputes over originality, ownership and liability.' },
    { id: 'g12', pil: 3, q: 'Do you protect your own instructions, workflows, databases and fine-tuned models as company assets?', why: 'Prompts, workflows and proprietary data are the company\'s distinctive know-how and can be protected as trade secrets or by other means.' }
  ];
  const GPIL = { 1: 'AI Act compliance', 2: 'AI governance', 3: 'Asset protection' };
  const GNIV = [
    [0, 7, 'Initial', 'AI is used in your organisation without a common framework: each person decides. This is the most common situation and also the most exposed in front of a demanding customer or an incident.'],
    [8, 15, 'Under construction', 'There are measures, but scattered. It is worth bringing them together into a single policy with someone in charge, so that what today depends on specific people depends on the organisation.'],
    [16, 21, 'Consolidated', 'Your organisation manages AI with sound judgement. The open points are those that separate good practice from practice you can demonstrate to customers, investors and authorities.'],
    [22, 24, 'Advanced', 'Your organisation is among those using AI with safeguards. What remains is to keep it up: review the policy, train newcomers and document what you already do.']
  ];
  $('gqs').innerHTML = [1, 2, 3].map(p => `<h4 class="gpil pc${p}">${GPIL[p]}</h4>` + GQ.filter(g => g.pil === p).map(g =>
    `<div class="gq"><div class="gtxt">${g.q}<em>${g.why}</em></div><div class="gopts" role="radiogroup" aria-label="Respuesta">` +
    [['2', 'Yes'], ['1', 'Partly'], ['0', 'No']].map(([v, t]) => `<label class="gopt"><input type="radio" name="${g.id}" value="${v}"><span>${t}</span></label>`).join('') +
    '</div></div>').join('')).join('');

  function calcGob() {
    const ans = {}; let tot = 0; const pil = { 1: 0, 2: 0, 3: 0 };
    GQ.forEach(g => { const c = root.querySelector(`input[name="${g.id}"]:checked`); const v = c ? +c.value : 0; ans[g.id] = c ? v : null; tot += v; pil[g.pil] += v; });
    const niv = GNIV.find(n => tot >= n[0] && tot <= n[1]) || GNIV[0];
    return { ans, tot, pil, nivel: niv[2], txt: niv[3], gaps: GQ.filter(g => ans[g.id] !== 2) };
  }

  const PROH_L = ['hidden or deceptive techniques', 'exploitation of vulnerabilities', 'social scoring', 'crime prediction by profiling', 'mass facial databases', 'emotions of employees, candidates or students', 'categorisation by sensitive traits', 'real-time biometric identification for law enforcement', 'non-consensual intimate images or child sexual abuse material'];
  const A3_L = ['biometrics', 'critical infrastructure', 'education', 'employment and people management', 'essential services (credit, insurance, benefits)', 'law enforcement', 'migration, asylum and borders', 'justice and electoral processes'];
  const EXC_L = ['narrow administrative task', 'improving a previously completed human activity', 'flagging deviations for human review', 'preparing information for a human assessment'];
  const T50_L = [
    ['Talks to people', 'State clearly, from the first contact, that people are interacting with an AI.'],
    ['Generates content', 'Mark generated text, images, audio or video as artificial, in a machine-detectable way. If the system was already on the market before 2 August 2026, technical marking can be implemented until 2 December 2026.'],
    ['Content with real people or informative texts', 'Visibly label deepfakes and disclose the artificial generation of informative texts published without human review.'],
    ['Emotions or physical traits', 'Inform the people exposed about how the system works and process their data in line with the GDPR.']
  ];

  /* ===== «Ninguna / No estoy seguro» excluyentes ===== */
  const GRUPOS = {
    proh: { items: '.qProh', excl: ['qProhNinguna', 'qProhNS'] },
    a1: { items: '#qAnexo1,#qAnexo1B', excl: ['qA1Ninguna', 'qA1NoSeg', 'qA1NS'] },
    a3: { items: '.qA3', excl: ['qA3Ninguna', 'qA3NS'] },
    t50: { items: '.qT50', excl: ['qT50Ninguna'] },
    arq: { items: '#qArqAPI,#qArqRAG,#qArqPrompt,#qArqFT,#qArqProp', excl: ['qArqNS'] }
  };
  Object.values(GRUPOS).forEach(g => {
    qa(g.items).forEach(c => c.addEventListener('change', () => { if (c.checked) g.excl.forEach(id => { $(id).checked = false; }); refrescarExc(); guardar(); }));
    g.excl.forEach(id => $(id).addEventListener('change', () => {
      if ($(id).checked) { qa(g.items).forEach(c => { c.checked = false; }); g.excl.forEach(o => { if (o !== id) $(o).checked = false; }); }
      refrescarExc(); guardar();
    }));
  });
  $('qT50Ninguna').addEventListener('change', () => { if ($('qT50Ninguna').checked) $('qGPAI').checked = false; });
  $('qGPAI').addEventListener('change', () => { if ($('qGPAI').checked) $('qT50Ninguna').checked = false; });
  function refrescarExc() {
    const hay = qa('.qA3').some(c => c.checked);
    $('bloqueExc').hidden = !hay;
    if (!hay) { qa('.qExc').forEach(c => { c.checked = false; }); $('qPerfiles').checked = false; }
  }

  /* ===== Navegación ===== */
  let pasoActual = 0, maxPaso = 0;
  const bar = $('barra');
  function mostrar(n) {
    if (n === 'D' && (!CONFIG.captura || leadEnviado())) n = 8;
    root.classList.toggle('is-app', n !== 0);
    if (n === 0) { pasoActual = 0; bar.style.width = '0%'; scroller.scrollTop = 0; guardar(); return; }
    qa('.paso').forEach(p => p.classList.remove('on'));
    $('paso' + n).classList.add('on');
    if (n === 'D' && !$('lEmpresa').value) $('lEmpresa').value = $('fEmpresa').value;
    const num = n === 'D' ? 7.5 : n;
    pasoActual = n; maxPaso = Math.max(maxPaso, Math.floor(num));
    qa('#rail li').forEach(li => { const p = +li.dataset.p; li.classList.toggle('actual', p === n); li.classList.toggle('hecho', p !== n && p <= maxPaso); });
    bar.style.width = Math.round(100 * (num - 1) / 7) + '%';
    if (n === 8) pintarResultado();
    scroller.scrollTop = 0;
    const h = $('paso' + n).querySelector('h3'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    guardar();
  }
  function validar(n) {
    const e = $('err' + n); let msg = '';
    if (n === 1 && !$('qUsuarios').value) msg = 'Indicate who uses the system to continue.';
    if (n === 2 && !root.querySelector('input[name="qRol"]:checked')) msg = 'Choose the option that best describes your company, or "I\'m not sure".';
    if (n === 3 && !qa('.qProh').some(c => c.checked) && !$('qProhNinguna').checked && !$('qProhNS').checked) msg = 'Tick those that apply, "None of these" or "I\'m not sure".';
    if (n === 4 && !$('qAnexo1').checked && !$('qAnexo1B').checked && !$('qA1Ninguna').checked && !$('qA1NoSeg').checked && !$('qA1NS').checked) msg = 'Tick the option that applies, even if it is "I\'m not sure".';
    if (n === 5 && !qa('.qA3').some(c => c.checked) && !$('qA3Ninguna').checked && !$('qA3NS').checked) msg = 'Tick the areas that apply, "None of these areas" or "I\'m not sure".';
    if (n === 6 && !qa('.qT50').some(c => c.checked) && !$('qGPAI').checked && !$('qT50Ninguna').checked) msg = 'Tick those that apply or "None of these".';
    if (n === 7 && GQ.some(g => !root.querySelector(`input[name="${g.id}"]:checked`))) msg = 'Answer the twelve questions: Yes, Partly or No.';
    if (n === 'D') {
      const em = $('lEmail').value.trim();
      if (!$('lNombre').value.trim() || !$('lEmpresa').value.trim()) msg = 'Enter your name and your company.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) msg = 'Enter a valid email address.';
      else if (!$('lConsent').checked) msg = 'To receive the result you must accept the privacy policy.';
    }
    e.textContent = msg; e.classList.toggle('on', !!msg);
    return !msg;
  }
  qa('[data-sig]').forEach(b => b.addEventListener('click', () => { const n = +b.dataset.sig; if (!validar(n)) return; mostrar(n === 7 ? 'D' : n + 1); }));
  qa('[data-ant]').forEach(b => b.addEventListener('click', () => mostrar(+b.dataset.ant - 1)));
  qa('[data-ir]').forEach(b => b.addEventListener('click', () => mostrar(+b.dataset.ir)));
  qa('#rail li').forEach(li => li.addEventListener('click', () => { if (li.classList.contains('hecho')) mostrar(+li.dataset.p); }));
  $('btnEmpezar').addEventListener('click', () => { track('inicio'); mostrar(1); });
  $('btnRetomar').addEventListener('click', () => mostrar(Math.max(1, Math.min(maxPaso, 8))));
  $('btnLead').addEventListener('click', () => { if (!validar('D')) return; enviarLead('resultado'); mostrar(8); });

  /* ===== Clasificación ===== */
  function calcular() {
    const rolSel = root.querySelector('input[name="qRol"]:checked');
    let rol = rolSel ? rolSel.value : '';
    const art25 = $('qArt25').checked, gpai = $('qGPAI').checked, perfiles = $('qPerfiles').checked;
    const proh = marcadas('.qProh'), a3 = marcadas('.qA3'), exc = marcadas('.qExc'), t50 = marcadas('.qT50');
    const a1 = $('qAnexo1').checked, a1b = $('qAnexo1B').checked;
    const arq = { api: $('qArqAPI').checked, rag: $('qArqRAG').checked, prompt: $('qArqPrompt').checked, ft: $('qArqFT').checked, prop: $('qArqProp').checked, ns: $('qArqNS').checked };
    const dudas = { rol: !rolSel || rolSel.value === '', proh: $('qProhNS').checked, a1: $('qA1NS').checked, a3: $('qA3NS').checked, arq: arq.ns };
    if (art25) rol = 'Provider';

    let nivel, clas, just, alcance, provisional = false;
    if (proh.length) {
      nivel = 0; alcance = null; clas = 'Priority review: possible prohibited use';
      just = 'You have flagged at least one of the uses the Regulation expressly prohibits, which carry the highest penalties. Before anything else, it is worth analysing with a specialist whether the system really falls under the prohibition and, if so, how to redesign it.';
    } else if (a1) {
      nivel = 1; alcance = 'completo'; clas = 'High risk: component of a regulated product';
      just = 'The AI plays a role in the safety of a product that already requires European certification. The system inherits the high-risk category and its assessment is integrated into that of the product itself, together with the body that certifies it.';
    } else if (a3.length && exc.length && !perfiles) {
      nivel = 1.5; alcance = 'lite'; clas = 'Possible high risk, with an exception to be confirmed';
      just = 'The system operates in a sensitive area, but from what you describe it might only perform ancillary tasks. If so, it may fall outside high risk, although the exception must be analysed, documented and registered: it is not "it doesn\'t affect me" but "it affects me less and I must be able to prove it".';
    } else if (a3.length) {
      nivel = 1; alcance = 'completo'; clas = 'High risk';
      just = 'The system takes part in decisions about people in an area the Regulation considers sensitive' + (perfiles ? ' and profiles people, which rules out the exception for ancillary tasks' : '') + '. This is the category with the most requirements: risk management, data quality, technical documentation, human oversight, logging and a management system, among others.';
    } else if (t50.length) {
      nivel = 2; alcance = 'lite'; clas = 'Limited risk: transparency obligations';
      just = 'No high-risk uses appear, but the system talks to people or generates content. Transparency obligations apply from 2 August 2026 and are the easiest to check from outside.';
    } else {
      nivel = 3; alcance = 'lite'; clas = 'Minimal risk';
      just = 'Based on your answers, the system shows no prohibited or high-risk uses and no specific transparency obligations. Even so, some general obligations already apply to you, and good governance protects the value of what you have built.';
    }
    if (nivel > 0 && (dudas.proh || (nivel > 1 && (dudas.a1 || dudas.a3)))) provisional = true;
    if (dudas.rol) provisional = true;

    const notas = [];
    if (dudas.proh) notas.push('You have indicated doubts about prohibited uses. This is the first point to clarify: if the system fell under one, the treatment would change completely.');
    if (dudas.a1 || dudas.a3) notas.push('You have indicated doubts about ' + (dudas.a1 && dudas.a3 ? 'regulated products and sensitive areas' : dudas.a1 ? 'regulated products' : 'sensitive areas') + '. Treat the result as provisional until that point is confirmed, because it decides whether or not the system is high risk.');
    if (dudas.rol) notas.push('Your company\'s role could not be determined. It is a key question: the obligations of whoever offers the system are far greater than those of whoever uses it.');
    if (art25) notas.push('By substantially modifying someone else\'s system, changing its purpose or selling it under your brand, your company takes on the provider\'s obligations, even if it did not develop it.');
    if (arq.api && !arq.ft) notas.push('Your system relies on other companies\' models. Their terms of use (what they do with your data, who owns the outputs, what guarantees they offer) are part of your compliance position and should be reviewed.');
    if (arq.ft) notas.push('Having retrained a third-party model may make you the provider of the modified model, with additional obligations. This requires a specific analysis.');
    if (arq.rag || arq.prompt) notas.push('The in-house documentation the system consults and the instructions that define its behaviour are your company\'s distinctive knowledge. They can be protected as trade secrets if appropriate measures are taken and, depending on their nature, also through intellectual property or patents.');
    if (gpai) notas.push('Offering a general-purpose model to third parties brings specific obligations (documentation, copyright policy, summary of training data) that require a separate analysis.');
    if (a1b && !a1) notas.push('In machinery and transport, the Regulation\'s requirements will come through each sector\'s legislation; in machinery, through a Commission delegated act applicable by 2 August 2028 at the latest. It is worth following how it develops.');
    if ($('qA1NoSeg').checked) notas.push('The AI is built into a regulated product but, as you indicate, does not perform a safety function. Since the July 2026 reform this takes it outside high risk by this route, although it is advisable to document the analysis of the function it performs.');
    if (proh.length && a3.length) notas.push('Even if the prohibited uses were removed, the system would still operate in a sensitive area (' + a3.map(i => A3_L[i]).join(', ') + ')' + (perfiles ? ' and profiling people' : '') + ': the redesign should already follow the high-risk requirements.');
    if (proh.includes(6)) notas.push('Classifying people by sex, age or other protected attributes is not listed as such among the AI Regulation\'s prohibitions, but it breaches equality, non-discrimination and data protection law, whatever the outcome of this assessment.');
    if (a3.length && exc.length && perfiles) notas.push('Although you have flagged ancillary tasks, the system profiles people: in that case the exception does not apply.');

    return {
      gob: calcGob(), nivel, clas, just, alcance, provisional, rol, notas, arq, dudas, art25, gpai, perfiles, a1, a1b, proh, a3, exc, t50,
      empresa: $('fEmpresa').value.trim(), sistema: $('fSistema').value.trim(), desc: $('qDesc').value.trim(), usuarios: $('qUsuarios').value, prodReg: $('qProdReg').value.trim(),
      fecha: new Date().toISOString().slice(0, 10)
    };
  }

  const ROL_TXT = {
    'Provider': 'Provider. This is the position with the most obligations; remember that purely internal use also counts as putting into service.',
    'Deployer': 'Deployer. Your obligations focus on using the system according to its instructions, overseeing it and informing the people affected.',
    'Importador / distribuidor': 'Importer or distributor. Your role is to check that the provider has met its obligations before placing the system on the market.'
  };

  let ultimo = null;
  function pintarResultado() {
    const r = calcular(); ultimo = r;
    const fechaEs = r.fecha.split('-').reverse().join('/');
    $('resEtq').textContent = 'Assessment result' + (r.sistema ? ' · ' + r.sistema : '');
    $('resProv').innerHTML = r.provisional ? '<span class="res-prov">Provisional result: some answers need confirming</span>' : '';
    $('resClas').textContent = r.clas; $('resJust').textContent = r.just;
    $('resRol').innerHTML = '<b>Your company\'s role:</b> ' + (r.rol ? ROL_TXT[r.rol] : 'to be determined.');
    $('imprDatos').innerHTML = (r.empresa ? '<b>' + esc(r.empresa) + '</b> · ' : '') + (r.sistema ? esc(r.sistema) + ' · ' : '') + fechaEs;
    root.dataset.nivel = String(r.nivel).replace('.', '-');

    const niveles = qa('#pirRes .nivel');
    niveles.forEach(n => n.classList.remove('activo', 'duda'));
    if (r.nivel === 1.5) { niveles[1].classList.add('duda'); niveles[2].classList.add('activo'); }
    else niveles[r.nivel].classList.add('activo');
    if (r.nivel === 0 && (r.a3.length || r.a1)) niveles[1].classList.add('duda');

    const ob = [];
    ob.push(['Since Feb. 2025', 'AI literacy (Art. 4)', 'Every company that offers or uses AI systems must take measures so that its staff have sufficient knowledge of them. Since 27 July 2026 it is an obligation of means: it does not require guaranteeing a specific level, but you must be able to show what has been done.']);
    ob.push(['Since Feb. 2025', 'Prohibited uses (Art. 5)', r.proh.length ? 'You have flagged ' + r.proh.length + ' posible' + (r.proh.length > 1 ? ' prohibited uses' : ' prohibited use') + ': ' + r.proh.map(i => PROH_L[i]).join(', ') + '.' + (r.proh.includes(8) ? ' This last prohibition applies from 2 December 2026.' : '') : r.dudas.proh ? 'Pending confirmation that the system does not fall under any of them.' : 'Based on your answers, the system does not fall under any of them.']);
    r.t50.forEach(i => ob.push(['Since Aug. 2026', 'Transparencia (art. 50): ' + T50_L[i][0].toLowerCase(), T50_L[i][1]]));
    if (r.nivel === 1 || r.nivel === 1.5 || (r.nivel === 0 && (r.a3.length || r.a1))) {
      const amb = r.a1 ? 'regulated product' + (r.prodReg ? ' (' + r.prodReg + ')' : '') : r.a3.map(i => A3_L[i]).join(', ');
      ob.push([r.a1 ? '2 ago. 2028' : '2 dic. 2027', r.nivel === 1.5 ? 'High risk, unless the exception is confirmed' : r.nivel === 0 ? 'High risk, for the redesigned system' : 'High-risk requirements', 'Area: ' + amb + '. Date set by Regulation (EU) 2026/1744 (Digital Omnibus): 2 December 2027 for the sensitive areas in Annex III and 2 August 2028 for the regulated products in Annex I. Adapting takes months: risk management, data, documentation, human oversight, logging and a management system.']);
      if (r.nivel === 1.5) ob.push(['Before using it', 'Document the exception (Art. 6(3) and 6(4))', 'Anyone relying on the exception must document their assessment before placing the system on the market or putting it into service, and register it.']);
    }
    if (r.gpai) ob.push(['Since Aug. 2025', 'General-purpose models (Arts. 53–55)', 'Technical documentation, copyright policy and a public summary of the training data.']);
    $('resOblig').innerHTML = ob.map(o => `<div class="oblig"><div class="cuando${/202[78]/.test(o[0]) ? ' futuro' : ''}">${o[0]}</div><div class="que"><b>${esc(o[1])}</b><span>${esc(o[2])}</span></div></div>`).join('');

    $('wrapPuntos').hidden = !r.notas.length;
    $('resPuntos').innerHTML = r.notas.map(n => `<div class="punto">${esc(n)}</div>`).join('');

    const g = r.gob;
    $('gobNivel').innerHTML = `<b>${g.tot}<small>/24</small></b><span>${g.nivel}</span>`;
    $('gobTxt').innerHTML = `<b>Governance ${g.nivel.toLowerCase()}.</b> ${g.txt}`;
    $('gobPilares').innerHTML = [1, 2, 3].map(p => `<div class="gp pc${p}"><b>${GPIL[p]}</b><div class="gbar"><i></i></div><span>${g.pil[p]} of 8 points</span></div>`).join('');
    qa('#gobPilares .gbar i').forEach((el, i) => { el.style.width = Math.round(100 * g.pil[i + 1] / 8) + '%'; });
    $('gobGaps').innerHTML = g.gaps.length
      ? '<h5>Pending or partial measures</h5>' + g.gaps.map(x => `<div class="gap pc${x.pil}"><span class="tag">${g.ans[x.id] === 1 ? 'Partly' : 'Pending'}</span><div><b>${x.q.replace(/^¿|\?$/g, '')}</b><span>${x.why}</span></div></div>`).join('')
      : '<p class="gob-ok">All measures are in place according to your answers.</p>';

    // Servicios · 1 Cumplimiento · 2 Gobernanza · 3 Protección de activos
    const s = [], altoAmb = (r.nivel === 1 || r.nivel === 1.5 || (r.nivel === 0 && (r.a3.length || r.a1)));
    const a = r.gob.ans;
    if (r.nivel === 0) s.push([1, 1, 'Urgent analysis of the flagged use', 'Determine whether the system falls under the prohibition and, if so, how to redesign or withdraw it safely.']);
    if (r.nivel === 0 && (r.a3.length || r.a1)) s.push([1, 1, 'Redesign to high-risk standards', 'Redesign the system to remove the prohibited uses and meet the high-risk requirements from the start.']);
    if (r.provisional && r.nivel !== 0) s.push([1, 1, 'Verification of the classification', 'Review the uncertain points and confirm the risk level and your company\'s role.']);
    if (r.nivel === 1) s.push([1, 1, 'High-risk roadmap', 'System classification, conformity assessment route, technical file, risk management, documentation and post-market monitoring, following the AESIA guidelines.']);
    if (r.nivel === 1.5) s.push([1, 1, 'Document the exception', 'Analyse and document the exception so it can be defended before the authority, and prepare the registration.']);
    if (r.t50.length || a.g3 !== 2) s.push([1, 1, 'Transparency adaptation', 'Notices, content labelling and legal texts to comply with Article 50, reviewed on your own application.']);
    s.push([1, a.g2 !== 2 ? 1 : 0, 'AI literacy', 'Training tailored to your company\'s profiles and documented to demonstrate compliance with Article 4. The Territorio WAIQ courses in 2027 serve this purpose.']);
    if (r.nivel === 1 && r.rol === 'Deployer' && r.a3.includes(4)) s.push([2, 1, 'Fundamental rights impact assessment', 'The assessment that Article 27 requires of certain deployers of high-risk systems before using them.']);
    if (altoAmb) s.push([2, 1, 'AI management system', 'An AI risk management framework in line with ISO/IEC 42001, aligned with the Regulation.']);
    if (r.nivel === 2 || r.nivel === 3 || r.nivel === 1.5) s.push([2, r.nivel !== 1.5 ? 1 : 0, 'Good practice review', 'A voluntary review of six key requirements that organises the system\'s governance and prepares you for changes in use or regulation.']);
    s.push([2, (a.g5 !== 2 || a.g6 !== 2 || a.g7 !== 2) ? 1 : 0, 'Responsible AI use guide', 'Rules for your organisation on which tools to use, with which data and under what oversight, and who governs AI.']);
    if (r.arq.rag || r.arq.prompt || r.arq.ft || r.arq.prop || r.rol === 'Provider' || a.g12 !== 2) s.push([3, a.g12 === 0 ? 1 : 0, 'Protection strategy for your AI assets', 'Inventory of algorithms, models, data, software and training methods, and a strategy to protect them through trade secrets, intellectual property or patents; a basis for their valuation.']);
    if (r.t50.includes(1) || r.t50.includes(2) || a.g10 !== 2) s.push([3, a.g10 !== 2 ? 1 : 0, 'Rights over what AI generates', 'Who owns the texts, images, code or designs the system produces, what can be registered or patented and how to exploit it without infringing third-party rights.']);
    if (r.rol === 'Provider' || r.art25 || a.g11 !== 2) s.push([3, a.g11 !== 2 ? 1 : 0, 'AI clauses with your customers', 'How to disclose the use of AI and regulate the originality, ownership and liability of deliverables in contracts.']);
    if (r.arq.api || a.g9 !== 2) s.push([3, a.g9 !== 2 ? 1 : 0, 'Review of contracts with AI providers', 'Use of your data, ownership of outputs, guarantees and liabilities in the AI services you contract.']);
    const CUPO = { 1: 3, 2: 2, 3: 2 };
    const sel = [1, 2, 3].flatMap(p => s.filter(x => x[0] === p).sort((x, y) => y[1] - x[1]).slice(0, CUPO[p]));
    $('resServ').innerHTML = sel.map(x => `<div class="serv pc${x[0]}${x[1] ? ' clave' : ''}"><span class="pil">${GPIL[x[0]]}</span><b>${x[2]}</b><span>${x[3]}</span></div>`).join('');

    const filas = [['Company', r.empresa || '—'], ['System', r.sistema || '—'], ['Description', r.desc || '—'], ['Users', r.usuarios || '—'],
      ['Build', [r.arq.api && 'third-party models', r.arq.rag && 'in-house documentation', r.arq.prompt && 'in-house instructions', r.arq.ft && 'reentrenamiento', r.arq.prop && 'own model', r.arq.ns && 'doesn\'t know'].filter(Boolean).join(', ') || '—'],
      ['Role', (r.rol || 'not sure') + (r.art25 ? ' (modification, change of purpose or own brand)' : '')],
      ['Prohibited uses', r.proh.length ? r.proh.map(i => PROH_L[i]).join(', ') : r.dudas.proh ? 'not sure' : 'ninguno'],
      ['Regulated product', r.a1 || r.a1b ? [r.a1 && 'industry and healthcare', r.a1b && 'machinery and transport'].filter(Boolean).join(', ') + (r.prodReg ? ' · ' + r.prodReg : '') : r.dudas.a1 ? 'not sure' : 'no'],
      ['Sensitive areas', r.a3.length ? r.a3.map(i => A3_L[i]).join(', ') : r.dudas.a3 ? 'not sure' : 'ninguno'],
      ['Ancillary tasks', r.a3.length ? (r.exc.length ? r.exc.map(i => EXC_L[i]).join(', ') : 'ninguna') + (r.perfiles ? ' · profiles people' : '') : 'not applicable'],
      ['Transparency', r.t50.length ? r.t50.map(i => T50_L[i][0].toLowerCase()).join(', ') : 'ninguna'],
      ['General-purpose model', r.gpai ? 'yes' : 'no'],
      ['AI governance', `${r.gob.nivel} · ${r.gob.tot} of 24 points (compliance ${r.gob.pil[1]}, governance ${r.gob.pil[2]}, assets ${r.gob.pil[3]})`],
      ['Pending or partial measures', r.gob.gaps.length ? r.gob.gaps.map(x => x.id.toUpperCase()).join(', ') : 'ninguna']];
    $('tablaResp').innerHTML = filas.map(f => `<tr><td>${f[0]}</td><td>${esc(f[1])}</td></tr>`).join('');
    bar.style.width = '100%';
  }

  function resumenTexto(r) {
    const L = [];
    L.push('Empresa: ' + (r.empresa || '—'), 'Sistema: ' + (r.sistema || '—'), 'Description: ' + (r.desc || '—'), '');
    L.push('Resultado: ' + r.clas + (r.provisional ? ' (provisional)' : ''), 'Papel: ' + (r.rol || 'to be determined'), 'Gobernanza: ' + r.gob.nivel + ' (' + r.gob.tot + '/24)');
    if (r.proh.length) L.push('Prohibited uses flagged: ' + r.proh.map(i => PROH_L[i]).join(', '));
    if (r.a1 || r.a1b) L.push('Regulated product: ' + [r.a1 && 'industry and healthcare', r.a1b && 'machinery and transport'].filter(Boolean).join(', ') + (r.prodReg ? ' · ' + r.prodReg : ''));
    if (r.a3.length) L.push('Sensitive areas: ' + r.a3.map(i => A3_L[i]).join(', '));
    if (r.t50.length) L.push('Transparencia: ' + r.t50.map(i => T50_L[i][0].toLowerCase()).join(', '));
    L.push('', 'Fecha: ' + r.fecha.split('-').reverse().join('/'));
    return L.join('\n');
  }

  /* ===== Exportaciones ===== */
  $('btnPdf').addEventListener('click', () => { track('pdf'); window.print(); });
  $('btnJson').addEventListener('click', () => {
    const r = ultimo || calcular();
    const cuest = { clas: r.clas, cls: ['rc-prohibida', 'rc-alto', 'rc-limitado', 'rc-minimo'][Math.round(r.nivel === 1.5 ? 2 : r.nivel)], alcance: r.alcance, just: r.just, notas: r.notas, rol: r.rol, fecha: r.fecha, desc: r.desc, usuarios: r.usuarios,
      arq: { api: r.arq.api, rag: r.arq.rag, prompt: r.arq.prompt, ft: r.arq.ft, prop: r.arq.prop },
      det: { proh: r.proh, a3: r.a3, exc: r.exc, t50: r.t50, anexo1: r.a1, anexo1b: r.a1b, prodReg: r.prodReg, perfiles: r.perfiles, art25: r.art25, gpai: r.gpai } };
    const out = { origen: 'AI Act ethics assessment · Territorio WAIQ', version: 1, empresa: r.empresa, sistema: r.sistema, provisional: r.provisional, dudas: r.dudas, gobernanza: r.gob, cuestionario: cuest };
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
    const el = document.createElement('a'); el.href = URL.createObjectURL(blob);
    el.download = 'evaluacion_IA_' + ((r.empresa || 'empresa').replace(/[^\wÁÉÍÓÚÑáéíóúñ-]+/g, '_')) + '_' + r.fecha + '.json';
    document.body.appendChild(el); el.click(); setTimeout(() => { URL.revokeObjectURL(el.href); el.remove(); }, 500);
    toast('Answers saved to a .json file');
  });
  $('btnReiniciar').addEventListener('click', () => {
    if (!confirm('All your answers will be deleted. Do you want to start again?')) return;
    try { localStorage.removeItem(CLAVE); localStorage.removeItem(CLAVE + '_lead'); } catch (e) {}
    qa('input[type=checkbox],input[type=radio]').forEach(c => { c.checked = false; });
    qa('input:not([type=checkbox]):not([type=radio]),textarea').forEach(c => { c.value = ''; }); $('qUsuarios').value = '';
    maxPaso = 0; refrescarExc(); $('btnRetomar').hidden = true; mostrar(0); toast('Answers deleted');
  });

  /* ===== Guardado local ===== */
  const CAMPOS = ['fEmpresa', 'fSistema', 'qDesc', 'qUsuarios', 'qProdReg', 'lNombre', 'lEmpresa', 'lEmail', 'lTel'];
  function guardar() {
    try {
      const st = { max: maxPaso, campos: {}, checks: qa('input[type=checkbox]').map(c => c.checked), radios: Object.fromEntries(qa('input[type=radio]:checked').map(c => [c.name, c.value])) };
      CAMPOS.forEach(id => { st.campos[id] = $(id).value; });
      localStorage.setItem(CLAVE, JSON.stringify(st));
    } catch (e) {}
  }
  function cargar() {
    try {
      const st = JSON.parse(localStorage.getItem(CLAVE) || 'null'); if (!st) return;
      CAMPOS.forEach(id => { if (st.campos && st.campos[id] != null) $(id).value = st.campos[id]; });
      qa('input[type=checkbox]').forEach((c, i) => { if (st.checks && st.checks[i] != null) c.checked = st.checks[i]; });
      if (st.radios) Object.entries(st.radios).forEach(([n, v]) => { const x = qa(`input[name="${n}"]`).find(y => y.value === v); if (x) x.checked = true; });
      maxPaso = st.max || 0; refrescarExc();
      if (maxPaso > 0) $('btnRetomar').hidden = false;
    } catch (e) {}
  }
  qa('input,select,textarea').forEach(el => el.addEventListener('change', guardar));
  qa('input:not([type=checkbox]):not([type=radio]),textarea').forEach(el => el.addEventListener('input', guardar));

  /* ===== Envío de leads al webhook (configurable por IT) ===== */
  function leadEnviado() { try { return !!localStorage.getItem(CLAVE + '_lead'); } catch (e) { return false; } }
  function track(ev) { try { if (window.plausible) window.plausible(ev, { props: { campana: CAMPANA } }); } catch (e) {} }
  function datosLead() { return { nombre: $('lNombre').value.trim(), empresa: $('lEmpresa').value.trim() || $('fEmpresa').value.trim(), email: $('lEmail').value.trim(), telefono: $('lTel').value.trim(), consentimiento: $('lConsent').checked, quiere_contacto: $('lContacto').checked }; }
  function enviarLead(evento) {
    if (!CONFIG.webhook) return Promise.resolve(false);
    const r = calcular(); const l = datosLead();
    const payload = { evento, campana: CAMPANA, fecha: new Date().toISOString(), origen: 'AI Act ethics assessment · Territorio WAIQ', url: location.href.split(/[?#]/)[0], lead: l,
      resultado: { clasificacion: r.clas, provisional: r.provisional, rol: r.rol || '', sistema: r.sistema, descripcion: r.desc, usuarios: r.usuarios,
        usos_prohibidos: r.proh.map(i => PROH_L[i]).join('; '), ambitos_anexo3: r.a3.map(i => A3_L[i]).join('; '), transparencia: r.t50.map(i => T50_L[i][0]).join('; '),
        gobernanza_nivel: r.gob.nivel, gobernanza_puntos: r.gob.tot, gob_cumplimiento: r.gob.pil[1], gob_gobernanza: r.gob.pil[2], gob_activos: r.gob.pil[3],
        medidas_pendientes: r.gob.gaps.map(x => x.id.toUpperCase() + (r.gob.ans[x.id] === 1 ? '(parcial)' : '')).join('; '),
        resumen: resumenTexto(r) },
      detalle: { arq: r.arq, dudas: r.dudas, art25: r.art25, gpai: r.gpai, perfiles: r.perfiles, anexo1: r.a1, anexo1b: r.a1b, proh: r.proh, a3: r.a3, exc: r.exc, t50: r.t50, gob: r.gob.ans } };
    try { localStorage.setItem(CLAVE + '_lead', JSON.stringify({ email: l.email, fecha: payload.fecha })); } catch (e) {}
    track(evento === 'resultado' ? 'lead' : 'solicitud_contacto');
    let body, headers;
    if (CONFIG.formato === 'form') {
      const flat = { ...CONFIG.camposExtra, evento, campana: CAMPANA, fecha: payload.fecha, ...l, ...payload.resultado, detalle: JSON.stringify(payload.detalle) };
      body = new URLSearchParams(Object.entries(flat).map(([k, v]) => [k, String(v)])); headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
    } else { body = JSON.stringify({ ...CONFIG.camposExtra, ...payload }); headers = { 'Content-Type': 'application/json' }; }
    return fetch(CONFIG.webhook, { method: 'POST', mode: 'cors', keepalive: true, headers, body }).then(x => x.ok).catch(() =>
      fetch(CONFIG.webhook, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': CONFIG.formato === 'form' ? 'application/x-www-form-urlencoded' : 'text/plain' }, body }).then(() => true).catch(() => false));
  }

  /* ===== Contacto: lleva al formulario de la web, ya rellenado ===== */
  $('btnContacto').addEventListener('click', () => {
    const r = ultimo || calcular();
    if (leadEnviado()) { $('lContacto').checked = true; enviarLead('solicitud_contacto'); }
    cerrar(false);
    const tipo = document.querySelector('#join-form input[name="tipo"][value="asesoramiento"]'); if (tipo) { tipo.checked = true; tipo.dispatchEvent(new Event('change', { bubbles: true })); }
    const set = (id, v) => { const el = $(id); if (el && v && !el.value) el.value = v; };
    set('f-org', r.empresa); set('f-name', $('lNombre').value.trim()); set('f-mail', $('lEmail').value.trim());
    const tech = $('f-tech'); if (tech) { tech.value = 'ia'; tech.dispatchEvent(new Event('change', { bubbles: true })); }
    const texto = `AI Act assessment: ${r.clas}${r.provisional ? ' (provisional)' : ''}. Gobernanza ${r.gob.nivel.toLowerCase()} (${r.gob.tot}/24).${r.sistema ? ' Sistema: ' + r.sistema + '.' : ''} I want to review it with a consultant.`;
    if (window.WAIQ_FORM) { window.WAIQ_FORM.go('asesoramiento', '', texto, 'Advice · AI Act ethics assessment', 'aid'); return; }
    const msg = $('f-msg'); if (msg) msg.value = texto;
    const ins = $('inscripcion'); if (ins) ins.scrollIntoView({ behavior: 'auto' });
    setTimeout(() => { const n = $('f-name'); if (n) n.focus({ preventScroll: true }); }, 60);
  });

  function toast(m) { const t = $('aid-toast'); t.textContent = m; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 2200); }

  /* ===== Abrir / cerrar (enlace directo: #piloto-ia) ===== */
  let lastFocus = null;
  function abrir() {
    if (!root.hidden) return;
    lastFocus = document.activeElement;
    root.hidden = false; document.documentElement.classList.add('aid-open');
    mostrar(0);
    setTimeout(() => $('aid-title').focus({ preventScroll: true }), 30);
  }
  function cerrar(volver = true) {
    if (root.hidden) return;
    root.hidden = true; document.documentElement.classList.remove('aid-open');
    if (location.hash === '#piloto-ia') history.replaceState(null, '', volver ? '#pilotos' : '#inscripcion');
    if (volver) { const p = $('pilotos'); if (p) p.scrollIntoView({ behavior: 'auto' }); if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); }
  }
  $('aid-title').setAttribute('tabindex', '-1');
  $('aid-x').addEventListener('click', () => cerrar(true));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !root.hidden && !document.querySelector('dialog[open]')) cerrar(true); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#piloto-ia"]'); if (!a) return;
    e.preventDefault(); history.pushState(null, '', '#piloto-ia'); abrir();
  });
  const fromHash = () => { if (location.hash === '#piloto-ia') abrir(); else if (!root.hidden) cerrar(false); };
  window.addEventListener('hashchange', fromHash);
  window.addEventListener('popstate', fromHash);
  cargar();
  fromHash();
})();
