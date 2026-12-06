/* Scene 0: Cold open (no card). Sixth Form Press Room (S4): Dev opens his closed-book Of Mice and Men
   essay with a Hoover textbook lecture & hunts for a missing extract -> Ms Chen's $4 Cliché Jar ->
   Subtext, Lens & Hinge break down Edexcel 4ET1 Paper 1 Section C -> Title card Episode 5. */
scene('cold', S => {
  const { at, end } = S;
  const d = igcDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(14,22,38,0.92)', stroke: o.stroke || IGC.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', igcPressRoom(d.bg), (t, g) => g.setCoins(t < at('jar1') ? 1 : 5));
  d.add('title', igcTitle(d.bg, 'Episode 5: Best-Laid Mock Essays'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cLoc = pill('Room S4 · Singapore · Edexcel 4ET1 Paper 1 Section C', { stroke: IGC.rose });
  const qBad = igcQuote(d.fg, {
    text: 'In October 1929 the Wall Street Crash caused the Great Depression. Unemployment hit 25 percent under President Hoover. **Wait — where is the extract?**',
    who: "Dev's Mock Essay", where: 'Bolt-On History Trap', w: 700, size: 28,
  });
  const stmp = igcStamp(d.fg, '$4 CLICHÉ FINE', '#EF4444');
  const cDev2 = igcCard(d.fg, '**CLOSED-BOOK · ZERO EXTRACT!**\nEdexcel 4ET1 Paper 1 Section C prints **no passage** in the exam room.\nYou memorise crisp **2–5 word micro-quotations**!', { w: 690, size: 28, stroke: IGC.amber, tab: 'EXAM FORMAT', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cSub = igcCard(d.fg, '**Edexcel 4ET1 Paper 1 Section C — 40 Marks Total:**\n• **20 marks AO1 (50%):** critical thesis & apt memorised references\n• **20 marks AO4 (50%):** 1930s context woven into Steinbeck’s prose', { w: 700, size: 28, stroke: IGC.sky, tab: 'MARK SPLIT', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cLens = igcCard(d.fg, '**AO2 is NOT separately weighted here!**\nLanguage & structure earn **AO1** insight marks — while the ranch acts as a **microcosm** (a miniature world mirroring Depression-era America).', { w: 700, size: 28, stroke: '#56D69B', tab: 'MICROCOSM', tabCol: '#15803D', boldFill: '#56D69B' });
  const cHinge = igcCard(d.fg, '**THE RESCUE PLAN (:)**\nFused AO4 Context · The Broken Dream · Curley’s Wife · Ranch Hierarchy · Play-Novelette Structure', { w: 700, size: 29, stroke: IGC.amber, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('dev1') - 0.05, { set: 'room', cast: { dev: { x: 215, y: 495, s: 0.96, mood: 'smug', pen: 1 } } })
    .shot(at('jar1') - 0.05, { set: 'room', cast: { ms_chen: { x: 215, y: 490, s: 0.96, mood: 'deadpan', jar: 1 }, dev: { x: 1000, y: 500, s: 0.9, mood: 'shock' } } })
    .shot(at('dev2') - 0.05, { conf: 'dev', cast: { dev: { x: 265, y: 445, s: 1.06, mood: 'shock' } } })
    .shot(at('sub1') - 0.05, { conf: 'sub', cast: { sub: { x: 265, y: 435, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('lens1') - 0.05, { conf: 'lens', cast: { lens: { x: 265, y: 440, s: 1.0, mood: 'happy', zoom: 0.8 } } })
    .shot(at('hinge1') - 0.05, { conf: 'hinge', cast: { hinge: { x: 265, y: 435, s: 1.0, mood: 'smug', glow: 1 } } })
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
  d.pop(cDev2, at('dev2') + 0.08, end('dev2') + 0.2, 775, 375);
  d.pop(cSub, at('sub1') + 0.08, end('sub1') + 0.2, 775, 375);
  d.pop(cLens, at('lens1') + 0.08, end('lens1') + 0.2, 775, 375);
  d.pop(cHinge, at('hinge1') + 0.08, end('hinge1') + 0.25, 775, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('jar1') && t < at('dev2')) stmp.set(P(t, at('jar1') + 0.12, 0.35, linear));
  };
});
