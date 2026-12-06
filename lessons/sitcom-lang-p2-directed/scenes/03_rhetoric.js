/* Scene 3: Ethos, logos, pathos & rhetoric. Band-2/3 DAFOREST checklist disaster, animated Aristotelian ELP Triad
   triangle, hypophora (youth arts), escalating tricolon, work-experience hypophora + antithesis worked example,
   anaphora & chiasmus (libraries mirror inversion), litotes (chatbot counsellors). */
scene('rhetoric', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('hinge'); d.who('lens'); d.who('sub');

  const qShill = igcQuote(d.fg, {
    text: 'How would YOU feel if your future was ruined?! Statistics show **94% of experts made up by Dr John Smith of Oxford University** agree this is **atrocious, horrific, and devastating**!',
    who: 'Band 2/3 DAFOREST Stuffing', where: 'Shrill & Fake Ethos', w: 730, size: 26,
  });

  // Showpiece: Animated Aristotelian ELP Persuasive Triangle
  const triG = G(d.fg);
  E('rect', { x: -375, y: -200, width: 750, height: 400, rx: 22, fill: 'rgba(12,18,34,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, triG);
  T(triG, 0, -162, 'ARISTOTLE’S ELP PERSUASIVE TRIAD', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '0,-98 -225,112 225,112', fill: 'rgba(90,180,224,0.12)', stroke: '#38BDF8', 'stroke-width': 4 }, triG);
  const vCore = G(triG);
  E('circle', { cx: 0, cy: 36, r: 58, fill: '#0F172A', stroke: IGC.gold, 'stroke-width': 4 }, vCore);
  T(vCore, 0, 30, 'GRADE-9', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vCore, 0, 56, 'POISE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const mkNode = (cx, cy, w, title, sub, fill, stroke) => {
    const n = G(triG); tr(n, cx, cy);
    E('rect', { x: -w / 2, y: -38, width: w, height: 76, rx: 14, fill, stroke, 'stroke-width': 3.5 }, n);
    T(n, 0, -6, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(n, 0, 22, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
    return n;
  };
  const nEth = mkNode(0, -104, 330, 'ETHOS (Credibility)', 'Fair concession · zero fake stats', '#1E3A8A', '#60A5FA');
  const nLog = mkNode(-195, 134, 320, 'LOGOS (Logic & Proof)', 'Causality & re-forged metrics', '#14532D', '#4ADE80');
  const nPat = mkNode(195, 134, 320, 'PATHOS (Human Stakes)', '1 dignified detail · zero “?!”', '#831843', '#F472B6');

  const cHypo = igcCard(d.fg, '**HYPOPHORA (Ask + Answer Immediately):**\n“What, then, does cutting youth arts save? **Barely the cost of resurfacing two car parks** — at the price of silencing a generation.”\nLimit rhetorical questions to **at most two**!', { w: 720, size: 26, stroke: IGC.amber, tab: 'HYPOPHORA', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cTri = igcCard(d.fg, '**ESCALATING TRICOLON (Individual → Institution → Principle):**\n“It **narrows a student’s curiosity**, **impoverishes our classrooms**, and **reduces education to an assembly line**.”\n✗ Never stack three synonyms (“bad, terrible, awful”)!', { w: 720, size: 26, stroke: '#56D69B', tab: 'TRICOLON UPGRADE', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cWork = igcCard(d.fg, '**Hypophora + Antithesis (Work Experience Model):**\n“Does five days outside the exam hall genuinely jeopardise five years of schooling? **Hardly.** Education is meant to prepare young people **not merely to annotate the world from a desk, but to step into it**…”', { w: 720, size: 26, stroke: IGC.sky, tab: 'ANTITHESIS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cChia = igcCard(d.fg, '**ANAPHORA & CHIASMUS (AB → BA Mirror Inversion):**\n• **Anaphora:** repeated opening clauses building climax.\n• **Chiasmus:** “A **city** that closes its **libraries** to save **money** will soon need **money** to save its **city**.”', { w: 720, size: 27, stroke: IGC.violet, tab: 'SYNTACTIC ARTISTRY', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  const cLit = igcCard(d.fg, '**LITOTES (Cool Ironic Understatement):**\n“Replacing trained school counsellors with a chatbot is **scarcely a triumph** of pastoral care.”\nBeats shrill hyperbole every single time!', { w: 710, size: 28, stroke: IGC.rose, tab: 'LITOTES', tabCol: '#BE123C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.95, mood: 'shock', pen: 1 } } })
    .shot(at('triad') - 0.05, { set: 'dark', cast: { ms_chen: { x: 185, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('hypo') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'smug', glow: 1 } } })
    .shot(at('tri') - 0.05, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('work') - 0.05, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('chia') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 485, s: 0.92, mood: 'happy', zoom: 0.8 } } })
    .shot(at('lit') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } });

  d.pop(qShill, at('shill') + 0.08, end('shill') + 0.2, 765, 375);
  d.pop(triG, at('triad') + 0.06, end('triad') + 0.25, 765, 385, 0.96);
  d.pop(cHypo, at('hypo') + 0.08, end('hypo') + 0.2, 775, 375);
  d.pop(cTri, at('tri') + 0.08, end('tri') + 0.2, 765, 375);
  d.pop(cWork, at('work') + 0.08, end('work') + 0.2, 765, 375);
  d.pop(cChia, at('chia') + 0.08, end('chia') + 0.2, 765, 375);
  d.pop(cLit, at('lit') + 0.08, end('lit') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(nEth, P(t, mid('triad', 0.14), 0.28, linear));
    op(nLog, P(t, mid('triad', 0.42), 0.28, linear));
    op(nPat, P(t, mid('triad', 0.68), 0.28, linear));
    op(vCore, P(t, mid('triad', 0.80), 0.3, pop));
  };
});
