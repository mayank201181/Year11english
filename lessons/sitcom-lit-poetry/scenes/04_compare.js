/* Scene 4: Anthology Part 2 — Woven Comparison (30 Marks: 15 AO2 + 15 AO3, 0 AO4).
   Block Essay Trap vs 3 Woven Hinge Paragraphs, Divergent Thesis, BOTH -> POEM A -> HINGE -> POEM B ladder,
   Sonnet 116 vs My Last Duchess Grade-9 upgrade, Master Pairing Matrix. */
scene('compare', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('lens'); d.who('hinge');

  const cMarks = igcCard(d.fg, '**SECTION B (PART 2): 30 MARKS · 40 MINUTES**\n• **15 AO2** (poetic craft) + **15 AO3** (sustained comparison) + **0 AO4**\n• Spend **5 mins** sketching a **3-row grid:** Form & Voice · Imagery & Sound · Volta & Ending', { w: 710, size: 26, stroke: IGC.gold, tab: 'PART 2 BLUEPRINT', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece: Block Trap vs Woven Hinge diagram
  const blkG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(14,22,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, blkG);
  T(blkG, 0, -142, 'BLOCK ESSAY TRAP  vs  GRADE-9 WOVEN HINGE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const badB = G(blkG); tr(badB, -182, 12);
  E('rect', { x: -172, y: -120, width: 344, height: 262, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, badB);
  T(badB, 0, -86, '✗  BAND-3 BLOCK ESSAY', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -152, y: -56, width: 304, height: 54, rx: 10, fill: 'rgba(127,29,29,0.75)' }, badB);
  T(badB, 0, -23, '50% on Poem A alone (0 AO3)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -152, y: 12, width: 304, height: 54, rx: 10, fill: 'rgba(127,29,29,0.75)' }, badB);
  T(badB, 0, 45, '50% on Poem B (“Similarly…”)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(badB, 0, 108, 'Starves AO3 → caps marks!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const goodB = G(blkG); tr(goodB, 182, 12);
  E('rect', { x: -172, y: -120, width: 344, height: 262, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, goodB);
  T(goodB, 0, -86, '✓  3 WOVEN PARAGRAPHS', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  ['Para 1: Form & Voice (A vs B)', 'Para 2: Imagery & Sound (A vs B)', 'Para 3: Volta & Ending (A vs B)'].forEach((ln, k) => {
    E('rect', { x: -152, y: -56 + k * 56, width: 304, height: 44, rx: 10, fill: 'rgba(20,83,45,0.82)' }, goodB);
    T(goodB, 0, -27 + k * 56, ln, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });
  T(goodB, 0, 126, 'AO2 + AO3 from sentence 1!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cThes = igcCard(d.fg, '**DIVERGENT THESIS FORMULA (:)**\n**“Both poets explore X, yet whereas Poet A…, Poet B…”**\nStart with a shared conceptual bridge, then immediately sharpen the **divergence in attitude and form**!', { w: 710, size: 27, stroke: IGC.amber, tab: 'OPENING THESIS', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 4-step Hinge Ladder
  const ladG = G(d.fg);
  const steps = [
    ['1. BOTH', 'Shared theme + divergent angle (Poem A vs Poem B)', IGC.rose],
    ['2. POEM A', '2–4 word micro-quote + AO2 form / sound craft', IGC.sky],
    ['3. HINGE', '“Whereas…” · “Conversely…” · “In formal contrast…”', IGC.amber],
    ['4. POEM B', 'Contrasting AO2 method + comparative synthesis', '#56D69B'],
  ].map(([tag, txt, col], i) => {
    const r = G(ladG); tr(r, 0, -130 + i * 86);
    E('rect', { x: -372, y: 0, width: 744, height: 72, rx: 14, fill: 'rgba(14,22,38,0.96)', stroke: col, 'stroke-width': 3.5 }, r);
    E('rect', { x: -364, y: 8, width: 146, height: 56, rx: 10, fill: col }, r);
    T(r, -291, 45, tag, { size: 22, weight: 800, anchor: 'middle', fill: '#0E1626' });
    T(r, -204, 44, txt, { size: 20, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  const cUpg = igcCard(d.fg, '**GRADE-9 HINGE: Sonnet 116 vs My Last Duchess**\n• **Shakespeare’s** poised **ABAB** quatrains elevate love as a guiding **“star to every wand’ring bark”**\n• **WHEREAS Browning** subverts couplets via restless **enjambment** (**“none puts by / The curtain… but I”**), freezing his wife **“painted on the wall”**!', { w: 710, size: 25, stroke: '#56D69B', tab: 'COMPARE METHODS', tabCol: '#15803D', boldFill: '#FFE45C' });

  // Master Pairing Matrix (2 cols x 3 rows)
  const matG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(14,22,38,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, matG);
  T(matG, 0, -142, 'MASTER PAIRING MATRIX (READY FOR ANY PROMPT)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pairs = [
    ['PARENTS', 'Piano + Poem at Thirty-Nine', '#FFB547'],
    ['CHILDHOOD', 'Half-past Two + Hide and Seek', '#38BDF8'],
    ['CRUELTY', 'War Photographer + Prayer Before Birth', '#F06A8A'],
    ['LOVE & LOSS', 'Sonnet 116 + Remember', '#B58CFF'],
    ['AWE & GRACE', 'The Tyger + Blessing', '#FB923C'],
    ['IDENTITY', 'Half-caste + Search For My Tongue', '#56D69B'],
  ].map(([th, pr, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const b = G(matG); tr(b, colIdx === 0 ? -180 : 180, -68 + rowIdx * 92);
    E('rect', { x: -170, y: -38, width: 340, height: 76, rx: 12, fill: 'rgba(22,32,52,0.96)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -10, th, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 22, pr, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return b;
  });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('block') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'annoyed', zoom: 0.7 } } })
    .shot(at('thesis') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'happy', glow: 1 } } })
    .shot(at('hingepara') - 0.05, { set: 'dark', cast: { hinge: { x: 190, y: 485, s: 0.9, mood: 'smug', glow: 1 } } })
    .shot(at('upgrade') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('matrix') - 0.05, { set: 'room', cast: { ms_chen: { x: 190, y: 495, s: 0.9, mood: 'happy' } } });

  d.pop(cMarks, at('marks') + 0.08, end('marks') + 0.2, 760, 370);
  d.pop(blkG, at('block') + 0.06, end('block') + 0.25, 765, 385, 0.95);
  d.pop(cThes, at('thesis') + 0.08, end('thesis') + 0.2, 775, 375);
  d.pop(ladG, at('hingepara') + 0.06, end('hingepara') + 0.25, 765, 360, 0.95);
  d.pop(cUpg, at('upgrade') + 0.08, end('upgrade') + 0.2, 760, 375);
  d.pop(matG, at('matrix') + 0.06, end('matrix') + 0.25, 765, 385, 0.95);

  return t => {
    d.upd(t);
    op(badB, P(t, at('block') + 0.1, 0.3, linear));
    op(goodB, P(t, mid('block', 0.45), 0.3, linear));
    steps.forEach((r, i) => op(r, P(t, mid('hingepara', 0.06 + i * 0.22), 0.25, linear)));
    pairs.forEach((b, i) => op(b, P(t, mid('matrix', 0.05 + i * 0.14), 0.22, linear)));
  };
});
