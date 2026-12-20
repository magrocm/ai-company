/* MADRID TERRITORIO WAIQ · programme of activities and their invitations.
   Each activity has its own invitation: content (intro, audience, takeaways, agenda) and its own look.
   Loaded before site.js, which renders the lists and opens the invitations. */
window.WAIQ_EVENTS = [
  /* ── Jornadas 2027: presentation, international meeting and pilots ── */
  { k: 'jornada', t: ['web3', 'ia', 'q'], when: 'Enero 2027', where: 'Fundación PONS · Madrid y en línea', look: 'launch', fmt: 'Acto de presentación · 2 h',
    title: 'Presentación oficial de Madrid Territorio WAIQ', desc: 'Arranque del nodo de enlace: servicios, calendario 2027, pilotos y red de colaboradores.',
    intro: 'Arranca Madrid Territorio WAIQ, el nodo de enlace que conecta startups, pymes, universidades e instituciones para proteger y rentabilizar la innovación en Web3, IA y cuántica. Te contamos qué ofrecemos y cómo participar desde el primer día.',
    who: ['Empresas, startups y pymes tecnológicas', 'Universidades, centros de investigación y CSIC', 'Administraciones, asociaciones e inversores'],
    take: ['Los servicios de asesoramiento gratuitos y cómo pedirlos', 'El calendario 2027 de formación y networking', 'Contacto directo con la red de enlace'],
    prog: [['18:00', 'Bienvenida institucional'], ['18:20', 'Territorio WAIQ: objetivos, servicios y calendario'], ['18:50', 'Mesa: Madrid, potencia en tecnologías WAIQ'], ['19:30', 'Cóctel de networking']] },

  { k: 'jornada', intl: true, t: ['web3', 'ia', 'q'], when: 'Septiembre 2027', where: 'Madrid · híbrido', look: 'globe', fmt: 'Encuentro anual · 1 día',
    title: 'Encuentro Internacional WAIQ-Madrid', desc: 'El encuentro anual de la red: Madrid con los hubs europeos y globales en IA, Web3 y cuántica.',
    intro: 'El gran encuentro anual de la red WAIQ. Ponentes internacionales de referencia, hubs europeos y globales de IA, Web3 y cuántica, y el ecosistema madrileño en un mismo espacio para crear alianzas y proyectos.',
    who: ['Todo el ecosistema WAIQ de Madrid', 'Hubs, universidades y empresas internacionales', 'Inversores y responsables públicos'],
    take: ['Tendencias globales de las tres tecnologías', 'Alianzas con hubs europeos e internacionales', 'Visibilidad para tu proyecto ante la red'],
    prog: [['09:30', 'Bienvenida institucional'], ['10:00', 'Conferencia inaugural internacional'], ['11:00', 'Paneles: IA, Web3 y cuántica en el mundo'], ['13:00', 'Almuerzo de networking'], ['15:00', 'Madrid ante la red global: proyectos y alianzas'], ['17:00', 'Clausura']] },


  /* ── Encuentros sectoriales 2027 ── */
  { k: 'sector', sector: 'Tecnológico y startups', t: ['web3', 'ia', 'q'], when: 'Abril 2027', where: 'Madrid', look: 'growth', fmt: 'Encuentro presencial · 4 h',
    title: 'Encuentro sectorial: sector tecnológico y startups', desc: 'Innovadores, corporates, inversores y el ecosistema de propiedad intelectual.',
    intro: 'Startups, empresas tecnológicas, corporates e inversores frente a frente: cómo proteger la innovación desde el primer día, qué valora un inversor de tu cartera de propiedad industrial y cómo colaborar con grandes empresas sin perder el control de tu tecnología.',
    who: ['Startups y scaleups de IA, Web3 y cuántica', 'Corporates con programas de innovación abierta', 'Inversores, aceleradoras e incubadoras'],
    take: ['Estrategia de PI para startups: qué proteger primero', 'Claves para negociar con corporates: NDA, pruebas de concepto y licencias', 'Presentación de proyectos ante inversores'],
    prog: [['09:30', 'Acreditación y café'], ['10:00', 'Ponencia: la PI como palanca de crecimiento de una startup'], ['10:45', 'Mesa: corporates e innovación abierta'], ['11:45', 'Presentación de proyectos ante inversores'], ['12:45', 'Networking']] },

  { k: 'sector', sector: 'Industrial y manufacturero', t: ['q', 'ia'], when: 'Junio 2027', where: 'Madrid', look: 'transfer', fmt: 'Encuentro presencial · 4 h',
    title: 'Encuentro sectorial: sector industrial y manufacturero', desc: 'Innovación, patentes y cuántica en la industria madrileña.',
    intro: 'La industria madrileña ante la IA y la cuántica: optimización de procesos, mantenimiento predictivo, sensores de precisión y ciberseguridad post-cuántica, y cómo proteger con patentes y secretos industriales lo que se desarrolla en planta.',
    who: ['Empresas industriales y manufactureras', 'Ingenierías y proveedores de automatización', 'Centros tecnológicos y clústeres industriales'],
    take: ['Casos de IA y cuántica aplicados a la industria', 'Patente o secreto industrial: cómo decidir', 'Contactos con centros tecnológicos y proveedores'],
    prog: [['09:30', 'Acreditación y café'], ['10:00', 'Ponencia: la industria se encuentra con la IA y la cuántica'], ['10:45', 'Casos de planta: optimización y mantenimiento predictivo'], ['11:45', 'Mesa: patentes, secretos industriales y vigilancia tecnológica'], ['12:45', 'Networking con centros tecnológicos y clústeres']] },

  { k: 'sector', sector: 'Servicios y consultoría', t: ['web3', 'ia'], when: 'Julio 2027', where: 'Madrid', look: 'market', fmt: 'Encuentro presencial · 4 h',
    title: 'Encuentro sectorial: servicios y consultoría', desc: 'La PI como activo de negocio para despachos, consultoras y servicios profesionales.',
    intro: 'Despachos, consultoras y empresas de servicios profesionales ante la IA generativa y la Web3: nuevos servicios para sus clientes, riesgos de confidencialidad y de quién es lo que generan las herramientas de IA.',
    who: ['Despachos de abogados y asesorías', 'Consultoras y empresas de servicios profesionales', 'Responsables de innovación y gestión del conocimiento'],
    take: ['Uso seguro de la IA generativa con información de clientes', 'La PI como servicio y como activo de negocio', 'Nuevas oportunidades de asesoramiento en Web3 e IA'],
    prog: [['09:30', 'Acreditación y café'], ['10:00', 'Ponencia: los servicios profesionales en la era de la IA'], ['10:45', 'Confidencialidad, datos y propiedad de los resultados de la IA'], ['11:45', 'Mesa: nuevos servicios en Web3 e IA'], ['12:45', 'Networking']] },

  { k: 'sector', sector: 'Salud y biotecnología', t: ['ia', 'q'], when: 'Septiembre 2027', where: 'Madrid', look: 'balance', fmt: 'Encuentro presencial · 4 h',
    title: 'Encuentro sectorial: salud y biotecnología', desc: 'Protección de desarrollos biotecnológicos y tecnologías aplicadas a la salud.',
    intro: 'IA para el diagnóstico, simulación cuántica de moléculas y datos de salud: cómo proteger los desarrollos biotecnológicos y médicos, y qué exigen el AI Act y la normativa de productos sanitarios.',
    who: ['Empresas biotecnológicas y de tecnología sanitaria', 'Hospitales e institutos de investigación sanitaria', 'Startups de salud digital'],
    take: ['Estrategia de patentes en biotecnología y salud', 'IA de alto riesgo en sanidad: obligaciones del AI Act', 'Contactos con hospitales, investigadores e inversores del sector'],
    prog: [['09:30', 'Acreditación y café'], ['10:00', 'Ponencia: IA y cuántica en salud y biotecnología'], ['10:45', 'Patentar en biotecnología: plazos, datos y ensayos'], ['11:45', 'Mesa: IA sanitaria, AI Act y productos sanitarios'], ['12:45', 'Networking']] },

  /* ── Formación: seminars and the summer course in Harvard ── */
  { k: 'seminario', t: ['ia'], when: 'Ene–Feb 2027', where: 'Híbrido · Madrid y en línea', look: 'circuit', fmt: '2 sesiones de 3 h · híbrido',
    title: 'Inteligencia artificial: gobierno, riesgos y PI', desc: 'El AI Act en detalle, responsabilidades y propiedad intelectual en IA generativa.',
    intro: 'Qué exige el Reglamento europeo de IA (AI Act) a tu empresa, cómo organizar el gobierno de la IA y de quién es lo que crea una IA generativa. Dos sesiones prácticas con expertos en regulación y propiedad industrial.',
    who: ['Pymes y startups que desarrollan o usan IA', 'Responsables legales, de cumplimiento y de datos', 'Investigadores que transfieren modelos a la empresa'],
    take: ['Mapa de obligaciones del AI Act según el riesgo', 'Modelo de política interna de uso de IA', 'Criterios para proteger modelos, datos y resultados'],
    prog: [['Sesión 1', 'El AI Act en detalle: niveles de riesgo, plazos y sanciones'], ['Sesión 1', 'Gobierno de la IA: roles, inventario y documentación'], ['Sesión 2', 'Responsabilidad y transparencia de los sistemas de IA'], ['Sesión 2', 'PI en IA generativa: datos de entrenamiento, autoría y patentes'], ['Cierre', 'Caso práctico y certificado de asistencia']] },

  { k: 'seminario', t: ['web3', 'ia', 'q'], when: 'Marzo 2027', where: 'Híbrido · Madrid y en línea', look: 'orbits', fmt: 'Seminario de 3 h · híbrido',
    title: 'Madrid Territorio WAIQ: la convergencia que viene', desc: 'Visión tecnológica, jurídica, ética y de PI de las tres tecnologías.',
    intro: 'La sesión que abre el ciclo formativo: cómo se cruzan la Web3, la IA y la cuántica y qué significa esa convergencia para la propiedad intelectual, la ética y la regulación de tu empresa.',
    who: ['Directivos y emprendedores tecnológicos', 'Profesionales del derecho y de la PI', 'Investigadores y centros tecnológicos'],
    take: ['Visión de conjunto de las tres tecnologías', 'Mapa regulatorio: AI Act, MiCA y eIDAS 2.0', 'Primeros pasos para identificar tus activos'],
    prog: [['10:00', 'Bienvenida: Madrid, territorio WAIQ'], ['10:20', 'Visión tecnológica: qué cambia con cada tecnología'], ['11:10', 'Visión jurídica y ética de la convergencia'], ['12:00', 'Propiedad intelectual: qué se puede proteger y cómo'], ['12:45', 'Debate y certificado de asistencia']] },

  { k: 'seminario', summer: true, t: ['web3', 'ia', 'q'], when: 'Junio 2027', where: 'RCC at Harvard University · Cambridge (EE. UU.)', look: 'crimson', fmt: '3 días · 21 horas · presencial',
    title: 'Curso de verano en Harvard: Web3, AI and Quantum Computing', desc: 'Tres días en el Real Colegio Complutense de Harvard sobre los retos técnicos, legales y éticos de la Web3, la IA y la computación cuántica, con el método del caso.',
    intro: 'Challenges and opportunities for innovators, legal professionals and other curious minds. Tres días en el Real Colegio Complutense at Harvard University para entender la Web3, la IA y la computación cuántica desde sus dimensiones técnica, legal y ética, con profesores expertos y el método del caso.',
    who: ['Innovadores y emprendedores tecnológicos', 'Abogados y profesionales del derecho', 'Responsables de políticas públicas y mentes curiosas'],
    take: ['Diploma (asistencia al 80 % y participación activa)', 'Documentación y materiales del curso', 'Red de contactos en Harvard y Madrid'],
    prog: [['Día 1', 'Computación cuántica'], ['Día 2', 'Web3 e IA: ética'], ['Día 3', 'Ecosistemas de innovación']],
    price: 'Gratuito para los participantes del programa (no incluye viajes, alojamiento ni comidas)' },

  { k: 'seminario', t: ['q'], when: 'Julio 2027', where: 'Híbrido · Madrid y en línea', look: 'wave', fmt: 'Seminario-taller de 3,5 h · híbrido',
    title: '¿Cómo identificar y proteger los activos WAIQ?', desc: 'Patentes cuánticas, secretos empresariales y licencias.',
    intro: 'Cómo identificar lo que vale en un proyecto cuántico —algoritmos, hardware, software y datos— y elegir entre patente, secreto empresarial o licencia. Termina con un taller sobre tu propio proyecto.',
    who: ['Empresas y grupos de investigación en cuántica', 'Oficinas de transferencia', 'Inversores tecnológicos'],
    take: ['Método para inventariar activos intangibles', 'Criterios: patente o secreto empresarial', 'Modelos de cláusulas de licencia'],
    prog: [['10:00', 'Panorama de patentes cuánticas en Europa'], ['10:45', '¿Se puede patentar un algoritmo cuántico?'], ['11:45', 'Secretos empresariales en software cuántico'], ['12:30', 'Licencias y colaboración universidad–empresa'], ['13:15', 'Taller: inventario de activos de tu proyecto']] },

  { k: 'jornada', pilots: true, t: ['web3', 'ia'], when: 'Noviembre 2027', where: 'Madrid', look: 'neural', fmt: 'Jornada de presentación · 3 h',
    title: 'Presentación de los pilotos WAIQ', desc: 'Evaluación ética para el AI Act e identidad descentralizada DID/VC, presentadas a empresas.',
    intro: 'Presentamos los resultados de los dos pilotos del programa: la herramienta de evaluación ética para el AI Act y el sistema de identidad descentralizada W3C DID + Verifiable Credentials, con demostraciones en directo y las organizaciones que los han validado.',
    who: ['Empresas que usan IA o emiten certificados', 'Administraciones públicas', 'Universidades, centros y desarrolladores'],
    take: ['Acceso libre a las dos herramientas', 'Demostración en directo de cada piloto', 'Presentación de la guía 1: IA ética y evaluación de riesgos'],
    prog: [['10:00', 'Bienvenida'], ['10:15', 'Piloto 01: evaluación ética para el AI Act'], ['11:00', 'Piloto 02: identidad descentralizada DID/VC'], ['11:45', 'Las organizaciones piloto cuentan su experiencia'], ['12:30', 'Presentación de la guía 1 y networking']] },
  /* ── 2028 ── */
  { k: 'seminario', t: ['web3'], when: 'Junio 2028', where: 'Híbrido · Madrid y en línea', look: 'chain', fmt: 'Seminario de 3,5 h · híbrido',
    title: 'Web3, identidad y gobernanza', desc: 'DAOs, identidad descentralizada DID/VC, RGPD en blockchain y MiCA.',
    intro: 'DAOs, identidad descentralizada y criptoactivos: qué cambia con MiCA y eIDAS 2.0 y cómo encaja el RGPD en una cadena de bloques que no olvida. Con demostración del piloto de identidad DID/VC.',
    who: ['Startups blockchain y fintech', 'Entidades que emiten títulos o certificados', 'Asesores legales y de cumplimiento'],
    take: ['Guía de encaje del RGPD en proyectos blockchain', 'Claves de MiCA para emisores y proveedores', 'Demo del piloto de identidad descentralizada'],
    prog: [['10:00', 'Web3 hoy: tokens, contratos inteligentes y DAOs'], ['10:45', 'Identidad DID/VC y la cartera europea eIDAS 2.0'], ['11:45', 'RGPD en blockchain: datos en cadena y derecho al olvido'], ['12:30', 'MiCA y DeFi: obligaciones y oportunidades'], ['13:15', 'Demo del piloto y certificado']] },

  { k: 'seminario', t: ['web3', 'ia', 'q'], when: 'Septiembre 2028', where: 'Híbrido · Madrid y en línea', look: 'bridge', fmt: 'Seminario de 3,5 h · híbrido',
    title: 'Convergencia industria-academia', desc: 'Casos reales, modelos de colaboración y Horizonte Europa.',
    intro: 'Del laboratorio al mercado: casos reales de colaboración entre universidades, centros y empresas en tecnologías WAIQ, cómo acordar la titularidad de los resultados y cómo financiarlos con Horizonte Europa.',
    who: ['Investigadores y OTRI', 'Empresas que buscan socios de I+D', 'Gestores de proyectos europeos'],
    take: ['Modelos de acuerdo de colaboración y titularidad', 'Claves para una propuesta de Horizonte Europa', 'Contactos con grupos de investigación de Madrid'],
    prog: [['10:00', 'Casos reales de transferencia en Madrid'], ['10:45', 'Titularidad de resultados y acuerdos de consorcio'], ['11:45', 'Horizonte Europa: convocatorias para Web3, IA y cuántica'], ['12:30', 'Mesa: universidad y empresa, cara a cara'], ['13:15', 'Networking y certificado']] },

  { k: 'seminario', t: ['ia'], when: 'Noviembre 2028', where: 'Híbrido · Madrid y en línea', look: 'prism', fmt: 'Seminario de 3,5 h · híbrido',
    title: 'Ética por diseño e IA responsable', desc: 'Auditorías, sesgo y certificación conforme al AI Act.',
    intro: 'La ética no se añade al final. Auditorías de sesgo, explicabilidad y supervisión humana desde el diseño, y el camino hacia la certificación ISO/IEC 42001 y la conformidad con el AI Act.',
    who: ['Equipos de producto y datos', 'Responsables de calidad y certificación', 'Pymes que compran soluciones de IA'],
    take: ['Protocolo de auditoría de sesgo', 'Lista de comprobación de explicabilidad', 'Itinerario hacia ISO/IEC 42001 y el AI Act'],
    prog: [['10:00', 'IA confiable en la práctica'], ['10:45', 'Detectar y medir sesgos: herramientas y métricas'], ['11:45', 'Explicabilidad y supervisión humana'], ['12:30', 'Certificación: ISO/IEC 42001 y AI Act'], ['13:15', 'Taller con la herramienta de evaluación ética (piloto 01)']] },

  { k: 'seminario', summer: true, t: ['web3', 'ia', 'q'], when: 'Junio 2028', where: 'RCC at Harvard University · Cambridge (EE. UU.)', look: 'crimson', fmt: '3 días · 21 horas · presencial',
    title: 'Curso de verano en Harvard 2028: Web3, AI and Quantum Computing', desc: 'Tres días en el Real Colegio Complutense de Harvard sobre los retos técnicos, legales y éticos de la Web3, la IA y la computación cuántica, con el método del caso.',
    intro: 'Challenges and opportunities for innovators, legal professionals and other curious minds. Tres días en el Real Colegio Complutense at Harvard University para entender la Web3, la IA y la computación cuántica desde sus dimensiones técnica, legal y ética, con profesores expertos y el método del caso.',
    who: ['Innovadores y emprendedores tecnológicos', 'Abogados y profesionales del derecho', 'Responsables de políticas públicas y mentes curiosas'],
    take: ['Diploma (asistencia al 80 % y participación activa)', 'Documentación y materiales del curso', 'Red de contactos en Harvard y Madrid'],
    prog: [['Día 1', 'Computación cuántica'], ['Día 2', 'Web3 e IA: ética'], ['Día 3', 'Ecosistemas de innovación']],
    price: 'Gratuito para los participantes del programa (no incluye viajes, alojamiento ni comidas)' },

  { k: 'sector', sector: 'Regulación', t: ['ia', 'web3', 'q'], when: 'Marzo 2028', where: 'Madrid', look: 'seal', fmt: 'Encuentro presencial · 4 h',
    title: 'Encuentro sectorial: regulación', desc: 'AI Act, MiCA, eIDAS 2.0 y protección de datos: calendario de obligaciones y cómo cumplir.',
    intro: 'El calendario regulatorio europeo se acelera. Reguladores, abogados y empresas repasan las obligaciones del AI Act, MiCA, eIDAS 2.0 y el RGPD, y cómo convertir el cumplimiento en una ventaja.',
    who: ['Direcciones legales y de cumplimiento', 'Startups que preparan su primera auditoría', 'Despachos y consultoras'],
    take: ['Calendario de obligaciones 2025–2027', 'Lista de comprobación por reglamento', 'Contacto con referentes regulatorios'],
    prog: [['09:30', 'Acreditación y café'], ['10:00', 'Ponencia: el mapa regulatorio europeo'], ['10:45', 'AI Act: lo que ya es obligatorio'], ['11:30', 'MiCA, eIDAS 2.0 y RGPD en Web3'], ['12:30', 'Mesa con reguladores y networking']] },

  { k: 'sector', sector: 'Financiación', t: ['ia', 'web3', 'q'], when: 'Mayo 2028', where: 'Madrid', look: 'blocks', fmt: 'Encuentro presencial · 4 h',
    title: 'Encuentro sectorial: financiación', desc: 'Inversores, ayudas públicas y fondos europeos. Con presentación de proyectos a inversores.',
    intro: 'Cómo financiar un proyecto deep tech: capital riesgo, ayudas públicas, fondos europeos y el valor de la propiedad industrial ante un inversor. Incluye una sesión de presentación de proyectos ante inversores y aceleradoras.',
    who: ['Startups y pymes que buscan financiación', 'Inversores, business angels y aceleradoras', 'Grupos de investigación con resultados transferibles'],
    take: ['Mapa de ayudas y fondos para tecnologías WAIQ', 'Qué mira un inversor en tu cartera de PI', 'Reuniones con inversores tras los pitches'],
    prog: [['09:30', 'Acreditación y café'], ['10:00', 'Ponencia: financiar la innovación deep tech'], ['10:45', 'Ayudas públicas y fondos europeos'], ['11:30', 'Pitches: proyectos ante inversores'], ['12:45', 'Reuniones uno a uno con inversores']] },

  { k: 'sector', sector: 'Comercialización', t: ['ia', 'web3', 'q'], when: 'Octubre 2028', where: 'Madrid', look: 'market', fmt: 'Encuentro presencial · 4 h',
    title: 'Encuentro sectorial: comercialización', desc: 'Llevar la tecnología al mercado: licencias, modelos de negocio y valor de la PI.',
    intro: 'Tener la tecnología no basta: hay que venderla. Modelos de negocio, licencias, precios y la propiedad industrial como argumento comercial, contados por empresas que ya han llegado al mercado.',
    who: ['Startups en fase de ventas', 'Pymes que licencian o compran tecnología', 'Equipos de desarrollo de negocio'],
    take: ['Modelos de licencia y de precio', 'Cómo usar tu PI en la negociación', 'Contactos con clientes y socios comerciales'],
    prog: [['09:30', 'Acreditación y café'], ['10:00', 'Ponencia: de la tecnología al producto'], ['10:45', 'Licencias: modelos y errores frecuentes'], ['11:45', 'Casos: tres empresas que llegaron al mercado'], ['12:45', 'Networking comprador–proveedor']] },

  { k: 'sector', sector: 'Transferencia', t: ['ia', 'web3', 'q'], when: 'Noviembre 2028', where: 'Madrid', look: 'transfer', fmt: 'Encuentro presencial · 4 h',
    title: 'Encuentro sectorial: transferencia de tecnología', desc: 'Universidades, CSIC y empresas: cómo pasar los resultados de investigación a la industria.',
    intro: 'Madrid tiene una de las mayores concentraciones de investigación de Europa. Universidades, CSIC y empresas comparten cómo convertir resultados en patentes, licencias y spin-offs, y cómo acordar la titularidad.',
    who: ['Investigadores y oficinas de transferencia (OTRI)', 'Empresas que buscan tecnología', 'Emprendedores académicos y spin-offs'],
    take: ['Modelos de acuerdo y titularidad', 'Rutas de licencia y creación de spin-offs', 'Catálogo de tecnologías disponibles'],
    prog: [['09:30', 'Acreditación y café'], ['10:00', 'Ponencia: transferencia en Madrid, cifras y retos'], ['10:45', 'Del resultado a la patente'], ['11:45', 'Mesa: UCM, UAM, UC3M, UPM y CSIC con empresas'], ['12:45', 'Escaparate de tecnologías y networking']] },

  { k: 'jornada', intl: true, t: ['web3', 'ia', 'q'], when: 'Septiembre 2028', where: 'Madrid · híbrido', look: 'globe', fmt: 'Encuentro anual · 1 día',
    title: 'Encuentro Internacional WAIQ-Madrid 2028', desc: 'El encuentro anual de la red: Madrid con los hubs europeos y globales en IA, Web3 y cuántica.',
    intro: 'El gran encuentro anual de la red WAIQ. Ponentes internacionales de referencia, hubs europeos y globales de IA, Web3 y cuántica, y el ecosistema madrileño en un mismo espacio para crear alianzas y proyectos.',
    who: ['Todo el ecosistema WAIQ de Madrid', 'Hubs, universidades y empresas internacionales', 'Inversores y responsables públicos'],
    take: ['Tendencias globales de las tres tecnologías', 'Alianzas con hubs europeos e internacionales', 'Visibilidad para tu proyecto ante la red'],
    prog: [['09:30', 'Bienvenida institucional'], ['10:00', 'Conferencia inaugural internacional'], ['11:00', 'Paneles: IA, Web3 y cuántica en el mundo'], ['13:00', 'Almuerzo de networking'], ['15:00', 'Madrid ante la red global: proyectos y alianzas'], ['17:00', 'Clausura']] },


  { k: 'jornada', closing: true, t: ['web3', 'ia', 'q'], when: 'Diciembre 2028', where: 'Fundación PONS · Madrid y en línea', look: 'launch', fmt: 'Jornada de clausura · 3 h',
    title: 'Jornada de clausura: resultados de Madrid Territorio WAIQ 2027–2028', desc: 'Balance del programa: asesoramiento, formación, pilotos, guías y red de enlace, y próximos pasos.',
    intro: 'Cerramos dos años de Madrid Territorio WAIQ: presentamos los resultados del nodo de enlace, las empresas asesoradas, los pilotos en uso, las tres guías publicadas y la red de entidades, y compartimos los próximos pasos del ecosistema.',
    who: ['Empresas, startups y pymes participantes', 'Universidades, centros e instituciones de la red', 'Administraciones, inversores y asociaciones'],
    take: ['Balance de resultados 2027–2028', 'Las tres guías LAB PONS y los dos pilotos, de acceso libre', 'Próximos pasos de la red de enlace'],
    prog: [['10:00', 'Bienvenida institucional'], ['10:20', 'Resultados de Madrid Territorio WAIQ 2027–2028'], ['11:00', 'Casos de éxito de empresas asesoradas'], ['11:45', 'Mesa: el futuro del ecosistema WAIQ en Madrid'], ['12:30', 'Clausura y networking']] }
];

/* Invitation looks: palette, layout and artwork. Every activity has its own. */
window.WAIQ_LOOKS = (() => {
  const g = (s) => `<svg viewBox="0 0 200 200" aria-hidden="true">${s}</svg>`;
  const dots = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  return {
    launch: { layout: 'poster', dark: true, art: g(`<g fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="100" cy="100" rx="88" ry="30"/><ellipse cx="100" cy="100" rx="88" ry="30" transform="rotate(60 100 100)"/><ellipse cx="100" cy="100" rx="88" ry="30" transform="rotate(-60 100 100)"/></g><circle cx="100" cy="100" r="12" fill="currentColor"/>`) },
    neural: { layout: 'ticket', dark: true, art: g(`<g stroke="currentColor" stroke-width="1.4" opacity=".7">${dots(4, i => dots(3, j => `<line x1="${30 + i * 0}" y1="${40 + i * 40}" x2="100" y2="${60 + j * 40}"/><line x1="100" y1="${60 + j * 40}" x2="170" y2="${50 + i * 33}"/>`))}</g>${dots(4, i => `<circle cx="30" cy="${40 + i * 40}" r="7" fill="currentColor"/>`)}${dots(3, i => `<circle cx="100" cy="${60 + i * 40}" r="9" fill="currentColor"/>`)}${dots(4, i => `<circle cx="170" cy="${50 + i * 33}" r="7" fill="currentColor"/>`)}`) },
    blocks: { layout: 'poster', dark: true, art: g(`<g fill="none" stroke="currentColor" stroke-width="2.4">${dots(4, i => `<rect x="${12 + i * 46}" y="${120 - i * 28}" width="36" height="36" rx="6"/>`)}<path d="M48 138h10M94 110h10M140 82h10" stroke-dasharray="3 4"/></g>${dots(4, i => `<circle cx="${30 + i * 46}" cy="${138 - i * 28}" r="5" fill="currentColor"/>`)}`) },
    qubit: { layout: 'split', dark: true, art: g(`<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="100" cy="100" r="78"/><ellipse cx="100" cy="100" rx="78" ry="22" stroke-dasharray="4 5"/><path d="M100 22v156"/><path d="M100 100l48-56" stroke-width="3.5"/></g><circle cx="148" cy="44" r="9" fill="currentColor"/><text x="104" y="16" font-size="14" fill="currentColor">|0⟩</text><text x="104" y="196" font-size="14" fill="currentColor">|1⟩</text>`) },
    balance: { layout: 'letter', dark: false, art: g(`<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M100 30v140M60 170h80M40 60h120"/><path d="M40 60l-22 52h44zM160 60l-22 52h44z"/></g><path d="M18 112a22 10 0 0 0 44 0zM138 112a22 10 0 0 0 44 0z" fill="currentColor" opacity=".35"/><circle cx="100" cy="30" r="8" fill="currentColor"/>`) },
    seal: { layout: 'ticket', dark: false, art: g(`<g fill="none" stroke="currentColor"><circle cx="100" cy="100" r="78" stroke-width="3"/><circle cx="100" cy="100" r="64" stroke-width="1.2" stroke-dasharray="2 4"/><path d="M62 92h76M62 108h76M70 124h60" stroke-width="3" stroke-linecap="round"/></g><path d="M80 60l20-14 20 14" fill="none" stroke="currentColor" stroke-width="3"/><text x="100" y="160" text-anchor="middle" font-size="12" letter-spacing="3" fill="currentColor">UE · 2027</text>`) },
    growth: { layout: 'ticket', dark: true, art: g(`${dots(5, i => `<rect x="${22 + i * 34}" y="${150 - (i + 1) * 24}" width="22" height="${(i + 1) * 24}" rx="4" fill="currentColor" opacity="${0.35 + i * 0.13}"/>`)}<path d="M20 120L56 96 90 104 124 66 178 30" fill="none" stroke="currentColor" stroke-width="3"/><path d="M160 28h20v20" fill="none" stroke="currentColor" stroke-width="3"/>`) },
    globe: { layout: 'poster', dark: true, art: g(`<g fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="100" cy="100" r="80"/><ellipse cx="100" cy="100" rx="36" ry="80"/><ellipse cx="100" cy="100" rx="66" ry="80"/><path d="M20 100h160M30 60h140M30 140h140"/></g><circle cx="88" cy="86" r="7" fill="currentColor"/><path d="M88 86Q130 40 160 70M88 86Q60 130 40 120M88 86Q140 130 150 150" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 4"/>`) },
    market: { layout: 'split', dark: false, art: g(`<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M30 70h140l-14 90H44z"/><path d="M70 70V52a30 30 0 0 1 60 0v18"/></g><path d="M74 118l18 18 36-40" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`) },
    transfer: { layout: 'split', dark: true, art: g(`<g fill="none" stroke="currentColor" stroke-width="2.4"><rect x="16" y="60" width="56" height="80" rx="8"/><path d="M28 60V44h32v16"/><rect x="128" y="50" width="56" height="90" rx="8"/><path d="M140 72h32M140 92h32M140 112h32"/><path d="M78 88h42M110 78l10 10-10 10M120 120H78M88 110l-10 10 10 10"/></g>`) },
    circuit: { layout: 'split', dark: true, art: g(`<g fill="none" stroke="currentColor" stroke-width="2"><rect x="62" y="62" width="76" height="76" rx="10"/><rect x="82" y="82" width="36" height="36" rx="4"/>${dots(4, i => `<path d="M${74 + i * 17} 62V${30 - (i % 2) * 10}M${74 + i * 17} 138V${170 + (i % 2) * 10}M62 ${74 + i * 17}H${30 - (i % 2) * 10}M138 ${74 + i * 17}H${170 + (i % 2) * 10}"/>`)}</g>${dots(4, i => `<circle cx="${74 + i * 17}" cy="${30 - (i % 2) * 10}" r="4" fill="currentColor"/><circle cx="${170 + (i % 2) * 10}" cy="${74 + i * 17}" r="4" fill="currentColor"/>`)}`) },
    orbits: { layout: 'poster', dark: true, art: g(`<g fill="none" stroke-width="2.4"><ellipse cx="100" cy="100" rx="86" ry="28" stroke="#4CC3E6"/><ellipse cx="100" cy="100" rx="86" ry="28" stroke="#A190FF" transform="rotate(60 100 100)"/><ellipse cx="100" cy="100" rx="86" ry="28" stroke="#FF6275" transform="rotate(-60 100 100)"/></g><circle cx="100" cy="100" r="10" fill="#fff"/>`) },
    crimson: { layout: 'letter', dark: false, art: g(`<g fill="none" stroke="currentColor" stroke-width="2"><path d="M100 18l70 30H30z"/><path d="M40 56v84M70 56v84M100 56v84M130 56v84M160 56v84"/><path d="M24 148h152M18 162h164"/></g>`) },
    chain: { layout: 'letter', dark: false, art: g(`<g fill="none" stroke="currentColor" stroke-width="2.4">${dots(3, i => `<path d="M${22 + i * 56} ${120 - i * 26}h40v40h-40zM${34 + i * 56} ${108 - i * 26}h40v40h-40zM${22 + i * 56} ${120 - i * 26}l12-12M${62 + i * 56} ${120 - i * 26}l12-12M${62 + i * 56} ${160 - i * 26}l12-12"/>`)}</g>`) },
    wave: { layout: 'split', dark: true, art: g(`<g fill="none" stroke="currentColor" stroke-width="2">${dots(6, i => `<path d="M0 ${60 + i * 16}C40 ${30 + i * 16} 60 ${90 + i * 16} 100 ${60 + i * 16}S160 ${30 + i * 16} 200 ${60 + i * 16}" opacity="${1 - i * 0.13}"/>`)}</g>`) },
    bridge: { layout: 'letter', dark: false, art: g(`<g fill="none" stroke="currentColor" stroke-width="2.6"><path d="M10 130Q100 40 190 130"/><path d="M10 130h180M50 130V92M100 130V70M150 130V92"/><path d="M30 160h140" stroke-dasharray="4 6"/></g><circle cx="10" cy="130" r="6" fill="currentColor"/><circle cx="190" cy="130" r="6" fill="currentColor"/>`) },
    prism: { layout: 'poster', dark: false, art: g(`<path d="M100 30L170 150H30z" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M0 104L82 96" stroke="currentColor" stroke-width="3"/><path d="M122 98L200 70" stroke="#FF6275" stroke-width="3"/><path d="M122 100L200 96" stroke="#A190FF" stroke-width="3"/><path d="M122 102L200 122" stroke="#4CC3E6" stroke-width="3"/>`) }
  };
})();
