/* Scene 2: Synthesising implicit links across sources. Deep-sea mining extracts, Band-2 Silos vs Grade-9
   Conceptual Synthesis Buckets animated board, Synthesis ('What') vs Method Comparison ('How'), animated
   6-tile BRIDGE grid, and 1885 vs 2024 public parks paternalistic synthesis worked example. */
scene('synthesis', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub');

  const qMine = igcQuote(d.fg, {
    text: 'Source A (biologist): “…brittle glass-sponges that took **four centuries** to grow crumbled under a single sediment plume.”\nSource B (economist): “…global battery targets face a **35% cobalt shortfall by 2032**.”',
    who: 'Deep-Sea Mining Pack', where: 'Synthesis Discovery', w: 740, size: 25,
  });
  const cSilo = igcCard(d.fg, '✗ **Band-2 Siloed Listing (Parallel Monologues):**\n“Source A talks about glass-sponges and rovers. Source B talks about cobalt and batteries.”\nZero conceptual bridge = bottom-band summary!', { w: 720, size: 27, stroke: '#EF4444', tab: 'AVOID SILOS', tabCol: '#DC2626', boldFill: '#FCA5A5' });

  // Showpiece 1: Band-2 Silos vs Grade-9 Conceptual Synthesis Buckets
  const axisG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(12,20,34,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, axisG);
  T(axisG, 0, -142, 'BAND-2 SILOS  VS  GRADE-9 CONCEPTUAL SYNTHESIS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left red silo panel
  E('rect', { x: -348, y: -112, width: 316, height: 266, rx: 14, fill: 'rgba(127,29,29,0.28)', stroke: '#EF4444', 'stroke-width': 3 }, axisG);
  T(axisG, -190, -78, '✗ BAND-2 SILOS', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -322, y: -56, width: 264, height: 80, rx: 10, fill: 'rgba(24,18,28,0.9)', stroke: '#F87171', 'stroke-width': 2.5 }, axisG);
  T(axisG, -190, -22, 'Para 1: Source A only', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(axisG, -190, 6, 'Long quote + paraphrase', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -322, y: 46, width: 264, height: 80, rx: 10, fill: 'rgba(24,18,28,0.9)', stroke: '#F87171', 'stroke-width': 2.5 }, axisG);
  T(axisG, -190, 80, 'Para 2: Source B only', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(axisG, -190, 108, 'Zero conceptual link', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Right green conceptual bucket panel
  const gPanel = G(axisG);
  E('rect', { x: -8, y: -112, width: 356, height: 266, rx: 14, fill: 'rgba(20,83,45,0.34)', stroke: '#22C55E', 'stroke-width': 3 }, gPanel);
  T(gPanel, 170, -78, '✓ CONCEPTUAL AXIS', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('rect', { x: 16, y: -56, width: 308, height: 86, rx: 10, fill: 'rgba(14,32,26,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, gPanel);
  T(gPanel, 170, -24, 'Shared Axis: Timescale Clash', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gPanel, 170, 8, '“four centuries”  ↔  “by 2032”', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 16, y: 46, width: 308, height: 86, rx: 10, fill: 'rgba(14,32,26,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, gPanel);
  T(gPanel, 170, 78, 'Fragility vs Industrial Speed', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(gPanel, 170, 108, 'Paired micro-quotes in 1 sentence', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const cDiff = igcCard(d.fg, '**Match Your Skill to the Question Stem!**\n• **“What do we learn / synthesise…”** → grouped **implicit inferences** + **2–5 word micro-quotes**\n• **“How do the writers…”** → **method, tone & rhetoric comparison**', { w: 720, size: 26, stroke: IGC.sky, tab: 'WHAT VS HOW', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Showpiece 2: 6-Tile BRIDGE Grid (3x2)
  const brG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(14,22,38,0.96)', stroke: IGC.amber, 'stroke-width': 4 }, brG);
  T(brG, 0, -142, 'THE 6-STEP B · R · I · D · G · E SYNTHESIS METHOD', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bTiles = [
    ['B', 'Bucket', 'Group by concept,\nnever by source', '#38BDF8'],
    ['R', 'Retrieve', 'Paired 2–5 word\nmicro-quotes', '#56D69B'],
    ['I', 'Infer', 'Deduce unspoken\ncause & subtext', '#B58CFF'],
    ['D', 'Distinguish', 'Convergent issue,\ndivergent priority', '#F06A8A'],
    ['G', 'Glue', 'Link both inside\none sentence', '#FFB547'],
    ['E', 'Exclude', 'Drop unasked\nsources cleanly', '#EF4444'],
  ].map(([lt, hd, bd, col], i) => {
    const colI = i % 3, rowI = Math.floor(i / 3);
    const tl = G(brG); tr(tl, -242 + colI * 242, -48 + rowI * 144);
    E('rect', { x: -110, y: -62, width: 220, height: 124, rx: 14, fill: 'rgba(22,32,52,0.95)', stroke: col, 'stroke-width': 3 }, tl);
    E('rect', { x: -96, y: -48, width: 42, height: 42, rx: 8, fill: col }, tl);
    T(tl, -75, -17, lt, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(tl, -42, -18, hd, { size: 22, weight: 800, fill: '#FFFFFF' });
    bd.split('\n').forEach((ln, k) => T(tl, 0, 20 + k * 25, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    return tl;
  });

  const qParks = igcQuote(d.fg, {
    text: 'Source B (1885): “…temper the feverish humours of crowded tenement labourers and **instil orderly Sabbath conduct**.”\nSource E (2024): “…a **22% drop in salivary cortisol** and reported stronger **neighbourhood trust**.”',
    who: 'Public Parks (1885 vs 2024)', where: 'Worked Synthesis', w: 740, size: 25,
  });
  const cPater = igcCard(d.fg, '**Umbrella Link:** both cast parks as preventative public health.\n• **Source B (1885):** **paternalistic** top-down moral policing (“orderly Sabbath conduct”)\n• **Source E (2024):** measurable clinical physiology (“22% drop in salivary cortisol”) & horizontal **“neighbourhood trust”**', { w: 720, size: 25, stroke: '#56D69B', tab: 'PATERNALISTIC SPLIT', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'neutral', pen: 1 } } })
    .shot(at('silo') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('axis') - 0.05, { set: 'dark', cast: { sub: { x: 185, y: 490, s: 0.9, mood: 'smug', depth: 1 } } })
    .shot(at('diff') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bridge') - 0.05, { set: 'dark', cast: { dev: { x: 185, y: 495, s: 0.9, mood: 'happy', pen: 1 } } })
    .shot(at('parks') - 0.05, { set: 'room', cast: { sub: { x: 200, y: 490, s: 0.92, mood: 'deadpan', depth: 0.6 } } })
    .shot(at('pater') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } });

  d.pop(qMine, at('mine') + 0.08, end('mine') + 0.2, 760, 375);
  d.pop(cSilo, at('silo') + 0.08, end('silo') + 0.2, 760, 370);
  d.pop(axisG, at('axis') + 0.06, end('axis') + 0.25, 765, 385, 0.95);
  d.pop(cDiff, at('diff') + 0.08, end('diff') + 0.2, 760, 370);
  d.pop(brG, at('bridge') + 0.06, end('bridge') + 0.25, 765, 385, 0.95);
  d.pop(qParks, at('parks') + 0.08, end('parks') + 0.2, 760, 375);
  d.pop(cPater, at('pater') + 0.08, end('pater') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(gPanel, P(t, mid('axis', 0.28), 0.35, linear));
    bTiles.forEach((tl, i) => op(tl, P(t, mid('bridge', 0.08 + i * 0.14), 0.22, linear)));
  };
});
