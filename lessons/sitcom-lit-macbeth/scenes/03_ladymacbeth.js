/* Scene 3: Lady Macbeth's chiasmic arc & guilt.
   Act 2.2 blank verse vs Act 5.1 prose contrast, Showpiece SVG: Animated Chiasmic X-Crossover Graph (Acts 1–5),
   Act 1.5 & 1.7 patriarchal gender subversion, Act 2.2 father-crack & 5.9 irony busting monster myth,
   Act 4.3 Macduff redefining manhood, Worked-example Act 5.1 prose somnambulism breakdown. */
scene('ladymacbeth', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const qCon = igcQuote(d.fg, {
    text: 'Act 2.2 (Blank Verse): “**A little water clears us of this deed:** / How easy is it then!”\nAct 5.1 (Broken Prose): “**Out, damned spot! out, I say!**… What, will these hands ne’er be clean?”',
    who: 'Lady Macbeth', where: 'Verse → Prose Collapse', w: 725, size: 25,
  });

  // Showpiece SVG: Animated Chiasmic X-Crossover Graph (Acts 1–5)
  const gX = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(12,20,34,0.97)', stroke: '#C084FC', 'stroke-width': 4 }, gX);
  T(gX, 0, -152, 'THE CHIASMIC X-CROSSOVER: ACTS 1 → 5', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -285, y1: 122, x2: 320, y2: 122, stroke: '#64748B', 'stroke-width': 3 }, gX);
  E('line', { x1: -285, y1: -108, x2: -285, y2: 122, stroke: '#64748B', 'stroke-width': 3 }, gX);
  T(gX, -328, -90, 'HIGH', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(gX, -328, 12, 'CONTROL', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(gX, -328, 118, 'LOW', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  ['Act 1', 'Act 2', 'Act 3', 'Act 4', 'Act 5'].forEach((a, i) => T(gX, -250 + i * 135, 152, a, { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0' }));

  const curveLM = E('path', { d: 'M -250 -78 C -100 -72, 0 -10, 290 74', fill: 'none', stroke: '#C084FC', 'stroke-width': 6, 'stroke-linecap': 'round' }, gX);
  const curveM = E('path', { d: 'M -250 74 C -100 66, 0 -10, 290 -78', fill: 'none', stroke: '#F87171', 'stroke-width': 6, 'stroke-linecap': 'round' }, gX);

  const lblLM1 = T(gX, -148, -98, 'Lady M: “unsex me here” (1.5)', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const lblM1 = T(gX, -135, 108, 'Macbeth: “milk of human kindness”', { size: 17, weight: 800, anchor: 'middle', fill: '#FECACA' });
  const pivotG = G(gX);
  E('circle', { cx: 20, cy: -5, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, pivotG);
  E('rect', { x: -120, y: -64, width: 280, height: 40, rx: 10, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 2.5 }, pivotG);
  T(pivotG, 20, -38, '3.2 Fulcrum: “dearest chuck”', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lblM2 = T(gX, 198, -98, 'Macbeth: Fife slaughter (4.2)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const lblLM2 = T(gX, 192, 108, 'Lady M: 5.1 “Out, damned spot!”', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF' });

  const cUnsex = igcCard(d.fg, '**Subverting Jacobean Patriarchy (1.5 & 1.7):**\n• Demonic apostrophe: “**unsex me here**” & “**take my milk for gall**”\n• Summons darkness: “**dunnest smoke of hell**”\n• Weaponises manhood (1.7): “**When you durst do it, then you were a man**” + “**dash’d the brains out**”', { w: 715, size: 25, stroke: IGC.rose, tab: 'GENDER SUBVERSION', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cCrack = igcCard(d.fg, '✗  **Myth:** “Lady Macbeth is a pure heartless monster.”\n✓  **Evidence:** She begs to be unsexed BECAUSE she feels!\n• **2.2 Crack:** “**Had he not resembled / My father as he slept, I had done’t**”\n• **5.9 Irony:** Malcolm’s “**his fiend-like queen**” ignores her agony!', { w: 715, size: 25, stroke: '#56D69B', tab: 'CONSCIENCE CRACK', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cMan = igcCard(d.fg, '**Act 4 Scene 3 — Macduff Redefines Manhood:**\n• Malcolm urges revenge: “**Dispute it like a man**”\n• Grieving Macduff answers: “**I shall do so; / But I must also feel it as a man**” — uniting grief with moral courage!', { w: 715, size: 26, stroke: IGC.sky, tab: 'TRUE MANHOOD', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cProse = igcCard(d.fg, '**Act 5.1 Somnambulism (Prose = Madness):**\n• Nursery chime: “**The Thane of Fife had a wife**”\n• Hyperbolic despair: “**All the perfumes of Arabia will not sweeten this little hand**”\n• Continual candlelight → Doctor: “**More needs she the divine than the physician.**”', { w: 715, size: 25, stroke: IGC.amber, tab: 'PROSE COLLAPSE', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('chiasmus') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.6 } } })
    .shot(at('unsex') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 1 } } })
    .shot(at('crack') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } })
    .shot(at('manhood') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('prose') - 0.05, { set: 'dark', cast: { hinge: { x: 195, y: 490, s: 0.92, mood: 'smug', glow: 1 } } });

  d.pop(qCon, at('contrast') + 0.08, end('contrast') + 0.2, 760, 365);
  d.pop(gX, at('chiasmus') + 0.06, end('chiasmus') + 0.25, 765, 385, 0.95);
  d.pop(cUnsex, at('unsex') + 0.08, end('unsex') + 0.2, 760, 370);
  d.pop(cCrack, at('crack') + 0.08, end('crack') + 0.2, 760, 370);
  d.pop(cMan, at('manhood') + 0.08, end('manhood') + 0.2, 760, 370);
  d.pop(cProse, at('prose') + 0.08, Infinity, 760, 370);

  return t => {
    d.upd(t);
    op(curveLM, P(t, mid('chiasmus', 0.08), 0.3, linear));
    op(lblLM1, P(t, mid('chiasmus', 0.14), 0.24, linear));
    op(curveM, P(t, mid('chiasmus', 0.26), 0.3, linear));
    op(lblM1, P(t, mid('chiasmus', 0.30), 0.24, linear));
    op(pivotG, P(t, mid('chiasmus', 0.50), 0.25, pop));
    op(lblM2, P(t, mid('chiasmus', 0.72), 0.24, linear));
    op(lblLM2, P(t, mid('chiasmus', 0.78), 0.24, linear));
  };
});
