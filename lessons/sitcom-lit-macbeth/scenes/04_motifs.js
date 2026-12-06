/* Scene 4: Four whole-play motifs (B-S-L-R).
   Showpiece SVG: Animated 4-Lane B-S-L-R Motif Tracker (Blood, Sleep, Light/Dark, Robes),
   Blood arc + Latinate vs Anglo-Saxon contrast (2.2), Sleep arc (2.2 -> 3.2 -> 5.1),
   Light vs Darkness & pathetic fallacy (1.4 -> 2.4 -> 5.5), Worked-example Sartorial Robes (1.3 -> 5.2),
   Disease & Healing (Scotland 'sickly weal', Edward 4.3, Malcolm 5.2). */
scene('motifs', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  // Showpiece SVG: Animated 4-Lane B-S-L-R Motif Tracker
  const mG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(12,20,34,0.97)', stroke: IGC.gold, 'stroke-width': 4 }, mG);
  T(mG, 0, -152, 'FOUR WHOLE-PLAY MOTIF CHAINS (B-S-L-R)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lanes = [
    { x: -266, bg: '#7F1D1D', st: '#F87171', col: '#FECACA', h: 'B · BLOOD', items: ['1.2 Valour’s sword', '2.2 “Neptune’s ocean”', '3.4 “in blood stepp’d”', '5.1 Invisible “spot”'] },
    { x: -89, bg: '#312E81', st: '#818CF8', col: '#C7D2FE', h: 'S · SLEEP', items: ['2.2 “knits up… care”', '2.2 “murder sleep”', '3.2 “terrible dreams”', '5.1 Sleepwalking'] },
    { x: 89, bg: '#713F12', st: '#FACC15', col: '#FEF08A', h: 'L · LIGHT', items: ['1.4 “Stars, hide fires”', '1.5 “dunnest smoke”', '2.4 Strangled sun', '5.5 “brief candle!”'] },
    { x: 266, bg: '#581C87', st: '#C084FC', col: '#E9D5FF', h: 'R · ROBES', items: ['1.3 “borrow’d robes”', '1.3 “strange garments”', '1.7 “golden opinions”', '5.2 “giant’s robe”'] },
  ].map(l => {
    const c = G(mG); tr(c, l.x, 12);
    E('rect', { x: -83, y: -136, width: 166, height: 274, rx: 14, fill: l.bg, stroke: l.st, 'stroke-width': 3.5 }, c);
    T(c, 0, -98, l.h, { size: 19, weight: 800, anchor: 'middle', fill: l.col });
    E('line', { x1: -64, y1: -80, x2: 64, y2: -80, stroke: l.st, 'stroke-width': 2, opacity: 0.6 }, c);
    l.items.forEach((txt, k) => T(c, 0, -40 + k * 52, txt, { size: 14, weight: 700, anchor: 'middle', fill: k === 3 ? '#FFE45C' : '#FFFFFF', font: FB }));
    return c;
  });

  const cBlood = igcCard(d.fg, '**BLOOD — Valour → Cosmic Guilt → Hallucination:**\n• 1.2: sword “**smoked with bloody execution**”\n• 2.2: “**Will all great Neptune’s ocean wash this blood / Clean from my hand?**”\n• Lexical slam: Latinate “**multitudinous seas incarnadine**” → blunt Anglo-Saxon “**Making the green one red**”!', { w: 720, size: 25, stroke: '#EF4444', tab: 'BLOOD MOTIF', tabCol: '#B91C1C', boldFill: '#FFE45C' });

  const cSleep = igcCard(d.fg, '**SLEEP — Restorative Peace → Living Torture:**\n• 2.2: “**innocent sleep, / Sleep that knits up the ravell’d sleave of care**” → “**Macbeth does murder sleep**”\n• 3.2: “**terrible dreams**” — envies Duncan: “**After life’s fitful fever he sleeps well**” → 5.1 somnambulism.', { w: 720, size: 25, stroke: '#818CF8', tab: 'SLEEP MOTIF', tabCol: '#4338CA', boldFill: '#FFE45C' });

  const cLight = igcCard(d.fg, '**LIGHT vs DARKNESS & Pathetic Fallacy:**\n• 1.4: Duncan’s “**like stars, shall shine**” vs Macbeth’s “**Stars, hide your fires; / Let not light see my black and deep desires**”\n• 2.4 Eclipse: “**dark night strangles the travelling lamp**” → 5.1 taper & 5.5 “**Out, out, brief candle!**”', { w: 720, size: 25, stroke: IGC.amber, tab: 'LIGHT / DARK', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cRobes = igcCard(d.fg, '**SARTORIAL (CLOTHING) MOTIF — Stolen Majesty:**\n• 1.3: “**borrow’d robes**” & “**strange garments**” · 1.7: “**golden opinions**”\n• 5.2 Angus’s antithesis simile: “**like a giant’s robe / Upon a dwarfish thief**” — usurpation shrinks the tyrant!', { w: 720, size: 25, stroke: IGC.violet, tab: 'ROBES MOTIF', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  const cDis = igcCard(d.fg, '**DISEASE & PURGATION (Acts 4–5):**\n• Tyrant’s Scotland bleeds as a “**sickly weal**”\n• 4.3: Holy English **King Edward the Confessor** heals scrofula by prayer\n• 5.2: Malcolm’s army marches as “**the med’cine of the sickly weal**”!', { w: 710, size: 25, stroke: '#56D69B', tab: 'DISEASE & HEALING', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.4 } } })
    .shot(at('blood') - 0.05, { set: 'dark', cast: { hinge: { x: 195, y: 490, s: 0.92, mood: 'smug', glow: 1 } } })
    .shot(at('sleep') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 1 } } })
    .shot(at('light') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('robes') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } })
    .shot(at('disease') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.0, mood: 'smug', depth: 1 } } });

  d.pop(mG, at('board') + 0.06, end('board') + 0.25, 765, 385, 0.95);
  d.pop(cBlood, at('blood') + 0.08, end('blood') + 0.2, 760, 370);
  d.pop(cSleep, at('sleep') + 0.08, end('sleep') + 0.2, 760, 370);
  d.pop(cLight, at('light') + 0.08, end('light') + 0.2, 760, 370);
  d.pop(cRobes, at('robes') + 0.08, end('robes') + 0.2, 760, 370);
  d.pop(cDis, at('disease') + 0.08, Infinity, 775, 375);

  return t => {
    d.upd(t);
    lanes.forEach((c, i) => op(c, P(t, mid('board', 0.14 + i * 0.20), 0.22, linear)));
  };
});
