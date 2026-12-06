/* Scene 1: 1930s Great Depression, Dust Bowl & itinerant context (AO4).
   Showpiece SVG contrasting Band-2 Bolt-On History vs Grade-9 Fused AO1 + AO4 Weave,
   Soledad geography, Murray & Ready's / Dust Bowl bindle-stiffs, Boss's stake quote,
   Robert Burns's 1785 poem, non-teleological naturalism, Salinas & Dorothea Lange. */
scene('context', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  // Showpiece SVG: Bolt-On History vs Grade-9 Integrated AO1 + AO4 Weave
  const weaveG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(12,20,34,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, weaveG);
  T(weaveG, 0, -148, 'AO4 CONTEXT: BOLT-ON TRAP  vs  GRADE-9 WEAVE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left red box
  E('rect', { x: -348, y: -118, width: 330, height: 286, rx: 16, fill: 'rgba(127,29,29,0.34)', stroke: '#EF4444', 'stroke-width': 3.5 }, weaveG);
  T(weaveG, -183, -82, '✗  BAND-2 BOLT-ON', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -326, y: -56, width: 286, height: 82, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2 }, weaveG);
  T(weaveG, -183, -22, 'Para 1: 1929 Crash & Hoover', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(weaveG, -183, 8, '(Zero link to Steinbeck!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  E('rect', { x: -326, y: 48, width: 286, height: 96, rx: 10, fill: 'rgba(251,146,60,0.18)', stroke: '#FB923C', 'stroke-width': 2 }, weaveG);
  T(weaveG, -183, 86, 'Para 2: Detached plot', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(weaveG, -183, 118, 'Context never touches text', { size: 19, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });
  // Right emerald box (animated reveal)
  const rightBox = G(weaveG);
  E('rect', { x: 18, y: -118, width: 330, height: 286, rx: 16, fill: 'rgba(20,83,45,0.42)', stroke: '#22C55E', 'stroke-width': 3.5 }, rightBox);
  T(rightBox, 183, -82, '✓  GRADE-9 WEAVE', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [
    [-56, '1. Steinbeck’s Construct', '#DCFCE7'],
    [16, '2. 2–5 Word Micro-Quote', '#BBF7D0'],
    [88, '3. 1930s Force (AO4)', '#86EFAC'],
  ].forEach(([y, txt, stroke]) => {
    E('rect', { x: 40, y, width: 286, height: 56, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke, 'stroke-width': 2.5 }, rightBox);
    T(rightBox, 183, y + 36, txt, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });

  const qSol = igcQuote(d.fg, {
    text: 'a few miles south of **Soledad**',
    who: 'Section 1', where: 'Soledad = Loneliness', w: 690, size: 36,
  });
  const cThreads = igcCard(d.fg, '**1930s Itinerant Ranch Economy (AO4):**\n• **Murray and Ready’s:** “work cards and the bus tickets”\n• **Dust Bowl migration:** “hunderds of men come by on the road”\n• **Bindle-stiffs:** bedroll migrants, disposable casual labour', { w: 710, size: 27, stroke: IGC.amber, tab: 'MASCULINE DRIFT', tabCol: '#B45309', boldFill: '#FFE45C' });
  const qStake = igcQuote(d.fg, {
    text: '**What stake you got in this guy?**',
    who: 'The Boss (Sec 2)', where: 'Ranch Capitalism', w: 700, size: 34,
  });
  const qBurns = igcQuote(d.fg, {
    text: 'The best laid schemes o’ **Mice an’ Men** /\n**Gang aft agley**',
    who: 'Robert Burns (1785)', where: 'Scots Poem: To a Mouse', w: 700, size: 32,
  });
  const cNat = igcCard(d.fg, '**Original Title:** “Something That Happened”\n**Non-Teleological Naturalism:** viewing human lives objectively like biology — shaped by harsh economic and environmental forces beyond willpower alone.', { w: 710, size: 28, stroke: IGC.violet, tab: 'NATURALISM', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cSal = igcCard(d.fg, '**Documentary Roots (1902–1937):**\n• Born in **Salinas (1902)**; worked Spreckels ranches in the **1920s**\n• Echoes **Dorothea Lange’s 1936** FSA photo **Migrant Mother** — published one year later in **1937**', { w: 710, size: 27, stroke: IGC.sky, tab: 'REAL CONTEXT', tabCol: '#0284C7', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 195, y: 495, s: 0.92, mood: 'deadpan', jar: 1 } } })
    .shot(at('sol') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'smug', depth: 1 } } })
    .shot(at('threads') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } })
    .shot(at('stake') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('burns') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.0, mood: 'smug', glow: 1 } } })
    .shot(at('nat') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.92, mood: 'happy', zoom: 0.7 } } })
    .shot(at('salinas') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'neutral', depth: 0.7 } } });

  d.pop(weaveG, at('bolton') + 0.06, end('bolton') + 0.25, 765, 385, 0.96);
  d.pop(qSol, at('sol') + 0.08, end('sol') + 0.2, 760, 365);
  d.pop(cThreads, at('threads') + 0.08, end('threads') + 0.2, 760, 375);
  d.pop(qStake, at('stake') + 0.08, end('stake') + 0.2, 760, 365);
  d.pop(qBurns, at('burns') + 0.08, end('burns') + 0.2, 775, 365);
  d.pop(cNat, at('nat') + 0.08, end('nat') + 0.2, 760, 375);
  d.pop(cSal, at('salinas') + 0.08, Infinity, 760, 375);

  return t => {
    d.upd(t);
    op(rightBox, 0.2 + 0.8 * P(t, mid('bolton', 0.45), 0.35, linear));
  };
});
