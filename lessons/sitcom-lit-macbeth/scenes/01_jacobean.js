/* Scene 1: Jacobean context, metre & equivocation.
   Opening echo (1.1 vs 1.3), Prosody Barometer (iambic pentameter vs catalectic trochaic tetrameter),
   Showpiece SVG: Animated Great Chain of Being Rupture (1606 / Gunpowder Plot / 2.3–2.4),
   King James I & Daemonologie + Banquo foil (1.3), Jesuit Equivocation (Garnet 1606 & 1605 medal),
   Worked-example Band-3 -> Grade-9 AO4 + AO2 upgrade. */
scene('jacobean', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const qEcho = igcQuote(d.fg, {
    text: 'Witches (1.1): “**Fair is foul, and foul is fair**”\nMacbeth (1.3): “**So foul and fair a day I have not seen.**”',
    who: 'Act 1 Opening Echo', where: 'Latent Moral Ambiguity', w: 720, size: 28,
  });

  const cMetre = igcCard(d.fg, '**Prosody as Moral Barometer (AO2 Form):**\n• **Blank Verse (Iambic Pentameter):** 5 rising **da-DUM** beats — noble order & reason.\n• **Witches (Trochaic Tetrameter):** 4 falling **DUM-da** beats (**chiasmus** + **catalectic** drop):\n  “**WHEN** shall **WE** three **MEET** a-**GAIN**”', { w: 715, size: 26, stroke: IGC.amber, tab: 'METRICAL INVERSION', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece SVG: Animated Great Chain of Being Rupture (1606 Jacobean Cosmos)
  const chG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(12,20,34,0.97)', stroke: '#38BDF8', 'stroke-width': 4 }, chG);
  T(chG, 0, -150, '1606 GREAT CHAIN OF BEING — RUPTURED BY REGICIDE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tiers = [
    { y: -98, fill: '#1E3A8A', stroke: '#60A5FA', col: '#DBEAFE', title: '1. GOD & ANGELS', sub: 'Divine source of cosmic order' },
    { y: -22, fill: '#7F1D1D', stroke: '#EF4444', col: '#FECACA', title: '2. ANOINTED KING', sub: 'Ruptured! “The Lord’s anointed temple” (2.3)' },
    { y: 54, fill: '#1E293B', stroke: '#94A3B8', col: '#E2E8F0', title: '3. THANES & SUBJECTS', sub: 'Legitimate rule collapses into tyranny' },
    { y: 128, fill: '#78350F', stroke: '#F59E0B', col: '#FEF3C7', title: '4. NATURE (2.4)', sub: '“mousing owl” kills falcon · horses eat each other' },
  ].map(r => {
    const row = G(chG);
    E('rect', { x: -340, y: r.y - 28, width: 680, height: 56, rx: 12, fill: r.fill, stroke: r.stroke, 'stroke-width': 3.5 }, row);
    T(row, -320, r.y + 7, r.title, { size: 19, weight: 800, fill: r.col });
    T(row, 322, r.y + 6, r.sub, { size: 17, weight: 700, anchor: 'end', fill: '#FFFFFF', font: FB });
    return row;
  });
  const crack = E('path', { d: 'M-345,16 L-240,8 L-135,22 L-15,8 L110,22 L235,8 L345,16', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-dasharray': '10 6' }, chG);

  const cJames = igcCard(d.fg, '**King James I (1606) & Banquo as Moral Foil:**\n• James wrote **Daemonologie** (1597) & **1604 Witchcraft Act**.\n• **Banquo** (Stuart ancestor) resists temptation: “**The instruments of darkness tell us truths… to betray’s / In deepest consequence**” (1.3).', { w: 715, size: 25, stroke: IGC.sky, tab: 'DAEMONOLOGIE + FOIL', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cEquiv = igcCard(d.fg, '**Jesuit Equivocation (Father Henry Garnet Trial, 1606):**\n• Literal half-truths hiding treason: **“none of woman born”** & Birnam Wood.\n• Porter (2.3): “**equivocator… could not equivocate to heaven**”.\n• 1605 Medal echo (1.5): “**Look like th’ innocent flower, / But be the serpent under’t**”.', { w: 710, size: 25, stroke: IGC.rose, tab: 'EQUIVOCATION', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cUp = igcCard(d.fg, '✗  **Band-3 Dump:** “In 1606 people feared witches and James wrote Daemonologie.”\n✓  **Grade-9 Fusion:** Pair Banquo’s **“instruments of darkness”** with Macbeth’s **“foul and fair”** echo — proving the Sisters **tempt, never compel**!', { w: 715, size: 26, stroke: '#56D69B', tab: 'GRADE-9 AO4 + AO2', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('metre') - 0.05, { set: 'dark', cast: { hinge: { x: 195, y: 490, s: 0.92, mood: 'smug', glow: 1 } } })
    .shot(at('chain') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.8 } } })
    .shot(at('james') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 1 } } })
    .shot(at('equiv') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.0, mood: 'smug', depth: 1 } } })
    .shot(at('upgrade') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } });

  d.shake(mid('chain', 0.44), 7);

  d.pop(qEcho, at('echo') + 0.08, end('echo') + 0.2, 760, 365);
  d.pop(cMetre, at('metre') + 0.08, end('metre') + 0.2, 760, 370);
  d.pop(chG, at('chain') + 0.06, end('chain') + 0.25, 765, 385, 0.95);
  d.pop(cJames, at('james') + 0.08, end('james') + 0.2, 760, 370);
  d.pop(cEquiv, at('equiv') + 0.08, end('equiv') + 0.2, 775, 375);
  d.pop(cUp, at('upgrade') + 0.08, Infinity, 760, 370);

  return t => {
    d.upd(t);
    tiers.forEach((row, i) => op(row, P(t, mid('chain', 0.06 + i * 0.19), 0.24, linear)));
    op(crack, P(t, mid('chain', 0.42), 0.25, linear));
  };
});
