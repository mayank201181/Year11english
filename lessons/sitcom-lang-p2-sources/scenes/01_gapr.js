/* Scene 1: Decoding the 5-6 text stimulus pack (GAP-R). Urban curfew headers, contextual blurb decoding,
   animated 4-Minute GAP-R Stimulus Pack Triage Board, Heritage Steam Railway antithesis + metaphor,
   statistical framing bias, and boxing permitted source letters to prevent source cross-contamination. */
scene('gapr', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cCurf = igcCard(d.fg, '**Source A — “Reclaiming Midnight” (2024):**\nOpinion column · veteran youth-club volunteer · local newsletter\n\n**Source B — “Nocturnal Disorder Metrics” (2023):**\nExecutive summary · metropolitan transport security panel', { w: 720, size: 26, stroke: IGC.sky, tab: 'CURFEW HEADERS', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cBlurb = igcCard(d.fg, '**Contextual Header = Half Your Analysis Before Line 1!**\n• **Source A (volunteer):** warm anecdotes · protective **pathos** (emotion) · community **ethos** (credibility)\n• **Source B (security panel):** bureaucratic register · statistics · risk-mitigation **logos** (logic)', { w: 720, size: 26, stroke: '#56D69B', tab: 'READ BLURBS FIRST', tabCol: '#15803D', boldFill: '#FFE45C' });

  // Showpiece: Animated 4-Minute GAP-R Stimulus Pack Triage Board
  const gaprG = G(d.fg);
  E('rect', { x: -375, y: -190, width: 750, height: 380, rx: 22, fill: 'rgba(12,20,36,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, gaprG);
  T(gaprG, 0, -148, '4-MINUTE GAP-R STIMULUS PACK TRIAGE (~45s / SOURCE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const srcs = [
    ['SRC A', 'Memoir', '#38BDF8'],
    ['SRC B', 'Report', '#FACC15'],
    ['SRC C', 'Op-Ed', '#F06A8A'],
    ['SRC D', 'Letter', '#56D69B'],
    ['SRC E', 'Data', '#B58CFF'],
  ];
  srcs.forEach(([nm, tp, col], i) => {
    const sx = -280 + i * 140;
    E('rect', { x: sx - 58, y: -120, width: 116, height: 64, rx: 10, fill: 'rgba(24,36,56,0.95)', stroke: col, 'stroke-width': 3 }, gaprG);
    T(gaprG, sx, -93, nm, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(gaprG, sx, -69, tp, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    E('line', { x1: sx, y1: -56, x2: sx * 0.65, y2: -22, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, gaprG);
  });
  const tags = [
    ['G', 'Genre', 'Form & cues:\ncolumn, report,\nmemoir, data', '#38BDF8'],
    ['A', 'Audience', 'Policy peers vs\nlocal readers\n(jargon / we)', '#56D69B'],
    ['P', 'Purpose', 'Agenda & stake\n(vested interest\ndrives slant)', '#F06A8A'],
    ['R', 'Register', 'Formal vs warm\n+ Archival vs\nmodern era', '#FFB547'],
  ].map(([let_, hd, desc, col], i) => {
    const tl = G(gaprG); tr(tl, -267 + i * 178, 72);
    E('rect', { x: -80, y: -90, width: 160, height: 184, rx: 14, fill: 'rgba(18,28,46,0.96)', stroke: col, 'stroke-width': 3.5 }, tl);
    E('rect', { x: -24, y: -78, width: 48, height: 42, rx: 9, fill: col }, tl);
    T(tl, 0, -47, let_, { size: 30, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(tl, 0, -10, hd, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    desc.split('\n').forEach((ln, k) => T(tl, 0, 22 + k * 25, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    return tl;
  });

  const qRail = igcQuote(d.fg, {
    text: 'Every silent platform we abandon to rust is **not merely scrap iron; it is a severed artery** of regional memory.',
    who: 'Heritage Railway Trust', where: 'Source D · Circular (2024)', w: 740, size: 27,
  });
  const cAnti = igcCard(d.fg, '**How the Blurb Unlocks Craft:**\n• **Vested interest:** soliciting donations from sympathetic patrons\n• **Antithesis** (“not merely X; it is Y”) rejects budget talk (**“scrap iron”**)\n• **Anatomical metaphor (“severed artery”)** → fatal cultural violence!', { w: 720, size: 26, stroke: IGC.amber, tab: 'ANTITHESIS + AGENDA', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cData = igcCard(d.fg, '**No Statistical Source Is 100% Neutral!**\nTables, factfiles & infographics encode slant via **selection, framing & scale**.\nChoosing **% increase** over absolute numbers manufactures alarm with zero emotive adjectives!', { w: 720, size: 26, stroke: IGC.violet, tab: 'DATA FRAMING', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cBox = igcCard(d.fg, '**EXAM RULE — BOX PERMITTED SOURCE LETTERS**\nQuestion asks for **Source B & Source D** → cross out A, C, E!\nQuoting **Source C** by mistake = **source cross-contamination (0 marks)**.', { w: 720, size: 27, stroke: '#EF4444', tab: 'ZERO DRIFT', tabCol: '#DC2626', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { sub: { x: 200, y: 490, s: 0.92, mood: 'neutral', depth: 0.5 } } })
    .shot(at('blurb') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('gapr') - 0.05, { set: 'dark', cast: { ms_chen: { x: 185, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('rail') - 0.05, { set: 'room', cast: { hinge: { x: 200, y: 485, s: 0.92, mood: 'smug', glow: 0.5 } } })
    .shot(at('anti') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'happy', glow: 1 } } })
    .shot(at('data') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 485, s: 0.92, mood: 'happy', zoom: 0.8 } } })
    .shot(at('box') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'deadpan', jar: 1 } } });

  d.pop(cCurf, at('curfew') + 0.08, end('curfew') + 0.2, 760, 370);
  d.pop(cBlurb, at('blurb') + 0.08, end('blurb') + 0.2, 775, 375);
  d.pop(gaprG, at('gapr') + 0.06, end('gapr') + 0.25, 765, 385, 0.95);
  d.pop(qRail, at('rail') + 0.08, end('rail') + 0.2, 760, 375);
  d.pop(cAnti, at('anti') + 0.08, end('anti') + 0.2, 775, 375);
  d.pop(cData, at('data') + 0.08, end('data') + 0.2, 760, 375);
  d.pop(cBox, at('box') + 0.08, end('box') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    tags.forEach((tl, i) => op(tl, P(t, mid('gapr', 0.16 + i * 0.20), 0.25, linear)));
  };
});
