/* Scene 2: Macbeth's tragic arc & soliloquies.
   Aristotelian tragedy vocabulary & 7 soliloquies, Showpiece SVG: Animated 4-Stage Soliloquy Descent Graph,
   Act 1.7 euphemism & equestrian hamartia, Act 2.1 dagger apostrophe, Act 3.2/3.4 scorpions & blood routine,
   Worked-example Act 5.5 'Tomorrow, and tomorrow' polysyndeton, caesurae & metatheatre. */
scene('tragedy', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cAris = igcCard(d.fg, '**Aristotelian Tragedy + 7 Soliloquies:**\n• **Tragic Hero:** “brave Macbeth” / “valour’s minion” (1.2)\n• **Hamartia** (fatal flaw) → **Anagnorisis** (recognition)\n• **Peripeteia / Nemesis** (downfall) → **Catharsis** (pity & terror)', { w: 715, size: 26, stroke: IGC.gold, tab: 'ARISTOTLE', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece SVG: Animated 4-Stage Soliloquy Descent Graph
  const gDes = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(12,20,34,0.97)', stroke: '#EF4444', 'stroke-width': 4 }, gDes);
  T(gDes, 0, -150, 'MACBETH’S SOLILOQUY DESCENT: CONSCIENCE → NIHILISM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const slope = E('line', { x1: -295, y1: -96, x2: 295, y2: 126, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, gDes);
  const pts = [
    { x: -275, y: -88, bx: -252, by: 24, col: '#22C55E', bg: '#14532D', t: '1.7 HESITATION', l1: '“valour’s minion”', l2: '“Vaulting ambition”' },
    { x: -92, y: -18, bx: -62, by: 102, col: '#F59E0B', bg: '#78350F', t: '2.1 HALLUCINATION', l1: '“dagger of the mind”', l2: 'Interrogative fracture' },
    { x: 92, y: 50, bx: 74, by: -68, col: '#FB923C', bg: '#7C2D12', t: '3.2 / 3.4 PARANOIA', l1: '“full of scorpions”', l2: '“in blood stepp’d”' },
    { x: 275, y: 118, bx: 262, by: 14, col: '#F87171', bg: '#7F1D1D', t: '5.5 NIHILISM', l1: '“brief candle!”', l2: '“poor player”' },
  ].map(p => {
    const n = G(gDes);
    E('circle', { cx: p.x, cy: p.y, r: 11, fill: p.col, stroke: '#FFFFFF', 'stroke-width': 3 }, n);
    E('rect', { x: p.bx - 84, y: p.by - 46, width: 168, height: 92, rx: 12, fill: p.bg, stroke: p.col, 'stroke-width': 3 }, n);
    T(n, p.bx, p.by - 17, p.t, { size: 15, weight: 800, anchor: 'middle', fill: p.col });
    T(n, p.bx, p.by + 9, p.l1, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(n, p.bx, p.by + 32, p.l2, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return n;
  });

  const qSpur = igcQuote(d.fg, {
    text: '“If **it** were done when ’tis done”… virtues “**plead like angels, trumpet-tongued**”… only “**Vaulting ambition, which o’erleaps itself / And falls on th’ other.**”',
    who: 'Macbeth (Act 1.7)', where: 'Euphemism + Equestrian Hamartia', w: 720, size: 26,
  });

  const qDag = igcQuote(d.fg, {
    text: '“**Is this a dagger which I see before me,** / The handle toward my hand?” … “**a dagger of the mind, a false creation**”',
    who: 'Macbeth (Act 2.1)', where: 'Interrogative + Apostrophe', w: 720, size: 27,
  });

  const cScorp = igcCard(d.fg, '**Acts 3–4 — Paranoia Hardens Into Routine Tyranny:**\n• **3.1:** “**fruitless crown**” & “**barren sceptre**”\n• **3.2:** “**O, full of scorpions is my mind, dear wife!**”\n• **3.4:** “**I am in blood / Stepp’d in so far that… Returning were as tedious as go o’er**” → **4.2:** Fife slaughter with zero soliloquy!', { w: 715, size: 25, stroke: IGC.rose, tab: 'TYRANNY ESCALATION', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cTom = igcCard(d.fg, '**Act 5.5 — Syntax & Metatheatre of Nihilism:**\n• “**Tomorrow, and tomorrow, and tomorrow**” → **polysyndeton** + **caesurae** + plosives (“petty pace”)\n• “**Out, out, brief candle!**” → fleeting flame snuffed\n• **Metatheatre:** “**a poor player**… **Signifying nothing.**”', { w: 710, size: 25, stroke: IGC.amber, tab: 'ACT 5.5 ZOOM', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('descent') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.5 } } })
    .shot(at('spur') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 1 } } })
    .shot(at('dagger') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.9, mood: 'shock', zoom: 0.9 } } })
    .shot(at('scorpions') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } })
    .shot(at('tomorrow') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.0, mood: 'smug', glow: 1 } } });

  d.pop(cAris, at('aristotle') + 0.08, end('aristotle') + 0.2, 760, 365);
  d.pop(gDes, at('descent') + 0.06, end('descent') + 0.25, 765, 385, 0.95);
  d.pop(qSpur, at('spur') + 0.08, end('spur') + 0.2, 760, 365);
  d.pop(qDag, at('dagger') + 0.08, end('dagger') + 0.2, 760, 365);
  d.pop(cScorp, at('scorpions') + 0.08, end('scorpions') + 0.2, 760, 370);
  d.pop(cTom, at('tomorrow') + 0.08, Infinity, 775, 375);

  return t => {
    d.upd(t);
    op(slope, P(t, mid('descent', 0.04), 0.3, linear));
    pts.forEach((n, i) => op(n, P(t, mid('descent', 0.10 + i * 0.22), 0.22, linear)));
  };
});
