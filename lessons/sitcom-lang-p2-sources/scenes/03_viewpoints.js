/* Scene 3: Comparing writers' viewpoints & tonal shifts. Airport queue extracts, banning flat labels,
   Grade-9 Tone Bank, ambivalent vs indifferent, animated Dual Tonal Trajectory Graph + ROLE-STAKE-ERA,
   solo wilderness expeditions (bathos + personification), and irony warning. */
scene('viewpoints', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens');

  const qQueue = igcQuote(d.fg, {
    text: 'Writer 1: “…fluorescent strip-lights had **pickled us all** into identical, shuffling specimens of bureaucratic limbo…”\nWriter 2: “…an **inexcusable operational failure** that treats fare-paying passengers with open contempt.”',
    who: '3-Hour Airport Border Queue', where: 'Contrasting Attitudes', w: 740, size: 25,
  });
  const cBan = igcCard(d.fg, '✗ **BAN:** “positive” · “negative” · “biased” · “emotional”\n• **Writer 1:** **wry, self-deprecating, sardonic solidarity** (“pickled us all”)\n• **Writer 2:** **indignant, prosecutorial outrage** (“inexcusable operational failure”)', { w: 720, size: 26, stroke: '#EF4444', tab: 'DITCH FLAT LABELS', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const cBank = igcCard(d.fg, '**Grade-9 Precision Tone Bank:**\n• Angry → **indignant · scathing · exasperated · contemptuous**\n• Funny → **sardonic** (grimly mocking) · **self-deprecating** (disarms readers)\n• Sad → **elegiac** (mournfully reflective) · **rueful**  |  Neutral → **pragmatic · forensic**', { w: 725, size: 24, stroke: IGC.violet, tab: 'TONE PRECISION', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cAmbi = igcCard(d.fg, '**Do NOT Confuse These Two Words!**\n• **Ambivalent:** pulled simultaneously in **two conflicting emotional directions** (e.g. awe mixed with unease)\n• **Indifferent:** simply not caring at all', { w: 710, size: 27, stroke: IGC.sky, tab: 'PRECISION CHECK', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Showpiece: Animated Dual Tonal Trajectory Graph + ROLE-STAKE-ERA
  const trajG = G(d.fg);
  E('rect', { x: -375, y: -190, width: 750, height: 380, rx: 22, fill: 'rgba(12,18,34,0.96)', stroke: IGC.sky, 'stroke-width': 4 }, trajG);
  T(trajG, 0, -148, 'ROLE · STAKE · ERA  +  DYNAMIC TONAL TRAJECTORIES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // axes
  E('line', { x1: -310, y1: 118, x2: 330, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, trajG);
  E('line', { x1: -310, y1: -102, x2: -310, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, trajG);
  T(trajG, -245, 152, 'Opening Stance', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(trajG, 10, 152, 'Mid-Text Pivot', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(trajG, 265, 152, 'Closing Resolution', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Source A rising curve (blue)
  const curveA = G(trajG);
  E('path', { d: 'M-255,66 Q10,50 270,-78', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, curveA);
  [[-255, 66], [10, 12], [270, -78]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, curveA));
  T(curveA, -155, 96, 'Source A: Wry scepticism', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(curveA, 195, -96, 'Source A: Reluctant awe', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Source C falling curve (crimson dashed)
  const curveC = G(trajG);
  E('path', { d: 'M-255,-64 Q10,-46 270,74', fill: 'none', stroke: '#F06A8A', 'stroke-width': 5.5, 'stroke-dasharray': '10 6', 'stroke-linecap': 'round' }, curveC);
  [[-255, -64], [10, -14], [270, 74]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 8, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2.5 }, curveC));
  T(curveC, -145, -88, 'Source C: Buoyant optimism', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(curveC, 165, 102, 'Source C: Rueful disillusionment', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  const qMount = igcQuote(d.fg, {
    text: 'Source A (memoir): “At base camp I **scoffed**… three nights trapped on the ridge taught me that **the glacier does not negotiate with vanity**.”\nSource C (rescue column): “…another amateur armed with **a titanium flask and an influencer tripod**…”',
    who: 'Solo Wilderness Expeditions', where: 'Arc vs Bathos', w: 740, size: 24,
  });
  const cIrony = igcCard(d.fg, '• **Source A:** inward shift from hubris → chastened humility (**personification**)\n• **Source C:** **bathos** — abrupt comic drop from danger to trivial gear (**“influencer tripod”**)\n• **Irony Trap:** “a modest four-hour delay” is **sardonic**, NOT genuine praise!', { w: 725, size: 25, stroke: IGC.amber, tab: 'BATHOS & IRONY', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ban') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'annoyed', jar: 1 } } })
    .shot(at('bank') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('ambi') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('traj') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 490, s: 0.9, mood: 'happy', zoom: 0.9 } } })
    .shot(at('mount') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('irony') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(qQueue, at('queue') + 0.08, end('queue') + 0.2, 760, 375);
  d.pop(cBan, at('ban') + 0.08, end('ban') + 0.2, 760, 370);
  d.pop(cBank, at('bank') + 0.08, end('bank') + 0.2, 760, 375);
  d.pop(cAmbi, at('ambi') + 0.08, end('ambi') + 0.2, 775, 375);
  d.pop(trajG, at('traj') + 0.06, end('traj') + 0.25, 765, 385, 0.95);
  d.pop(qMount, at('mount') + 0.08, end('mount') + 0.2, 760, 375);
  d.pop(cIrony, at('irony') + 0.08, end('irony') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    op(curveA, P(t, mid('traj', 0.36), 0.3, linear));
    op(curveC, P(t, mid('traj', 0.64), 0.3, linear));
  };
});
