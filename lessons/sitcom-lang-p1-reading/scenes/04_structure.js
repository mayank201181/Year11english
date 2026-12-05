/* Scene 4: Structural shifts & narrative focus. Lens's 4-section lighthouse storyboard (Wide -> Padlock zoom ->
   1979 Analepsis -> Transformed cyclical return), Structure vs Language ("Why THIS detail HERE?"),
   war-correspondent teacup pivot, one-sentence fulcrum & bathos. */
scene('structure', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('lens');

  const cCam = igcCard(d.fg, '**Structure = camera work & time management:**\n• What we see **first**   ·   Where focus **narrows**\n• When **memory / tone pivots**   ·   How the **ending reframes Section 1**', { w: 710, size: 29, stroke: '#56D69B', tab: 'CINEMA IN PROSE', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 4-section storyboard arc card
  const arcG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(10,24,20,0.96)', stroke: '#22C55E', 'stroke-width': 4 }, arcG);
  T(arcG, 0, -138, '4-SECTION LIGHTHOUSE STORYBOARD ARC', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const secs = [
    ['SEC 1', 'Wide Shot', 'Sunlit cliffs &\ntourists', '#38BDF8'],
    ['SEC 2', 'Micro-Zoom', '“rusted\npadlock”', '#FACC15'],
    ['SEC 3', 'Analepsis', '1979 storm\nflashback', '#F06A8A'],
    ['SEC 4', 'Cyclical', 'Dusk & unlit\nlantern glass', '#56D69B'],
  ].map(([num, head, sub, col], i) => {
    const b = G(arcG); tr(b, -267 + i * 178, -6);
    E('rect', { x: -78, y: -90, width: 156, height: 180, rx: 14, fill: 'rgba(18,36,34,0.96)', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -56, num, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -24, head, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    sub.split('\n').forEach((ln, k) => T(b, 0, 22 + k * 30, ln, { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    return b;
  });
  const cycArc = E('path', { d: 'M267,92 C190,152 -190,152 -267,92', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, arcG);
  const cycLbl = T(arcG, 0, 160, 'Transformed cyclical return links Sec 4 back to Sec 1!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cWhy = igcCard(d.fg, '**Structure vs Language — Ask “Why THIS detail HERE?”**\n• Language: “rusted” connotes decay.\n• **Structure:** placing the **“rusted padlock”** right after carefree tourists **pivots** the mood from postcard to forbidden neglect!', { w: 710, size: 28, stroke: IGC.sky, tab: 'DO NOT CONFUSE THEM', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cCup = igcCard(d.fg, '**External → Internal Shift (War Memoir):**\nPara 1: wide street chaos, ambulances, shattered glass.\nPara 2: micro-zoom onto a **“single unbroken teacup”** → **analepsis** into grandmother’s kitchen — humanising collective devastation.', { w: 710, size: 28, stroke: IGC.rose, tab: 'FOCUS PIVOT', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const cBan = igcCard(d.fg, '**Pro Structural Moves:**\n• **One-sentence paragraph** = structural fulcrum\n• **Bathos** = abrupt drop from grandeur to comic anti-climax\n✗ BAN **“makes the reader want to read on”** — specify the exact dread or irony!', { w: 710, size: 28, stroke: '#EF4444', tab: 'CLICHÉ BAN', tabCol: '#DC2626', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { lens: { x: 200, y: 485, s: 0.94, mood: 'happy', zoom: 0.2 } } })
    .shot(at('light') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.9 } } })
    .shot(at('why') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('cup') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ban') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'annoyed', zoom: 1 } } });

  d.pop(cCam, at('cam') + 0.08, end('cam') + 0.2, 760, 365);
  d.pop(arcG, at('light') + 0.06, end('light') + 0.25, 765, 385, 0.95);
  d.pop(cWhy, at('why') + 0.08, end('why') + 0.2, 760, 370);
  d.pop(cCup, at('cup') + 0.08, end('cup') + 0.2, 760, 375);
  d.pop(cBan, at('ban') + 0.08, end('ban') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    secs.forEach((b, i) => op(b, P(t, mid('light', 0.1 + i * 0.21), 0.25, linear)));
    const cp = P(t, mid('light', 0.78), 0.3, linear);
    op(cycArc, cp); op(cycLbl, cp);
  };
});
