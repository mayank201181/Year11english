/* Scene 5: Play-novelette structure, Salinas framing & fatalism.
   Play-novelette & Nov 1937 Broadway / 1962 Nobel Prize, Showpiece 6-Section Cyclical Arc (P-B-B-H-B-P),
   escalating foreshadowing chain, Sec 1 vs Sec 6 Salinas pool (water snake -> heron),
   George's mercy killing with Carlson's Luger, Slim & Carlson's bathos final line. */
scene('structure', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cPlay = igcCard(d.fg, '**Steinbeck’s “Play-Novelette” Craft:**\n• Short novel built like a **stage play** — theatrical lighting & spatial cues open every section.\n• Premiered on **Broadway in Nov 1937**; Steinbeck won the **1962 Nobel Prize**!', { w: 710, size: 27, stroke: '#56D69B', tab: 'PLAY-NOVELETTE', tabCol: '#15803D', boldFill: '#FFE45C' });

  // Showpiece SVG: 6-Section Cyclical Play-Novelette Arc (P-B-B-H-B-P)
  const cycG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(10,20,24,0.96)', stroke: '#22C55E', 'stroke-width': 4 }, cycG);
  T(cycG, 0, -150, 'CYCLICAL PLAY-NOVELETTE ARC (P-B-B-H-B-P)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const boxes = [
    ['SEC 1', 'Salinas Pool', 'Snake glides\nsafely', '#22C55E'],
    ['SECS 2–3', 'Bunkhouse', 'Dog shot · $350\nCurley’s hand', '#F59E0B'],
    ['SEC 4', 'Harness Shed', 'Segregated\noutcasts', '#FB923C'],
    ['SEC 5', 'Sunlit Barn', 'Puppy &\nWife die', '#EF4444'],
  ].map(([num, head, sub, col], i) => {
    const b = G(cycG); tr(b, -267 + i * 178, -42);
    E('rect', { x: -78, y: -74, width: 156, height: 148, rx: 14, fill: 'rgba(18,32,38,0.96)', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -44, num, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -16, head, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    sub.split('\n').forEach((ln, k) => T(b, 0, 20 + k * 27, ln, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    return b;
  });
  const retBox = G(cycG);
  E('rect', { x: -245, y: 66, width: 490, height: 96, rx: 14, fill: 'rgba(30,41,59,0.96)', stroke: '#FFE45C', 'stroke-width': 3.5 }, retBox);
  T(retBox, 0, 102, 'SEC 6: CYCLICAL RETURN TO SALINAS POOL', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(retBox, 0, 136, 'Heron eats snake · Carlson’s Luger · Closed fate', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const arr1 = E('path', { d: 'M290,32 L290,114 L247,114', fill: 'none', stroke: '#EF4444', 'stroke-width': 4 }, retBox);
  const arr2 = E('path', { d: 'M-247,114 L-290,114 L-290,36', fill: 'none', stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, retBox);

  const cChain = igcCard(d.fg, '**Foreshadowing Chain of Inevitability:**\nWeed’s red dress → dead mice → Curley’s hand **“flopping like a fish”** → dead puppy → Curley’s wife **“flopped like a fish”** → **Carlson’s Luger**!', { w: 710, size: 27, stroke: IGC.amber, tab: 'FATALISM', tabCol: '#B45309', boldFill: '#FFE45C' });
  const qHeron = igcQuote(d.fg, {
    text: 'A silent head and beak **lanced down and plucked it out by the head** … while its tail waved frantically.',
    who: 'Sec 6 Salinas Pool', where: 'Heron vs Water Snake', w: 710, size: 28,
  });
  const cMercy = igcCard(d.fg, '**Section 6 Mercy Killing (Know Who & Why!):**\n• **George** (NOT Curley) brings Carlson’s Luger after Lennie hallucinates Aunt Clara & a giant rabbit.\n• **“I never been mad, an’ I ain’t now”** — sparing Lennie **“Shoot for his guts”** or an asylum cage.', { w: 710, size: 26, stroke: IGC.rose, tab: 'MERCY NOT ANGER', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const qFinal = igcQuote(d.fg, {
    text: 'Now what the hell ya suppose is **eatin’ them two guys?**',
    who: 'Carlson to Curley', where: 'Final Line (Bathos)', w: 710, size: 30,
  });

  d.shot(0, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.92, mood: 'happy', zoom: 0.25 } } })
    .shot(at('cycle') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.9 } } })
    .shot(at('chain') - 0.05, { set: 'dark', cast: { hinge: { x: 195, y: 485, s: 0.92, mood: 'annoyed', glow: 0.9 } } })
    .shot(at('heron') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'sad', depth: 1 } } })
    .shot(at('mercy') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('final') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.0, mood: 'deadpan', glow: 1 } } });

  d.pop(cPlay, at('play') + 0.08, end('play') + 0.2, 760, 365);
  d.pop(cycG, at('cycle') + 0.06, end('cycle') + 0.25, 765, 385, 0.96);
  d.pop(cChain, at('chain') + 0.08, end('chain') + 0.2, 760, 370);
  d.pop(qHeron, at('heron') + 0.08, end('heron') + 0.2, 760, 365);
  d.pop(cMercy, at('mercy') + 0.08, end('mercy') + 0.2, 760, 375);
  d.pop(qFinal, at('final') + 0.08, Infinity, 775, 365);

  return t => {
    d.upd(t);
    boxes.forEach((b, i) => op(b, P(t, mid('cycle', 0.06 + i * 0.17), 0.22, linear)));
    op(retBox, P(t, mid('cycle', 0.68), 0.28, linear));
  };
});
