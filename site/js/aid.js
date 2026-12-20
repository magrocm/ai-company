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
    { id: 'g1', pil: 1, q: '¿Tenéis un inventario de las herramientas de IA que se usan en la organización, incluidas las que el personal contrata o prueba por su cuenta?', why: 'Sin inventario no hay control: el Reglamento se aplica a cada sistema que se usa, no solo a los que compra la dirección.' },
    { id: 'g2', pil: 1, q: '¿El personal ha recibido formación sobre el uso de la IA y queda constancia documentada?', why: 'Es la obligación de alfabetización del artículo 4, exigible a toda empresa que use IA desde febrero de 2025.' },
    { id: 'g3', pil: 1, q: '¿Identificáis como generados por IA los contenidos que lo requieren, ante clientes y público?', why: 'Desde el 2 de agosto de 2026 el artículo 50 exige marcar contenidos sintéticos y avisar cuando se habla con una IA. Es la obligación más visible para cualquier empresa que use IA generativa.' },
    { id: 'g4', pil: 1, q: '¿Antes de incorporar una nueva herramienta o un nuevo uso de IA, alguien evalúa su nivel de riesgo y las obligaciones que conlleva?', why: 'Un mismo proveedor puede ofrecer usos de riesgo mínimo y otros de alto riesgo: la clasificación se hace por uso, no por herramienta.' },
    { id: 'g5', pil: 2, q: '¿Existe una guía o política de uso responsable de la IA, aprobada por la dirección y conocida por el personal?', why: 'Es el documento que convierte el criterio individual en criterio de empresa: qué se puede hacer, con qué herramientas y con qué límites.' },
    { id: 'g6', pil: 2, q: '¿Hay una persona u órgano con responsabilidad asignada sobre la IA en la organización?', why: 'Sin responsable, nadie actualiza la política, atiende las incidencias ni responde ante un cliente o una autoridad.' },
    { id: 'g7', pil: 2, q: '¿Hay reglas claras sobre qué información puede introducirse en herramientas de IA: datos de clientes, código, documentación técnica, datos personales?', why: 'Lo que se escribe en una herramienta de IA puede salir del control de la empresa. Es el riesgo de confidencialidad más frecuente.' },
    { id: 'g8', pil: 2, q: '¿Una persona revisa los contenidos y decisiones generados por IA antes de usarlos o entregarlos al cliente?', why: 'La supervisión humana evita errores, sesgos y contenidos inadecuados con el nombre de la empresa, y es la medida que más valoran los clientes.' },
    { id: 'g9', pil: 3, q: '¿Habéis revisado qué hacen los proveedores de IA con vuestros datos y de quién son los resultados, según sus condiciones de uso?', why: 'Las condiciones de muchas herramientas permiten usar lo que se introduce para entrenar sus modelos, y no siempre ceden los derechos sobre lo generado.' },
    { id: 'g10', pil: 3, q: '¿Comprobáis que los contenidos, el código y los diseños generados no reproducen obras, marcas o datos de terceros, y sabéis qué parte de lo generado puede protegerse?', why: 'Lo generado por IA puede infringir derechos ajenos y, además, no ser protegible por derechos de autor si no hay intervención humana suficiente. Conviene saber qué se puede registrar, patentar o mantener como secreto.' },
    { id: 'g11', pil: 3, q: '¿Informáis a vuestros clientes del uso de IA en los productos y servicios que entregáis, y lo recogéis en los contratos?', why: 'Cada vez más clientes lo preguntan o lo exigen. Regularlo por escrito evita conflictos sobre originalidad, titularidad y responsabilidad.' },
    { id: 'g12', pil: 3, q: '¿Protegéis como activo propio vuestras instrucciones, flujos de trabajo, bases de datos y modelos ajustados?', why: 'Los prompts, flujos y datos propios son el conocimiento diferencial de la empresa y pueden protegerse como secreto empresarial o por otras vías.' }
  ];
  const GPIL = { 1: 'Cumplimiento del AI Act', 2: 'Gobernanza de la IA', 3: 'Protección de activos' };
  const GNIV = [
    [0, 7, 'Inicial', 'La IA se usa en tu organización sin un marco común: cada persona decide. Es la situación más habitual y también la más expuesta ante un cliente exigente o una incidencia.'],
    [8, 15, 'En construcción', 'Hay medidas, pero sueltas. Conviene ordenarlas en una política única con un responsable, para que lo que hoy depende de personas concretas dependa de la organización.'],
    [16, 21, 'Consolidada', 'Tu organización gestiona la IA con criterio. Los puntos pendientes son los que separan una buena práctica de una práctica demostrable ante clientes, inversores y autoridades.'],
    [22, 24, 'Avanzada', 'Tu organización está entre las que usan la IA con garantías. Queda mantenerlo: revisar la política, formar a las incorporaciones y documentar lo que ya hacéis.']
  ];
  $('gqs').innerHTML = [1, 2, 3].map(p => `<h4 class="gpil pc${p}">${GPIL[p]}</h4>` + GQ.filter(g => g.pil === p).map(g =>
    `<div class="gq"><div class="gtxt">${g.q}<em>${g.why}</em></div><div class="gopts" role="radiogroup" aria-label="Respuesta">` +
    [['2', 'Sí'], ['1', 'En parte'], ['0', 'No']].map(([v, t]) => `<label class="gopt"><input type="radio" name="${g.id}" value="${v}"><span>${t}</span></label>`).join('') +
    '</div></div>').join('')).join('');

  function calcGob() {
    const ans = {}; let tot = 0; const pil = { 1: 0, 2: 0, 3: 0 };
    GQ.forEach(g => { const c = root.querySelector(`input[name="${g.id}"]:checked`); const v = c ? +c.value : 0; ans[g.id] = c ? v : null; tot += v; pil[g.pil] += v; });
    const niv = GNIV.find(n => tot >= n[0] && tot <= n[1]) || GNIV[0];
    return { ans, tot, pil, nivel: niv[2], txt: niv[3], gaps: GQ.filter(g => ans[g.id] !== 2) };
  }

  const PROH_L = ['técnicas ocultas o engañosas', 'explotación de vulnerabilidades', 'puntuación social', 'predicción de delitos por perfil', 'bases de datos faciales masivas', 'emociones de empleados, candidatos o estudiantes', 'categorización por rasgos sensibles', 'identificación biométrica en tiempo real con fines policiales', 'imágenes íntimas no consentidas o material de abuso sexual infantil'];
  const A3_L = ['biometría', 'infraestructuras críticas', 'educación', 'empleo y gestión de personas', 'servicios esenciales (crédito, seguros, prestaciones)', 'actuación policial', 'migración, asilo y fronteras', 'justicia y procesos electorales'];
  const EXC_L = ['tarea administrativa acotada', 'mejora de una actividad humana previa', 'aviso de desviaciones para revisión humana', 'preparación de información para una evaluación humana'];
  const T50_L = [
    ['Conversa con personas', 'Informar con claridad, desde el primer contacto, de que se está interactuando con una IA.'],
    ['Genera contenido', 'Marcar los textos, imágenes, audios o vídeos generados como artificiales, de forma detectable por máquina. Si el sistema ya estaba en el mercado antes del 2 de agosto de 2026, el marcado técnico puede implantarse hasta el 2 de diciembre de 2026.'],
    ['Contenido con personas reales o textos informativos', 'Etiquetar de forma visible las ultrafalsificaciones y declarar la generación artificial de textos informativos publicados sin revisión humana.'],
    ['Emociones o rasgos físicos', 'Informar a las personas expuestas del funcionamiento del sistema y tratar sus datos conforme al RGPD.']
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
    if (n === 1 && !$('qUsuarios').value) msg = 'Indica quién utiliza el sistema para continuar.';
    if (n === 2 && !root.querySelector('input[name="qRol"]:checked')) msg = 'Elige la opción que mejor describe a tu empresa, o «No lo tengo claro».';
    if (n === 3 && !qa('.qProh').some(c => c.checked) && !$('qProhNinguna').checked && !$('qProhNS').checked) msg = 'Marca las que apliquen, «Ninguna de estas» o «No estoy seguro».';
    if (n === 4 && !$('qAnexo1').checked && !$('qAnexo1B').checked && !$('qA1Ninguna').checked && !$('qA1NoSeg').checked && !$('qA1NS').checked) msg = 'Marca la opción que corresponda, aunque sea «No estoy seguro».';
    if (n === 5 && !qa('.qA3').some(c => c.checked) && !$('qA3Ninguna').checked && !$('qA3NS').checked) msg = 'Marca los ámbitos que apliquen, «Ninguno de estos ámbitos» o «No estoy seguro».';
    if (n === 6 && !qa('.qT50').some(c => c.checked) && !$('qGPAI').checked && !$('qT50Ninguna').checked) msg = 'Marca las que apliquen o «Ninguna de estas».';
    if (n === 7 && GQ.some(g => !root.querySelector(`input[name="${g.id}"]:checked`))) msg = 'Responde a las doce preguntas: Sí, En parte o No.';
    if (n === 'D') {
      const em = $('lEmail').value.trim();
      if (!$('lNombre').value.trim() || !$('lEmpresa').value.trim()) msg = 'Indica tu nombre y tu empresa.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) msg = 'Indica un correo electrónico válido.';
      else if (!$('lConsent').checked) msg = 'Para recibir el resultado tienes que aceptar la política de privacidad.';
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
    if (art25) rol = 'Proveedor';

    let nivel, clas, just, alcance, provisional = false;
    if (proh.length) {
      nivel = 0; alcance = null; clas = 'Revisión prioritaria: posible uso prohibido';
      just = 'Has señalado al menos uno de los usos que el Reglamento prohíbe expresamente, los que llevan aparejadas las sanciones más altas. Antes de cualquier otra actuación conviene analizar con un especialista si el sistema encaja realmente en la prohibición y, en su caso, cómo rediseñarlo.';
    } else if (a1) {
      nivel = 1; alcance = 'completo'; clas = 'Alto riesgo: componente de un producto regulado';
      just = 'La IA interviene en la seguridad de un producto que ya requiere certificación europea. El sistema hereda la categoría de alto riesgo y su evaluación se integra en la del propio producto, junto con el organismo que lo certifica.';
    } else if (a3.length && exc.length && !perfiles) {
      nivel = 1.5; alcance = 'lite'; clas = 'Posible alto riesgo, con excepción por confirmar';
      just = 'El sistema opera en un ámbito sensible, pero por lo que describes podría hacer solo tareas auxiliares. Si es así, puede quedar fuera del alto riesgo, aunque la excepción debe analizarse, documentarse y registrarse: no es un «no me afecta», sino un «me afecta menos y debo poder demostrarlo».';
    } else if (a3.length) {
      nivel = 1; alcance = 'completo'; clas = 'Alto riesgo';
      just = 'El sistema interviene en decisiones sobre personas en un ámbito que el Reglamento considera sensible' + (perfiles ? ' y elabora perfiles de personas, lo que impide acogerse a la excepción para tareas auxiliares' : '') + '. Es la categoría con más requisitos: gestión de riesgos, calidad de los datos, documentación técnica, supervisión humana, registros y sistema de gestión, entre otros.';
    } else if (t50.length) {
      nivel = 2; alcance = 'lite'; clas = 'Riesgo limitado: obligaciones de transparencia';
      just = 'No aparecen usos de alto riesgo, pero el sistema conversa con personas o genera contenido. Las obligaciones de transparencia son exigibles desde el 2 de agosto de 2026 y son las más fáciles de verificar desde fuera.';
    } else {
      nivel = 3; alcance = 'lite'; clas = 'Riesgo mínimo';
      just = 'Con tus respuestas, el sistema no presenta usos prohibidos, de alto riesgo ni obligaciones específicas de transparencia. Aun así, algunas obligaciones generales ya te aplican y una buena gobernanza protege el valor de lo que has construido.';
    }
    if (nivel > 0 && (dudas.proh || (nivel > 1 && (dudas.a1 || dudas.a3)))) provisional = true;
    if (dudas.rol) provisional = true;

    const notas = [];
    if (dudas.proh) notas.push('Has indicado dudas sobre los usos prohibidos. Es el primer punto que conviene aclarar: si encajara, el tratamiento cambia por completo.');
    if (dudas.a1 || dudas.a3) notas.push('Has indicado dudas sobre ' + (dudas.a1 && dudas.a3 ? 'los productos regulados y los ámbitos sensibles' : dudas.a1 ? 'los productos regulados' : 'los ámbitos sensibles') + '. Toma el resultado como provisional hasta confirmar ese punto, porque es el que decide si el sistema es o no de alto riesgo.');
    if (dudas.rol) notas.push('No se ha podido determinar el papel de tu empresa. Es una pregunta clave: las obligaciones de quien ofrece el sistema son muchas más que las de quien lo usa.');
    if (art25) notas.push('Al modificar a fondo un sistema ajeno, cambiar su uso o venderlo con tu marca, tu empresa asume las obligaciones del proveedor, aunque no lo haya desarrollado.');
    if (arq.api && !arq.ft) notas.push('Tu sistema se apoya en modelos de otras empresas. Sus condiciones de uso (qué hacen con tus datos, de quién son los resultados, qué garantías ofrecen) forman parte de tu posición de cumplimiento y conviene revisarlas.');
    if (arq.ft) notas.push('Haber reentrenado un modelo de terceros puede situarte como proveedor del modelo modificado, con obligaciones adicionales. Requiere un análisis específico.');
    if (arq.rag || arq.prompt) notas.push('La documentación propia que consulta el sistema y las instrucciones que definen su comportamiento son el conocimiento diferencial de tu empresa. Pueden protegerse como secreto empresarial si se adoptan las medidas adecuadas y, según su naturaleza, también mediante propiedad intelectual o patentes.');
    if (gpai) notas.push('Ofrecer a terceros un modelo de propósito general conlleva obligaciones específicas (documentación, política de derechos de autor, resumen de los datos de entrenamiento) que requieren un análisis separado.');
    if (a1b && !a1) notas.push('En maquinaria y transporte, las exigencias del Reglamento llegarán a través de la normativa de cada sector; en maquinaria, mediante un acto delegado de la Comisión aplicable a más tardar el 2 de agosto de 2028. Conviene seguir su evolución.');
    if ($('qA1NoSeg').checked) notas.push('La IA va integrada en un producto regulado pero, según indicas, no cumple una función de seguridad. Tras la reforma de julio de 2026 eso la deja fuera del alto riesgo por esta vía, aunque conviene documentar el análisis de la función que desempeña.');
    if (proh.length && a3.length) notas.push('Aunque se eliminaran los usos prohibidos, el sistema seguiría operando en un ámbito sensible (' + a3.map(i => A3_L[i]).join(', ') + ')' + (perfiles ? ' y elaborando perfiles de personas' : '') + ': el rediseño debe plantearse ya conforme a los requisitos de alto riesgo.');
    if (proh.includes(6)) notas.push('Clasificar a las personas por sexo, edad u otros atributos protegidos no figura como tal entre las prohibiciones del Reglamento de IA, pero es contrario a la normativa de igualdad y no discriminación y a la de protección de datos, sea cual sea el resultado de esta evaluación.');
    if (a3.length && exc.length && perfiles) notas.push('Aunque has señalado tareas auxiliares, el sistema elabora perfiles de personas: en ese caso la excepción no es aplicable.');

    return {
      gob: calcGob(), nivel, clas, just, alcance, provisional, rol, notas, arq, dudas, art25, gpai, perfiles, a1, a1b, proh, a3, exc, t50,
      empresa: $('fEmpresa').value.trim(), sistema: $('fSistema').value.trim(), desc: $('qDesc').value.trim(), usuarios: $('qUsuarios').value, prodReg: $('qProdReg').value.trim(),
      fecha: new Date().toISOString().slice(0, 10)
    };
  }

  const ROL_TXT = {
    'Proveedor': 'Proveedor. Es la posición con más obligaciones; recuerda que el uso solo interno también cuenta como puesta en servicio.',
    'Responsable del despliegue': 'Responsable del despliegue. Tus obligaciones se centran en usar el sistema conforme a sus instrucciones, supervisarlo e informar a las personas afectadas.',
    'Importador / distribuidor': 'Importador o distribuidor. Tu papel es comprobar que el proveedor ha cumplido lo que le corresponde antes de comercializar el sistema.'
  };

  let ultimo = null;
  function pintarResultado() {
    const r = calcular(); ultimo = r;
    const fechaEs = r.fecha.split('-').reverse().join('/');
    $('resEtq').textContent = 'Resultado de la evaluación' + (r.sistema ? ' · ' + r.sistema : '');
    $('resProv').innerHTML = r.provisional ? '<span class="res-prov">Resultado provisional: hay respuestas por confirmar</span>' : '';
    $('resClas').textContent = r.clas; $('resJust').textContent = r.just;
    $('resRol').innerHTML = '<b>Papel de tu empresa:</b> ' + (r.rol ? ROL_TXT[r.rol] : 'por determinar.');
    $('imprDatos').innerHTML = (r.empresa ? '<b>' + esc(r.empresa) + '</b> · ' : '') + (r.sistema ? esc(r.sistema) + ' · ' : '') + fechaEs;
    root.dataset.nivel = String(r.nivel).replace('.', '-');

    const niveles = qa('#pirRes .nivel');
    niveles.forEach(n => n.classList.remove('activo', 'duda'));
    if (r.nivel === 1.5) { niveles[1].classList.add('duda'); niveles[2].classList.add('activo'); }
    else niveles[r.nivel].classList.add('activo');
    if (r.nivel === 0 && (r.a3.length || r.a1)) niveles[1].classList.add('duda');

    const ob = [];
    ob.push(['Desde feb. 2025', 'Alfabetización en IA (art. 4)', 'Toda empresa que ofrece o usa sistemas de IA debe adoptar medidas para que su personal tenga conocimientos suficientes sobre ellos. Desde el 27 de julio de 2026 es una obligación de medios: no exige garantizar un nivel concreto, pero sí poder demostrar qué se ha hecho.']);
    ob.push(['Desde feb. 2025', 'Usos prohibidos (art. 5)', r.proh.length ? 'Has señalado ' + r.proh.length + ' posible' + (r.proh.length > 1 ? 's usos prohibidos' : ' uso prohibido') + ': ' + r.proh.map(i => PROH_L[i]).join(', ') + '.' + (r.proh.includes(8) ? ' Esta última prohibición se aplica desde el 2 de diciembre de 2026.' : '') : r.dudas.proh ? 'Pendiente de confirmar que el sistema no incurre en ninguno.' : 'Según tus respuestas, el sistema no incurre en ninguno.']);
    r.t50.forEach(i => ob.push(['Desde ago. 2026', 'Transparencia (art. 50): ' + T50_L[i][0].toLowerCase(), T50_L[i][1]]));
    if (r.nivel === 1 || r.nivel === 1.5 || (r.nivel === 0 && (r.a3.length || r.a1))) {
      const amb = r.a1 ? 'producto regulado' + (r.prodReg ? ' (' + r.prodReg + ')' : '') : r.a3.map(i => A3_L[i]).join(', ');
      ob.push([r.a1 ? '2 ago. 2028' : '2 dic. 2027', r.nivel === 1.5 ? 'Alto riesgo, si no se confirma la excepción' : r.nivel === 0 ? 'Alto riesgo, para el sistema rediseñado' : 'Requisitos de alto riesgo', 'Ámbito: ' + amb + '. Fecha fijada por el Reglamento (UE) 2026/1744 (Ómnibus Digital): 2 de diciembre de 2027 para los ámbitos sensibles del Anexo III y 2 de agosto de 2028 para los productos regulados del Anexo I. Adaptarse lleva meses: gestión de riesgos, datos, documentación, supervisión humana, registros y sistema de gestión.']);
      if (r.nivel === 1.5) ob.push(['Antes de usarlo', 'Documentar la excepción (art. 6.3 y 6.4)', 'Quien se acoge a la excepción debe documentar su evaluación antes de comercializar o poner en servicio el sistema, y registrarlo.']);
    }
    if (r.gpai) ob.push(['Desde ago. 2025', 'Modelos de propósito general (arts. 53–55)', 'Documentación técnica, política de derechos de autor y resumen público de los datos de entrenamiento.']);
    $('resOblig').innerHTML = ob.map(o => `<div class="oblig"><div class="cuando${/202[78]/.test(o[0]) ? ' futuro' : ''}">${o[0]}</div><div class="que"><b>${esc(o[1])}</b><span>${esc(o[2])}</span></div></div>`).join('');

    $('wrapPuntos').hidden = !r.notas.length;
    $('resPuntos').innerHTML = r.notas.map(n => `<div class="punto">${esc(n)}</div>`).join('');

    const g = r.gob;
    $('gobNivel').innerHTML = `<b>${g.tot}<small>/24</small></b><span>${g.nivel}</span>`;
    $('gobTxt').innerHTML = `<b>Gobernanza ${g.nivel.toLowerCase()}.</b> ${g.txt}`;
    $('gobPilares').innerHTML = [1, 2, 3].map(p => `<div class="gp pc${p}"><b>${GPIL[p]}</b><div class="gbar"><i></i></div><span>${g.pil[p]} de 8 puntos</span></div>`).join('');
    qa('#gobPilares .gbar i').forEach((el, i) => { el.style.width = Math.round(100 * g.pil[i + 1] / 8) + '%'; });
    $('gobGaps').innerHTML = g.gaps.length
      ? '<h5>Medidas pendientes o parciales</h5>' + g.gaps.map(x => `<div class="gap pc${x.pil}"><span class="tag">${g.ans[x.id] === 1 ? 'En parte' : 'Pendiente'}</span><div><b>${x.q.replace(/^¿|\?$/g, '')}</b><span>${x.why}</span></div></div>`).join('')
      : '<p class="gob-ok">Todas las medidas están implantadas según tus respuestas.</p>';

    // Servicios · 1 Cumplimiento · 2 Gobernanza · 3 Protección de activos
    const s = [], altoAmb = (r.nivel === 1 || r.nivel === 1.5 || (r.nivel === 0 && (r.a3.length || r.a1)));
    const a = r.gob.ans;
    if (r.nivel === 0) s.push([1, 1, 'Análisis urgente del uso señalado', 'Determinar si el sistema encaja en la prohibición y, en su caso, cómo rediseñarlo o retirarlo con seguridad.']);
    if (r.nivel === 0 && (r.a3.length || r.a1)) s.push([1, 1, 'Rediseño conforme al alto riesgo', 'Rediseñar el sistema para eliminar los usos prohibidos y cumplir desde el inicio los requisitos de alto riesgo.']);
    if (r.provisional && r.nivel !== 0) s.push([1, 1, 'Verificación de la clasificación', 'Revisar los puntos dudosos y confirmar el nivel de riesgo y el papel de tu empresa.']);
    if (r.nivel === 1) s.push([1, 1, 'Hoja de ruta de alto riesgo', 'Clasificación del sistema, vía de evaluación de la conformidad, expediente técnico, gestión de riesgos, documentación y vigilancia poscomercialización, siguiendo las guías de la AESIA.']);
    if (r.nivel === 1.5) s.push([1, 1, 'Documentar la excepción', 'Analizar y documentar la excepción para poder sostenerla ante la autoridad, y preparar el registro.']);
    if (r.t50.length || a.g3 !== 2) s.push([1, 1, 'Adaptación a la transparencia', 'Avisos, etiquetado de contenidos y textos legales para cumplir el artículo 50, revisados sobre tu propia aplicación.']);
    s.push([1, a.g2 !== 2 ? 1 : 0, 'Alfabetización en IA', 'Formación adaptada a los perfiles de tu empresa y documentada para acreditar el artículo 4. Los cursos de Territorio WAIQ en 2027 sirven para ello.']);
    if (r.nivel === 1 && r.rol === 'Responsable del despliegue' && r.a3.includes(4)) s.push([2, 1, 'Evaluación de impacto en derechos fundamentales', 'La evaluación que el artículo 27 exige a determinados responsables del despliegue de sistemas de alto riesgo antes de usarlos.']);
    if (altoAmb) s.push([2, 1, 'Sistema de gestión de la IA', 'Un marco de gestión de riesgos de la IA conforme a la norma ISO/IEC 42001, alineado con el Reglamento.']);
    if (r.nivel === 2 || r.nivel === 3 || r.nivel === 1.5) s.push([2, r.nivel !== 1.5 ? 1 : 0, 'Diagnóstico de buenas prácticas', 'Una revisión voluntaria sobre seis requisitos clave que ordena la gobernanza del sistema y te prepara ante cambios de uso o de normativa.']);
    s.push([2, (a.g5 !== 2 || a.g6 !== 2 || a.g7 !== 2) ? 1 : 0, 'Guía de uso responsable de la IA', 'Reglas para tu organización sobre qué herramientas usar, con qué datos y bajo qué supervisión, y quién gobierna la IA.']);
    if (r.arq.rag || r.arq.prompt || r.arq.ft || r.arq.prop || r.rol === 'Proveedor' || a.g12 !== 2) s.push([3, a.g12 === 0 ? 1 : 0, 'Estrategia de protección de tus activos de IA', 'Inventario de algoritmos, modelos, datos, software y métodos de entrenamiento, y estrategia para protegerlos mediante secreto empresarial, propiedad intelectual o patentes; base para su valoración.']);
    if (r.t50.includes(1) || r.t50.includes(2) || a.g10 !== 2) s.push([3, a.g10 !== 2 ? 1 : 0, 'Derechos sobre lo que genera la IA', 'A quién pertenecen los textos, imágenes, código o diseños que produce el sistema, qué puede registrarse o patentarse y cómo explotarlo sin vulnerar derechos de terceros.']);
    if (r.rol === 'Proveedor' || r.art25 || a.g11 !== 2) s.push([3, a.g11 !== 2 ? 1 : 0, 'Cláusulas de IA con tus clientes', 'Cómo informar del uso de IA y regular en los contratos la originalidad, la titularidad y la responsabilidad de lo entregado.']);
    if (r.arq.api || a.g9 !== 2) s.push([3, a.g9 !== 2 ? 1 : 0, 'Revisión de contratos con proveedores de IA', 'Uso de tus datos, titularidad de los resultados, garantías y responsabilidades en los servicios de IA que contratas.']);
    const CUPO = { 1: 3, 2: 2, 3: 2 };
    const sel = [1, 2, 3].flatMap(p => s.filter(x => x[0] === p).sort((x, y) => y[1] - x[1]).slice(0, CUPO[p]));
    $('resServ').innerHTML = sel.map(x => `<div class="serv pc${x[0]}${x[1] ? ' clave' : ''}"><span class="pil">${GPIL[x[0]]}</span><b>${x[2]}</b><span>${x[3]}</span></div>`).join('');

    const filas = [['Empresa', r.empresa || '—'], ['Sistema', r.sistema || '—'], ['Descripción', r.desc || '—'], ['Usuarios', r.usuarios || '—'],
      ['Construcción', [r.arq.api && 'modelos de terceros', r.arq.rag && 'documentación propia', r.arq.prompt && 'instrucciones propias', r.arq.ft && 'reentrenamiento', r.arq.prop && 'modelo propio', r.arq.ns && 'no lo sabe'].filter(Boolean).join(', ') || '—'],
      ['Papel', (r.rol || 'no lo tiene claro') + (r.art25 ? ' (modificación, cambio de uso o marca propia)' : '')],
      ['Usos prohibidos', r.proh.length ? r.proh.map(i => PROH_L[i]).join(', ') : r.dudas.proh ? 'no está seguro' : 'ninguno'],
      ['Producto regulado', r.a1 || r.a1b ? [r.a1 && 'industria y sanidad', r.a1b && 'maquinaria y transporte'].filter(Boolean).join(', ') + (r.prodReg ? ' · ' + r.prodReg : '') : r.dudas.a1 ? 'no está seguro' : 'no'],
      ['Ámbitos sensibles', r.a3.length ? r.a3.map(i => A3_L[i]).join(', ') : r.dudas.a3 ? 'no está seguro' : 'ninguno'],
      ['Tareas auxiliares', r.a3.length ? (r.exc.length ? r.exc.map(i => EXC_L[i]).join(', ') : 'ninguna') + (r.perfiles ? ' · elabora perfiles de personas' : '') : 'no aplica'],
      ['Transparencia', r.t50.length ? r.t50.map(i => T50_L[i][0].toLowerCase()).join(', ') : 'ninguna'],
      ['Modelo de propósito general', r.gpai ? 'sí' : 'no'],
      ['Gobernanza de la IA', `${r.gob.nivel} · ${r.gob.tot} de 24 puntos (cumplimiento ${r.gob.pil[1]}, gobernanza ${r.gob.pil[2]}, activos ${r.gob.pil[3]})`],
      ['Medidas pendientes o parciales', r.gob.gaps.length ? r.gob.gaps.map(x => x.id.toUpperCase()).join(', ') : 'ninguna']];
    $('tablaResp').innerHTML = filas.map(f => `<tr><td>${f[0]}</td><td>${esc(f[1])}</td></tr>`).join('');
    bar.style.width = '100%';
  }

  function resumenTexto(r) {
    const L = [];
    L.push('Empresa: ' + (r.empresa || '—'), 'Sistema: ' + (r.sistema || '—'), 'Descripción: ' + (r.desc || '—'), '');
    L.push('Resultado: ' + r.clas + (r.provisional ? ' (provisional)' : ''), 'Papel: ' + (r.rol || 'por determinar'), 'Gobernanza: ' + r.gob.nivel + ' (' + r.gob.tot + '/24)');
    if (r.proh.length) L.push('Usos prohibidos señalados: ' + r.proh.map(i => PROH_L[i]).join(', '));
    if (r.a1 || r.a1b) L.push('Producto regulado: ' + [r.a1 && 'industria y sanidad', r.a1b && 'maquinaria y transporte'].filter(Boolean).join(', ') + (r.prodReg ? ' · ' + r.prodReg : ''));
    if (r.a3.length) L.push('Ámbitos sensibles: ' + r.a3.map(i => A3_L[i]).join(', '));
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
    const out = { origen: 'Evaluación ética para el AI Act · Territorio WAIQ', version: 1, empresa: r.empresa, sistema: r.sistema, provisional: r.provisional, dudas: r.dudas, gobernanza: r.gob, cuestionario: cuest };
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
    const el = document.createElement('a'); el.href = URL.createObjectURL(blob);
    el.download = 'evaluacion_IA_' + ((r.empresa || 'empresa').replace(/[^\wÁÉÍÓÚÑáéíóúñ-]+/g, '_')) + '_' + r.fecha + '.json';
    document.body.appendChild(el); el.click(); setTimeout(() => { URL.revokeObjectURL(el.href); el.remove(); }, 500);
    toast('Respuestas guardadas en un fichero .json');
  });
  $('btnReiniciar').addEventListener('click', () => {
    if (!confirm('Se borrarán todas tus respuestas. ¿Quieres empezar de nuevo?')) return;
    try { localStorage.removeItem(CLAVE); localStorage.removeItem(CLAVE + '_lead'); } catch (e) {}
    qa('input[type=checkbox],input[type=radio]').forEach(c => { c.checked = false; });
    qa('input:not([type=checkbox]):not([type=radio]),textarea').forEach(c => { c.value = ''; }); $('qUsuarios').value = '';
    maxPaso = 0; refrescarExc(); $('btnRetomar').hidden = true; mostrar(0); toast('Respuestas borradas');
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
    const payload = { evento, campana: CAMPANA, fecha: new Date().toISOString(), origen: 'Evaluación ética para el AI Act · Territorio WAIQ', url: location.href.split(/[?#]/)[0], lead: l,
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
    const texto = `Evaluación AI Act: ${r.clas}${r.provisional ? ' (provisional)' : ''}. Gobernanza ${r.gob.nivel.toLowerCase()} (${r.gob.tot}/24).${r.sistema ? ' Sistema: ' + r.sistema + '.' : ''} Quiero revisarlo con un consultor.`;
    if (window.WAIQ_FORM) { window.WAIQ_FORM.go('asesoramiento', '', texto, 'Asesoramiento · Evaluación ética para el AI Act', 'aid'); return; }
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
