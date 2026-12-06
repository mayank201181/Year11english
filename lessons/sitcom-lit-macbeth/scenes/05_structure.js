/* Scene 5: Symmetry, stagecraft & natural order.
   Showpiece SVG: Animated 5-Act Cyclical Symmetry & Peripeteia Arch (1.2 Macdonwald -> Act 3 Apex -> 5.9 Macbeth),
   Act 2.2 stichomythia split half-lines, Worked-example Act 2.3 Porter bathos & dramatic irony,
   Off-stage vs On-stage violence & Act 3 peripeteia, Act 4.3 & Foil Kings (Duncan, Edward, Malcolm),
   Prophetic peripeteia (5.4–5.8 Birnam Wood, Macduff Caesarean birth, 'Yet I will try the last'). */
scene('structure', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  // Showpiece SVG: Animated 5-Act Cyclical Symmetry & Peripeteia Arch
  const aG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(12,20,34,0.97)', stroke: '#56D69B', 'stroke-width': 4 }, aG);
  T(aG, 0, -152, '5-ACT CYCLICAL SYMMETRY & PERIPETEIA ARCH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const archPath = E('path', { d: 'M -290 92 L -145 8 L 0 -78 L 145 8 L 290 92', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linejoin': 'round' }, aG);
  const acts = [
    { x: -290, y: 92, col: '#60A5FA', t: 'ACT 1', s: 'Macdonwald\nhead (1.2)', dy: -74 },
    { x: -145, y: 8, col: '#60A5FA', t: 'ACT 2', s: 'Off-stage\nregicide', dy: -74 },
    { x: 0, y: -78, col: '#EF4444', t: 'ACT 3 APEX', s: 'Fleance escapes &\nBanquo’s Ghost', dy: 50 },
    { x: 145, y: 8, col: '#60A5FA', t: 'ACT 4', s: 'Apparitions &\nFife terror', dy: -74 },
    { x: 290, y: 92, col: '#22C55E', t: 'ACT 5', s: 'Macbeth’s head\nEarls & Fleance', dy: -74 },
  ].map(a => {
    const n = G(aG);
    E('circle', { cx: a.x, cy: a.y, r: a.col === '#EF4444' ? 12 : 9, fill: a.col, stroke: '#FFFFFF', 'stroke-width': 3 }, n);
    T(n, a.x, a.y + a.dy, a.t, { size: 17, weight: 800, anchor: 'middle', fill: a.col });
    a.s.split('\n').forEach((ln, k) => T(n, a.x, a.y + a.dy + 21 + k * 19, ln, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return n;
  });
  const mirror = G(aG);
  E('line', { x1: -260, y1: 118, x2: 260, y2: 118, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, mirror);
  T(mirror, 0, 154, 'Cyclical Mirror: Macdonwald’s head (1.2) ↔ “Th’ usurper’s cursed head” (5.9)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const qHalf = igcQuote(d.fg, {
    text: 'LADY MACBETH: “**Did not you speak?**”  /  MACBETH: “**When?**”\nLADY MACBETH: “**Now.**”  /  MACBETH: “**As I descended?**”',
    who: 'Act 2 Scene 2 — Stichomythia', where: 'Shared 10-Syllable Blank Verse Panic', w: 720, size: 26,
  });

  const cPort = igcCard(d.fg, '**Act 2.3 Porter Scene — Bathos & Dramatic Irony:**\n• **Practical:** lets bloodied actors (“retire we to our chamber”) wash & change.\n• **Prose Bathos:** drops from tragic verse to drunken comedy.\n• **Dramatic Irony:** “**porter of hell-gate**” welcoming an “**equivocator**” → Inverness IS Hell!', { w: 720, size: 25, stroke: IGC.rose, tab: 'THE PORTER (2.3)', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cStage = igcCard(d.fg, '**Act 3 Peripeteia & Off-Stage vs On-Stage Stagecraft:**\n• **Turning Point:** **Fleance’s escape** (3.3) + silent **Ghost** in Macbeth’s seat (3.4).\n• **Off-stage (2.2):** Duncan’s murder keeps focus on guilt & spares James I staged regicide.\n• **On-stage (3.3 & 4.2):** Banquo & young Macduff murdered in brazen public terror!', { w: 720, size: 24, stroke: IGC.sky, tab: 'AO2 STAGECRAFT', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cFoils = igcCard(d.fg, '**Never Skip Act 4.3 — Three Foil Kings vs Macbeth:**\n• **Duncan:** trusting & nurturing (“I have begun to plant thee”; “**There’s no art / To find the mind’s construction in the face**”, 1.4)\n• **Edward the Confessor:** holy healer (4.3)\n• **Malcolm:** prudent — tests Macduff before trusting him!', { w: 720, size: 24, stroke: '#56D69B', tab: 'FOIL KINGS', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cRid = igcCard(d.fg, '**Prophetic Peripeteia (Acts 5.4–5.8):**\n• **Birnam Wood:** soldiers’ camouflaging boughs — living nature purges tyranny.\n• **Macduff:** “**from his mother’s womb / Untimely ripp’d**” (Caesarean birth).\n• **Final Flash (5.8):** “**Yet I will try the last**” — Act 1 valour returns in damnation.', { w: 720, size: 25, stroke: IGC.amber, tab: 'EQUIVOCATION UNMASKED', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.5 } } })
    .shot(at('half') - 0.05, { set: 'dark', cast: { hinge: { x: 195, y: 490, s: 0.92, mood: 'smug', glow: 1 } } })
    .shot(at('porter') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('stage') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.9, mood: 'happy', zoom: 0.9 } } })
    .shot(at('foils') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } })
    .shot(at('riddles') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'smug', depth: 1 } } });

  d.pop(aG, at('arch') + 0.06, end('arch') + 0.25, 765, 385, 0.95);
  d.pop(qHalf, at('half') + 0.08, end('half') + 0.2, 760, 365);
  d.pop(cPort, at('porter') + 0.08, end('porter') + 0.2, 760, 370);
  d.pop(cStage, at('stage') + 0.08, end('stage') + 0.2, 760, 370);
  d.pop(cFoils, at('foils') + 0.08, end('foils') + 0.2, 760, 370);
  d.pop(cRid, at('riddles') + 0.08, Infinity, 760, 370);

  return t => {
    d.upd(t);
    op(archPath, P(t, mid('arch', 0.04), 0.28, linear));
    acts.forEach((n, i) => op(n, P(t, mid('arch', 0.08 + i * 0.14), 0.22, linear)));
    op(mirror, P(t, mid('arch', 0.72), 0.26, linear));
  };
});
