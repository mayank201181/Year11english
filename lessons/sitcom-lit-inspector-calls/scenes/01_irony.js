/* Scene 1: 1912 vs 1945 & dramatic irony.
   Double time-frame (written winter 1944-45, set Spring 1912), Showpiece Animated 1912->1945 Irony Timeline,
   Titanic epizeuxis & hubris, WWI/1917/WWII boasts, AO2 conversion of laissez-faire, Act 1 sharp doorbell cut. */
scene('irony', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cDouble = igcCard(d.fg, '**Priestley’s Double Time-Frame (Didactic Morality Play):**\n• Written: **winter 1944–45** (post-war audience 1945–46)\n• Set **33 years earlier** in **Spring 1912** — turning history itself into an **AO2 dramatic weapon**.', { w: 710, size: 27, stroke: IGC.gold, tab: 'DOUBLE TIME-FRAME', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece SVG: Animated 1912 -> 1945 Dramatic Irony Timeline
  const tlG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(12,20,34,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, tlG);
  T(tlG, 0, -148, '1912 SETTING vs 1945 HINDSIGHT (DRAMATIC IRONY)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -325, y1: -8, x2: 325, y2: -8, stroke: '#64748B', 'stroke-width': 5, 'stroke-linecap': 'round' }, tlG);
  const nodes = [
    [-290, '#F59E0B', '1912', 'Coal Strike\nNo NHS/Vote', -64, 34],
    [-174, '#EF4444', 'Apr 1912', 'Titanic sinks\n1,500+ dead', 44, -64],
    [-58, '#EF4444', '1914–18', 'World War I\n1917 Russia', -64, 34],
    [58, '#FB923C', '1926 & 30s', 'Gen. Strike\nDepression', 44, -64],
    [174, '#EF4444', '1939–45', 'World War II\nBlitz raids', -64, 34],
    [290, '#22C55E', 'Jul 1945', 'Attlee Labour\nWelfare State', 44, -64],
  ].map(([x, col, yr, sub, yTop, ySub]) => {
    const n = G(tlG);
    E('circle', { cx: x, cy: -8, r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, n);
    T(n, x, yTop < 0 ? -42 : 34, yr, { size: 18, weight: 800, anchor: 'middle', fill: col });
    sub.split('\n').forEach((ln, k) => T(n, x, (yTop < 0 ? -98 : 64) + k * 23, ln, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return n;
  });
  const arcBack = G(tlG);
  E('path', { d: 'M 284 118 Q 0 168 -284 118', fill: 'none', stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, arcBack);
  E('polygon', { points: '-296,116 -276,108 -280,127', fill: '#56D69B' }, arcBack);
  T(arcBack, 0, 170, '1945 hindsight shatters Arthur Birling’s Act 1 authority!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const qTit = igcQuote(d.fg, {
    text: 'The Titanic — she sails next week… **unsinkable, absolutely unsinkable.**',
    who: 'Arthur Birling (Act 1)', where: 'Epizeuxis · Sank 15 Apr 1912', w: 710, size: 29,
  });
  const cWar = igcCard(d.fg, '**Birling’s Catastrophic Blindness (Act 1):**\n• **“fiddlesticks! The Germans don’t want war. Nobody wants war”** → WWI (1914–18) & WWII (1939–45)\n• **“…except of course in Russia”** → **1917 Russian Revolution**!', { w: 710, size: 27, stroke: IGC.rose, tab: 'DRAMATIC IRONY', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const cNon = igcCard(d.fg, '**Convert Context into AO2 (Never Bolt-On AO4!):**\nFactual errors (**“unsinkable”**) sit **before** Goole arrives so audiences distrust Birling’s laissez-faire creed:\n**“community and all that nonsense”** · **“a man has to make his own way”**', { w: 710, size: 26, stroke: '#56D69B', tab: 'AO2 METHOD', tabCol: '#15803D', boldFill: '#FFE45C' });

  const bellG = G(d.fg);
  const qBell = igcQuote(bellG, {
    text: 'a man has to mind his own business and look after himself and his own — **and —**',
    who: 'Arthur Birling (Act 1)', where: 'Interrupted Mid-Clause', w: 710, size: 29,
  });
  tr(qBell, 0, -48);
  const bellChip = chip(bellG, '[THE SHARP RING OF A FRONT DOOR BELL]', { size: 25, fill: '#991B1B', stroke: '#FFE45C', sw: 4, color: '#FFE45C' });
  tr(bellChip, 0, 128);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('timeline') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.6 } } })
    .shot(at('titanic') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'smug', depth: 1 } } })
    .shot(at('war') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } })
    .shot(at('nonsense') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bell') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.0, mood: 'smug', glow: 1 } } });

  d.shake(mid('bell', 0.52), 9);

  d.pop(cDouble, at('double') + 0.08, end('double') + 0.2, 760, 365);
  d.pop(tlG, at('timeline') + 0.06, end('timeline') + 0.25, 765, 385, 0.95);
  d.pop(qTit, at('titanic') + 0.08, end('titanic') + 0.2, 760, 365);
  d.pop(cWar, at('war') + 0.08, end('war') + 0.2, 760, 370);
  d.pop(cNon, at('nonsense') + 0.08, end('nonsense') + 0.2, 760, 370);
  d.pop(bellG, at('bell') + 0.08, Infinity, 775, 370);

  return t => {
    d.upd(t);
    nodes.forEach((n, i) => op(n, P(t, mid('timeline', 0.06 + i * 0.13), 0.22, linear)));
    op(arcBack, P(t, mid('timeline', 0.80), 0.28, linear));
    const bp = P(t, mid('bell', 0.50), 0.25, pop);
    op(bellChip, clamp(bp * 2));
    tr(bellChip, 0, 128, Math.max(0.01, 0.7 + 0.3 * bp));
  };
});
