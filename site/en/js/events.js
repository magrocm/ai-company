/* MADRID TERRITORIO WAIQ · programme of activities and their invitations.
   Each activity has its own invitation: content (intro, audience, takeaways, agenda) and its own look.
   Loaded before site.js, which renders the lists and opens the invitations. */
window.WAIQ_EVENTS = [
  /* ── Jornadas 2027: presentation, international meeting and pilots ── */
  { k: 'jornada', t: ['web3', 'ia', 'q'], when: 'January 2027', where: 'Fundación PONS · Madrid and online', look: 'launch', fmt: 'Launch event · 2 h',
    title: 'Official launch of Madrid Territorio WAIQ', desc: 'Launch of the liaison hub: services, 2027 calendar, pilots and partner network.',
    intro: 'Madrid Territorio WAIQ is launched: the liaison hub that connects startups, SMEs, universities and institutions to protect and profit from innovation in Web3, AI and quantum. We explain what we offer and how to take part from day one.',
    who: ['Technology companies, startups and SMEs', 'Universities, research centres and CSIC', 'Public bodies, associations and investors'],
    take: ['The free advice services and how to request them', 'The 2027 training and networking calendar', 'Direct contact with the liaison network'],
    prog: [['18:00', 'Institutional welcome'], ['18:20', 'Territorio WAIQ: goals, services and calendar'], ['18:50', 'Panel: Madrid, a powerhouse in WAIQ technologies'], ['19:30', 'Networking reception']] },

  { k: 'jornada', intl: true, t: ['web3', 'ia', 'q'], when: 'September 2027', where: 'Madrid · hybrid', look: 'globe', fmt: 'Annual meeting · 1 day',
    title: 'WAIQ-Madrid International Meeting', desc: 'The network\'s annual meeting: Madrid with European and global hubs in AI, Web3 and quantum.',
    intro: 'The big annual meeting of the WAIQ network. Leading international speakers, European and global AI, Web3 and quantum hubs, and the Madrid ecosystem in one place to build alliances and projects.',
    who: ['The whole Madrid WAIQ ecosystem', 'International hubs, universities and companies', 'Investors and public officials'],
    take: ['Global trends in the three technologies', 'Alliances with European and international hubs', 'Visibility for your project across the network'],
    prog: [['09:30', 'Institutional welcome'], ['10:00', 'International opening keynote'], ['11:00', 'Panels: AI, Web3 and quantum around the world'], ['13:00', 'Networking lunch'], ['15:00', 'Madrid and the global network: projects and alliances'], ['17:00', 'Closing']] },


  /* ── Encuentros sectoriales 2027 ── */
  { k: 'sector', sector: 'Technology and startups', t: ['web3', 'ia', 'q'], when: 'April 2027', where: 'Madrid', look: 'growth', fmt: 'In-person meeting · 4 h',
    title: 'Sector meeting: technology sector and startups', desc: 'Innovators, corporates, investors and the intellectual property ecosystem.',
    intro: 'Startups, technology companies, corporates and investors face to face: how to protect innovation from day one, what an investor values in your industrial property portfolio and how to work with large companies without losing control of your technology.',
    who: ['AI, Web3 and quantum startups and scaleups', 'Corporates with open innovation programmes', 'Investors, accelerators and incubators'],
    take: ['IP strategy for startups: what to protect first', 'Keys to negotiating with corporates: NDAs, proofs of concept and licences', 'Project pitches to investors'],
    prog: [['09:30', 'Registration and coffee'], ['10:00', 'Talk: IP as a growth lever for a startup'], ['10:45', 'Panel: corporates and open innovation'], ['11:45', 'Project pitches to investors'], ['12:45', 'Networking']] },

  { k: 'sector', sector: 'Industry and manufacturing', t: ['q', 'ia'], when: 'June 2027', where: 'Madrid', look: 'transfer', fmt: 'In-person meeting · 4 h',
    title: 'Sector meeting: industrial and manufacturing sector', desc: 'Innovation, patents and quantum in Madrid\'s industry.',
    intro: 'Madrid\'s industry facing AI and quantum: process optimisation, predictive maintenance, precision sensors and post-quantum cybersecurity, and how to protect what is developed on the shop floor with patents and industrial secrets.',
    who: ['Industrial and manufacturing companies', 'Engineering firms and automation suppliers', 'Technology centres and industrial clusters'],
    take: ['AI and quantum cases applied to industry', 'Patent or industrial secret: how to decide', 'Contacts with technology centres and suppliers'],
    prog: [['09:30', 'Registration and coffee'], ['10:00', 'Talk: industry meets AI and quantum'], ['10:45', 'Shop-floor cases: optimisation and predictive maintenance'], ['11:45', 'Panel: patents, industrial secrets and technology watch'], ['12:45', 'Networking with technology centres and clusters']] },

  { k: 'sector', sector: 'Services and consulting', t: ['web3', 'ia'], when: 'July 2027', where: 'Madrid', look: 'market', fmt: 'In-person meeting · 4 h',
    title: 'Sector meeting: services and consulting', desc: 'IP as a business asset for law firms, consultancies and professional services.',
    intro: 'Law firms, consultancies and professional services companies facing generative AI and Web3: new services for their clients, confidentiality risks and who owns what AI tools generate.',
    who: ['Law firms and advisory firms', 'Consultancies and professional services companies', 'Innovation and knowledge management officers'],
    take: ['Safe use of generative AI with client information', 'IP as a service and as a business asset', 'New advisory opportunities in Web3 and AI'],
    prog: [['09:30', 'Registration and coffee'], ['10:00', 'Talk: professional services in the age of AI'], ['10:45', 'Confidentiality, data and ownership of AI outputs'], ['11:45', 'Panel: new services in Web3 and AI'], ['12:45', 'Networking']] },

  { k: 'sector', sector: 'Health and biotechnology', t: ['ia', 'q'], when: 'September 2027', where: 'Madrid', look: 'balance', fmt: 'In-person meeting · 4 h',
    title: 'Sector meeting: health and biotechnology', desc: 'Protection of biotech developments and health technologies.',
    intro: 'AI for diagnosis, quantum simulation of molecules and health data: how to protect biotech and medical developments, and what the AI Act and medical device rules require.',
    who: ['Biotech and health technology companies', 'Hospitals and health research institutes', 'Digital health startups'],
    take: ['Patent strategy in biotech and health', 'High-risk AI in healthcare: AI Act obligations', 'Contacts with hospitals, researchers and investors in the sector'],
    prog: [['09:30', 'Registration and coffee'], ['10:00', 'Talk: AI and quantum in health and biotech'], ['10:45', 'Patenting in biotech: deadlines, data and trials'], ['11:45', 'Panel: health AI, the AI Act and medical devices'], ['12:45', 'Networking']] },

  /* ── Formación: seminars and the summer course in Harvard ── */
  { k: 'seminario', t: ['ia'], when: 'Jan–Feb 2027', where: 'Hybrid · Madrid and online', look: 'circuit', fmt: '2 sessions of 3 h · hybrid',
    title: 'Artificial intelligence: governance, risks and IP', desc: 'The AI Act in detail, responsibilities and intellectual property in generative AI.',
    intro: 'What the European AI Regulation (AI Act) requires of your company, how to organise AI governance and who owns what a generative AI creates. Two practical sessions with experts in regulation and industrial property.',
    who: ['SMEs and startups that develop or use AI', 'Legal, compliance and data officers', 'Researchers transferring models to industry'],
    take: ['Map of AI Act obligations by risk level', 'Template internal policy on AI use', 'Criteria to protect models, data and outputs'],
    prog: [['Session 1', 'The AI Act in detail: risk levels, deadlines and penalties'], ['Session 1', 'AI governance: roles, inventory and documentation'], ['Session 2', 'Responsibility and transparency of AI systems'], ['Session 2', 'IP in generative AI: training data, authorship and patents'], ['Wrap-up', 'Case study and certificate of attendance']] },

  { k: 'seminario', t: ['web3', 'ia', 'q'], when: 'March 2027', where: 'Hybrid · Madrid and online', look: 'orbits', fmt: '3 h seminar · hybrid',
    title: 'Madrid Territorio WAIQ: the coming convergence', desc: 'Technological, legal, ethical and IP view of the three technologies.',
    intro: 'The session that opens the training cycle: how Web3, AI and quantum intersect and what that convergence means for your company\'s intellectual property, ethics and regulation.',
    who: ['Technology executives and entrepreneurs', 'Legal and IP professionals', 'Researchers and technology centres'],
    take: ['Overview of the three technologies', 'Regulatory map: AI Act, MiCA and eIDAS 2.0', 'First steps to identify your assets'],
    prog: [['10:00', 'Bienvenida: Madrid, territorio WAIQ'], ['10:20', 'Technology view: what changes with each technology'], ['11:10', 'Legal and ethical view of the convergence'], ['12:00', 'Intellectual property: what can be protected and how'], ['12:45', 'Debate and certificate of attendance']] },

  { k: 'seminario', summer: true, t: ['web3', 'ia', 'q'], when: 'June 2027', where: 'RCC at Harvard University · Cambridge (USA)', look: 'crimson', fmt: '3 days · 21 hours · in person',
    title: 'Summer course at Harvard: Web3, AI and Quantum Computing', desc: 'Three days at the Real Colegio Complutense at Harvard on the technical, legal and ethical challenges of Web3, AI and quantum computing, using the case method.',
    intro: 'Challenges and opportunities for innovators, legal professionals and other curious minds. Three days at the Real Colegio Complutense at Harvard University to understand Web3, AI and quantum computing from their technical, legal and ethical dimensions, with expert faculty and the case method.',
    who: ['Technology innovators and entrepreneurs', 'Lawyers and legal professionals', 'Policy makers and curious minds'],
    take: ['Diploma (80% attendance and active participation)', 'Course documentation and materials', 'Network of contacts at Harvard and in Madrid'],
    prog: [['Day 1', 'Quantum computing'], ['Day 2', 'Web3 and AI: ethics'], ['Day 3', 'Innovation ecosystems']],
    price: 'Travel, accommodation and meals not included' },

  { k: 'seminario', t: ['q'], when: 'July 2027', where: 'Hybrid · Madrid and online', look: 'wave', fmt: '3.5 h seminar-workshop · hybrid',
    title: 'How to identify and protect WAIQ assets?', desc: 'Quantum patents, trade secrets and licences.',
    intro: 'How to identify what is valuable in a quantum project (algorithms, hardware, software and data) and choose between patent, trade secret or licence. It ends with a workshop on your own project.',
    who: ['Quantum companies and research groups', 'Technology transfer offices', 'Technology investors'],
    take: ['Method to inventory intangible assets', 'Criteria: patent or trade secret', 'Template licence clauses'],
    prog: [['10:00', 'Quantum patent landscape in Europe'], ['10:45', 'Can a quantum algorithm be patented?'], ['11:45', 'Trade secrets in quantum software'], ['12:30', 'Licences and university–industry collaboration'], ['13:15', 'Workshop: asset inventory of your project']] },

  { k: 'jornada', pilots: true, t: ['web3', 'ia'], when: 'November 2027', where: 'Madrid', look: 'neural', fmt: 'Presentation event · 3 h',
    title: 'Presentation of the WAIQ pilots', desc: 'Ethics assessment for the AI Act and decentralised identity DID/VC, presented to companies.',
    intro: 'We present the results of the programme\'s two pilots: the ethics assessment tool for the AI Act and the W3C DID + Verifiable Credentials decentralised identity system, with live demos and the organisations that validated them.',
    who: ['Companies that use AI or issue certificates', 'Public bodies', 'Universities, centres and developers'],
    take: ['Free access to both tools', 'Live demo of each pilot', 'Presentation of guide 1: ethical AI and risk assessment'],
    prog: [['10:00', 'Welcome'], ['10:15', 'Pilot 01: ethics assessment for the AI Act'], ['11:00', 'Pilot 02: decentralised identity DID/VC'], ['11:45', 'The pilot organisations share their experience'], ['12:30', 'Presentation of guide 1 and networking']] },
  /* ── 2028 ── */
  { k: 'seminario', t: ['web3'], when: 'June 2028', where: 'Hybrid · Madrid and online', look: 'chain', fmt: '3.5 h seminar · hybrid',
    title: 'Web3, identity and governance', desc: 'DAOs, decentralised identity DID/VC, GDPR on blockchain and MiCA.',
    intro: 'DAOs, decentralised identity and crypto-assets: what changes with MiCA and eIDAS 2.0 and how the GDPR fits into a blockchain that never forgets. With a demo of the DID/VC identity pilot.',
    who: ['Blockchain and fintech startups', 'Organisations that issue degrees or certificates', 'Legal and compliance advisers'],
    take: ['Guide to fitting the GDPR into blockchain projects', 'MiCA essentials for issuers and providers', 'Demo of the decentralised identity pilot'],
    prog: [['10:00', 'Web3 today: tokens, smart contracts and DAOs'], ['10:45', 'DID/VC identity and the European eIDAS 2.0 wallet'], ['11:45', 'GDPR on blockchain: on-chain data and the right to be forgotten'], ['12:30', 'MiCA and DeFi: obligations and opportunities'], ['13:15', 'Pilot demo and certificate']] },

  { k: 'seminario', t: ['web3', 'ia', 'q'], when: 'September 2028', where: 'Hybrid · Madrid and online', look: 'bridge', fmt: '3.5 h seminar · hybrid',
    title: 'Industry–academia convergence', desc: 'Real cases, collaboration models and Horizon Europe.',
    intro: 'From the lab to the market: real cases of collaboration between universities, centres and companies in WAIQ technologies, how to agree on ownership of results and how to fund them with Horizon Europe.',
    who: ['Researchers and technology transfer offices', 'Companies looking for R&amp;D partners', 'European project managers'],
    take: ['Template collaboration and ownership agreements', 'Keys to a Horizon Europe proposal', 'Contacts with Madrid research groups'],
    prog: [['10:00', 'Real transfer cases in Madrid'], ['10:45', 'Ownership of results and consortium agreements'], ['11:45', 'Horizon Europe: calls for Web3, AI and quantum'], ['12:30', 'Panel: university and industry, face to face'], ['13:15', 'Networking and certificate']] },

  { k: 'seminario', t: ['ia'], when: 'November 2028', where: 'Hybrid · Madrid and online', look: 'prism', fmt: '3.5 h seminar · hybrid',
    title: 'Ethics by design and responsible AI', desc: 'Audits, bias and certification under the AI Act.',
    intro: 'Ethics is not added at the end. Bias audits, explainability and human oversight by design, and the path to ISO/IEC 42001 certification and AI Act compliance.',
    who: ['Product and data teams', 'Quality and certification managers', 'SMEs that buy AI solutions'],
    take: ['Bias audit protocol', 'Explainability checklist', 'Path to ISO/IEC 42001 and the AI Act'],
    prog: [['10:00', 'Trustworthy AI in practice'], ['10:45', 'Detecting and measuring bias: tools and metrics'], ['11:45', 'Explainability and human oversight'], ['12:30', 'Certification: ISO/IEC 42001 and AI Act'], ['13:15', 'Workshop with the ethics assessment tool (pilot 01)']] },

  { k: 'seminario', summer: true, t: ['web3', 'ia', 'q'], when: 'June 2028', where: 'RCC at Harvard University · Cambridge (USA)', look: 'crimson', fmt: '3 days · 21 hours · in person',
    title: 'Summer course at Harvard 2028: Web3, AI and Quantum Computing', desc: 'Three days at the Real Colegio Complutense at Harvard on the technical, legal and ethical challenges of Web3, AI and quantum computing, using the case method.',
    intro: 'Challenges and opportunities for innovators, legal professionals and other curious minds. Three days at the Real Colegio Complutense at Harvard University to understand Web3, AI and quantum computing from their technical, legal and ethical dimensions, with expert faculty and the case method.',
    who: ['Technology innovators and entrepreneurs', 'Lawyers and legal professionals', 'Policy makers and curious minds'],
    take: ['Diploma (80% attendance and active participation)', 'Course documentation and materials', 'Network of contacts at Harvard and in Madrid'],
    prog: [['Day 1', 'Quantum computing'], ['Day 2', 'Web3 and AI: ethics'], ['Day 3', 'Innovation ecosystems']],
    price: 'Travel, accommodation and meals not included' },

  { k: 'sector', sector: 'Regulation', t: ['ia', 'web3', 'q'], when: 'March 2028', where: 'Madrid', look: 'seal', fmt: 'In-person meeting · 4 h',
    title: 'Sector meeting: regulation', desc: 'AI Act, MiCA, eIDAS 2.0 and data protection: calendar of obligations and how to comply.',
    intro: 'The European regulatory calendar is speeding up. Regulators, lawyers and companies review the obligations of the AI Act, MiCA, eIDAS 2.0 and the GDPR, and how to turn compliance into an advantage.',
    who: ['Legal and compliance departments', 'Startups preparing their first audit', 'Law firms and consultancies'],
    take: ['Calendar of obligations 2025–2027', 'Checklist per regulation', 'Contact with regulatory references'],
    prog: [['09:30', 'Registration and coffee'], ['10:00', 'Talk: the European regulatory map'], ['10:45', 'AI Act: what is already mandatory'], ['11:30', 'MiCA, eIDAS 2.0 and GDPR in Web3'], ['12:30', 'Panel with regulators and networking']] },

  { k: 'sector', sector: 'Funding', t: ['ia', 'web3', 'q'], when: 'May 2028', where: 'Madrid', look: 'blocks', fmt: 'In-person meeting · 4 h',
    title: 'Sector meeting: funding', desc: 'Investors, public grants and European funds. With project pitches to investors.',
    intro: 'How to fund a deep tech project: venture capital, public grants, European funds and the value of industrial property for an investor. Includes a session of project pitches to investors and accelerators.',
    who: ['Startups and SMEs seeking funding', 'Investors, business angels and accelerators', 'Research groups with transferable results'],
    take: ['Map of grants and funds for WAIQ technologies', 'What an investor looks at in your IP portfolio', 'Meetings with investors after the pitches'],
    prog: [['09:30', 'Registration and coffee'], ['10:00', 'Talk: funding deep tech innovation'], ['10:45', 'Public grants and European funds'], ['11:30', 'Pitches: projects in front of investors'], ['12:45', 'One-to-one meetings with investors']] },

  { k: 'sector', sector: 'Commercialisation', t: ['ia', 'web3', 'q'], when: 'October 2028', where: 'Madrid', look: 'market', fmt: 'In-person meeting · 4 h',
    title: 'Sector meeting: commercialisation', desc: 'Taking technology to market: licences, business models and the value of IP.',
    intro: 'Having the technology is not enough: you have to sell it. Business models, licences, pricing and industrial property as a sales argument, told by companies that have already reached the market.',
    who: ['Startups in the sales phase', 'SMEs that license or buy technology', 'Business development teams'],
    take: ['Licensing and pricing models', 'How to use your IP in negotiation', 'Contacts with customers and commercial partners'],
    prog: [['09:30', 'Registration and coffee'], ['10:00', 'Talk: from technology to product'], ['10:45', 'Licences: models and common mistakes'], ['11:45', 'Cases: three companies that reached the market'], ['12:45', 'Buyer–supplier networking']] },

  { k: 'sector', sector: 'Transfer', t: ['ia', 'web3', 'q'], when: 'November 2028', where: 'Madrid', look: 'transfer', fmt: 'In-person meeting · 4 h',
    title: 'Sector meeting: technology transfer', desc: 'Universities, CSIC and companies: how to bring research results to industry.',
    intro: 'Madrid has one of the largest concentrations of research in Europe. Universities, CSIC and companies share how to turn results into patents, licences and spin-offs, and how to agree on ownership.',
    who: ['Researchers and technology transfer offices', 'Companies looking for technology', 'Academic entrepreneurs and spin-offs'],
    take: ['Agreement and ownership models', 'Licensing routes and spin-off creation', 'Catalogue of available technologies'],
    prog: [['09:30', 'Registration and coffee'], ['10:00', 'Talk: technology transfer in Madrid, figures and challenges'], ['10:45', 'From research result to patent'], ['11:45', 'Panel: UCM, UAM, UC3M, UPM and CSIC with companies'], ['12:45', 'Technology showcase and networking']] },

  { k: 'jornada', intl: true, t: ['web3', 'ia', 'q'], when: 'September 2028', where: 'Madrid · hybrid', look: 'globe', fmt: 'Annual meeting · 1 day',
    title: 'WAIQ-Madrid International Meeting 2028', desc: 'The network\'s annual meeting: Madrid with European and global hubs in AI, Web3 and quantum.',
    intro: 'The big annual meeting of the WAIQ network. Leading international speakers, European and global AI, Web3 and quantum hubs, and the Madrid ecosystem in one place to build alliances and projects.',
    who: ['The whole Madrid WAIQ ecosystem', 'International hubs, universities and companies', 'Investors and public officials'],
    take: ['Global trends in the three technologies', 'Alliances with European and international hubs', 'Visibility for your project across the network'],
    prog: [['09:30', 'Institutional welcome'], ['10:00', 'International opening keynote'], ['11:00', 'Panels: AI, Web3 and quantum around the world'], ['13:00', 'Networking lunch'], ['15:00', 'Madrid and the global network: projects and alliances'], ['17:00', 'Closing']] },


  { k: 'jornada', closing: true, t: ['web3', 'ia', 'q'], when: 'December 2028', where: 'Fundación PONS · Madrid and online', look: 'launch', fmt: 'Closing event · 3 h',
    title: 'Closing event: results of Madrid Territorio WAIQ 2027–2028', desc: 'Review of the programme: advice, training, pilots, guides and liaison network, and next steps.',
    intro: 'We close two years of Madrid Territorio WAIQ: we present the results of the liaison hub, the companies advised, the pilots in use, the three published guides and the network of organisations, and share the next steps for the ecosystem.',
    who: ['Participating companies, startups and SMEs', 'Universities, centres and institutions in the network', 'Public bodies, investors and associations'],
    take: ['Review of results 2027–2028', 'The three LAB PONS guides and the two pilots, openly available', 'Next steps for the liaison network'],
    prog: [['10:00', 'Institutional welcome'], ['10:20', 'Results of Madrid Territorio WAIQ 2027–2028'], ['11:00', 'Success stories of companies advised'], ['11:45', 'Panel: the future of the WAIQ ecosystem in Madrid'], ['12:30', 'Closing and networking']] }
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
