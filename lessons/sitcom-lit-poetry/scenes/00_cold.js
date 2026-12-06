/* Scene 0: Cold open (no card). Sixth Form Press Room (S4): Dev's Edexcel 4ET1 Poetry mock disaster fills
   Ms Chen's Cliché Jar -> Subtext, Lens & Hinge break down the 50-mark Paper 1 structure (0 AO4!) ->
   Title card BETWEEN THE LINES Episode 8: Verse Case Scenario. */
scene('cold', S => {
  const { at, end } = S;
  const d = igcDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(14,22,38,0.92)', stroke: o.stroke || IGC.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', igcPressRoom(d.bg), (t, g) => g.setCoins(t < at('jar1') ? 2 : 5));
  d.add('title', igcTitle(d.bg, 'Episode 8: Verse Case Scenario'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cLoc = pill('Room S4 · Singapore · Edexcel 4ET1 Paper 1', { stroke: IGC.rose });
  const qBad = igcQuote(d.fg, {
    text: 'Robert Browning lived in Victorian England… Poem A then Poem B glued together… **“enjambment makes the poem flow nicely”**.',
    who: "Dev's Poetry Mock", where: 'Band-3 Disaster', w: 690, size: 28,
  });
  const stmp = igcStamp(d.fg, '$4 CLICHÉ FINE', '#EF4444');
  const cDev2 = igcCard(d.fg, '**Browning’s biography → 0 MARKS?!**\nWait — even on Edexcel 4ET1 Literature Paper 1?', { w: 660, size: 30, stroke: IGC.amber, boldFill: '#FFE45C' });
  const cSub = igcCard(d.fg, '**Paper 1 Sections A & B (50 marks total):**\n• **Sec A (Part 1) Unseen:** **20 marks** — pure **AO2**\n• **Sec B (Part 2) Anthology:** **30 marks** — **15 AO2 + 15 AO3** across **16 poems**', { w: 700, size: 27, stroke: IGC.sky, tab: '50-MARK MAP', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cLens = igcCard(d.fg, '**AO4 Historical Biography = 0 MARKS!**\n100% of marks go to **Language, Form & Structure**:\nstanzas · metre · caesura · enjambment · volta.', { w: 690, size: 28, stroke: '#56D69B', tab: 'PURE AO2 + AO3', tabCol: '#15803D', boldFill: '#56D69B' });
  const cCure = igcCard(d.fg, '**TONIGHT’S RESCUE (:)**\nAll **16 Anthology Poems** · **Woven Hinge Comparison** · **4-Pass Unseen Framework**', { w: 690, size: 29, stroke: IGC.amber, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('dev1') - 0.05, { set: 'room', cast: { dev: { x: 215, y: 495, s: 0.96, mood: 'smug', pen: 1 } } })
    .shot(at('jar1') - 0.05, { set: 'room', cast: { ms_chen: { x: 215, y: 490, s: 0.96, mood: 'deadpan', jar: 1 }, dev: { x: 1000, y: 500, s: 0.9, mood: 'shock' } } })
    .shot(at('dev2') - 0.05, { conf: 'dev', cast: { dev: { x: 265, y: 445, s: 1.08, mood: 'shock' } } })
    .shot(at('sub1') - 0.05, { conf: 'sub', cast: { sub: { x: 265, y: 435, s: 1.05, mood: 'deadpan', depth: 1 } } })
    .shot(at('lens1') - 0.05, { conf: 'lens', cast: { lens: { x: 265, y: 440, s: 1.02, mood: 'happy', zoom: 0.85 } } })
    .shot(at('hinge1') - 0.05, { conf: 'hinge', cast: { hinge: { x: 265, y: 435, s: 1.02, mood: 'smug', glow: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      dev: { x: 200, y: 635, s: 0.44, mood: 'happy' }, ms_chen: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      sub: { x: 600, y: 635, s: 0.42, mood: 'deadpan' }, lens: { x: 800, y: 635, s: 0.42, mood: 'happy' },
      hinge: { x: 1000, y: 635, s: 0.42, mood: 'smug' } } });

  d.lower('dev', at('dev1') + 0.1, 2.8);
  d.lower('ms_chen', at('jar1') + 0.1, 2.8);
  d.lower('sub', at('sub1') + 0.1, 2.8);
  d.lower('lens', at('lens1') + 0.1, 2.8);
  d.lower('hinge', at('hinge1') + 0.1, 2.8);
  d.shake(at('jar1') + 0.08, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.3, 600, 560);
  d.pop(qBad, at('dev1') + 0.1, end('dev1') + 0.2, 760, 355);
  d.pop(stmp, at('jar1') + 0.12, end('jar1') + 0.25, 610, 290);
  d.pop(cDev2, at('dev2') + 0.08, end('dev2') + 0.2, 780, 375);
  d.pop(cSub, at('sub1') + 0.08, end('sub1') + 0.2, 780, 375);
  d.pop(cLens, at('lens1') + 0.08, end('lens1') + 0.2, 780, 375);
  d.pop(cCure, at('hinge1') + 0.08, end('hinge1') + 0.25, 780, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('jar1') && t < at('dev2')) stmp.set(P(t, at('jar1') + 0.12, 0.35, linear));
  };
});
