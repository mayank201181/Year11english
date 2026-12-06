/* Scene 0: Cold open (no card). Sixth Form Press Room (S4): Dev's Paper 2B letter botches sign-off, lifts Source E,
   invents 94% of Oxford experts & draws columns -> $4 Cliché Jar Fine -> Subtext, Lens & Hinge intervene ->
   Title card BETWEEN THE LINES Episode 4: Yours Faithfully, Dev. */
scene('cold', S => {
  const { at, end } = S;
  const d = igcDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(14,22,38,0.92)', stroke: o.stroke || IGC.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', igcPressRoom(d.bg), (t, g) => g.setCoins(t < at('jar1') ? 1 : 5));
  d.add('title', igcTitle(d.bg, 'Episode 4: Yours Faithfully, Dev'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cLoc = pill('Room S4 · Singapore · OxfordAQA 9270 Paper 2B', { stroke: IGC.rose });
  const qBad = igcQuote(d.fg, {
    text: 'Dear **Sir or Madam**. As **Source E** says, tree-canopy loss reached 18%. **94% of Oxford experts** call this atrocious, horrific, and devastating! **Yours sincerely**, Dev.',
    who: "Dev's Paper 2B Draft", where: '4 Instant Penalties', w: 710, size: 27,
  });
  const stmp = igcStamp(d.fg, '$4 CLICHÉ FINE', '#EF4444');
  const c40 = igcCard(d.fg, '**OxfordAQA 9270 Paper 2 Section B (40 marks):**\nHalf the entire Paper 2 grade — choice of **two directed writing tasks**!', { w: 690, size: 29, stroke: IGC.amber, tab: 'PAPER 2B', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cSub = igcCard(d.fg, '**Rule 1 — Stay in the Real World:**\nYour council, headteacher, or newspaper reader has **never seen an exam insert**!', { w: 690, size: 29, stroke: IGC.sky, boldFill: '#FFE45C' });
  const cLens = igcCard(d.fg, '**Rule 2 — Engineer a 5-Stage Arc:**\nDitch mechanical shopping-list paragraphs for **H-C-E-R-C** and a **cyclical close**!', { w: 690, size: 29, stroke: '#56D69B', boldFill: '#56D69B' });
  const cCure = igcCard(d.fg, '**THE PAPER 2B CURE (:)**\nAuthentic Form · Re-Forged Sources · Classical Rhetoric · Steelman Rebuttal · **Architectural Punctuation**', { w: 700, size: 28, stroke: IGC.amber, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('dev1') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.96, mood: 'smug', pen: 1 } } })
    .shot(at('jar1') - 0.05, { set: 'room', cast: { ms_chen: { x: 215, y: 490, s: 0.96, mood: 'deadpan', jar: 1 }, dev: { x: 1000, y: 500, s: 0.9, mood: 'shock' } } })
    .shot(at('dev2') - 0.05, { conf: 'dev', cast: { dev: { x: 260, y: 445, s: 1.06, mood: 'shock' } } })
    .shot(at('sub1') - 0.05, { conf: 'sub', cast: { sub: { x: 260, y: 435, s: 1.04, mood: 'deadpan', depth: 1 } } })
    .shot(at('lens1') - 0.05, { conf: 'lens', cast: { lens: { x: 260, y: 440, s: 1.02, mood: 'happy', zoom: 0.8 } } })
    .shot(at('hinge1') - 0.05, { conf: 'hinge', cast: { hinge: { x: 260, y: 435, s: 1.02, mood: 'smug', glow: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      dev: { x: 200, y: 635, s: 0.44, mood: 'happy' }, ms_chen: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      sub: { x: 600, y: 635, s: 0.42, mood: 'deadpan' }, lens: { x: 800, y: 635, s: 0.42, mood: 'happy' },
      hinge: { x: 1000, y: 635, s: 0.42, mood: 'smug' } } });

  d.lower('dev', at('dev1') + 0.1, 2.8);
  d.lower('ms_chen', at('jar1') + 0.1, 2.8);
  d.lower('sub', at('sub1') + 0.1, 2.8);
  d.lower('lens', at('lens1') + 0.1, 2.8);
  d.lower('hinge', at('hinge1') + 0.1, 2.8);
  d.shake(at('jar1') + 0.08, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.3, 600, 560);
  d.pop(qBad, at('dev1') + 0.1, end('dev1') + 0.2, 765, 365);
  d.pop(stmp, at('jar1') + 0.12, end('jar1') + 0.25, 610, 295);
  d.pop(c40, at('dev2') + 0.08, end('dev2') + 0.2, 775, 375);
  d.pop(cSub, at('sub1') + 0.08, end('sub1') + 0.2, 775, 375);
  d.pop(cLens, at('lens1') + 0.08, end('lens1') + 0.2, 775, 375);
  d.pop(cCure, at('hinge1') + 0.08, end('hinge1') + 0.25, 775, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('jar1') && t < at('dev2')) stmp.set(P(t, at('jar1') + 0.12, 0.35, linear));
  };
});
